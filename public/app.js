const $ = (selector) => document.querySelector(selector);
const storageKey = 'majstorski-ispit:completed:v1';
let lessons = [];
let completed = new Set();
let activeFilter = 'all';
let navigationVersion = 0;
let ready = false;

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function notify(message) {
  $('#notice').textContent = message;
  $('#notice').hidden = !message;
}

async function request(path, options) {
  const response = await fetch(path, options);
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Zahtjev nije uspio.');
  return data;
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (!Array.isArray(saved) || saved.some((id) => typeof id !== 'string')) {
      throw new Error('Neispravan zapis napretka.');
    }
    completed = new Set(saved.filter((id) => lessons.some((lesson) => lesson.id === id)));
  } catch (error) {
    notify(`Spremljeni napredak nije moguće učitati. ${error.message}`);
  }
}

function saveProgress(id) {
  completed.add(id);
  try {
    localStorage.setItem(storageKey, JSON.stringify([...completed]));
  } catch (error) {
    notify(`Napredak vrijedi samo dok je ova stranica otvorena jer spremanje nije uspjelo. ${error.message}`);
  }
  renderProgress();
}

function renderProgress() {
  $('#progress-bar').max = lessons.length;
  $('#progress-bar').value = completed.size;
  $('#progress-percent').textContent = `${Math.round(completed.size / lessons.length * 100)}%`;
  $('#progress-text').textContent = `${completed.size} od ${lessons.length} lekcija završeno`;
  const next = lessons.find((lesson) => !completed.has(lesson.id)) || lessons[0];
  $('#continue-link').href = `#lesson/${next.id}`;
  $('#continue-link').firstChild.textContent = completed.size ? 'Nastavi učenje ' : 'Započni učenje ';
}

function renderCatalog() {
  const query = $('#search').value.trim().toLocaleLowerCase('hr');
  const visible = lessons.filter((lesson) => {
    const matches = `${lesson.title} ${lesson.description}`.toLocaleLowerCase('hr').includes(query);
    const done = completed.has(lesson.id);
    return matches && (activeFilter === 'all' || (activeFilter === 'completed' ? done : !done));
  });
  const cards = visible.map((lesson) => {
    const card = element('a', 'lesson-card');
    card.href = `#lesson/${lesson.id}`;
    const top = element('div', 'card-top');
    top.append(element('span', 'card-number', String(lesson.number).padStart(2, '0')));
    const done = completed.has(lesson.id);
    top.append(element('span', `card-status${done ? ' done' : ''}`, done ? '✓ Završeno' : 'Za učenje'));
    const bottom = element('div', 'card-bottom');
    bottom.append(element('span', '', `${lesson.minutes} min · ${lesson.examWeight}% ispita`), element('span', 'card-arrow', '→'));
    card.append(top, element('div', 'card-topic', `PODRUČJE ${lesson.number}`),
      element('h3', '', lesson.title), element('p', '', lesson.description), bottom);
    return card;
  });
  $('#lesson-grid').replaceChildren(...cards);
  $('#visible-count').textContent = visible.length;
  $('#empty-state').hidden = visible.length > 0;
}

function createQuiz(lesson) {
  const section = element('section', 'quiz');
  section.append(element('h2', '', 'Provjeri svoje znanje'),
    element('p', 'quiz-intro', 'Odgovori na sva pitanja. Najmanje 60% označava lekciju završenom. Kviz je vježba, nije službeni ispit.'));
  const form = element('form');
  const fieldsets = lesson.questions.map((question, index) => {
    const fieldset = element('fieldset');
    fieldset.append(element('legend', '', `${index + 1}. ${question.prompt}`));
    question.options.forEach((option, optionIndex) => {
      const label = element('label', 'answer');
      const input = element('input');
      input.type = 'radio';
      input.name = `question-${question.id}`;
      input.value = optionIndex;
      input.required = true;
      label.append(input, element('span', '', option));
      fieldset.append(label);
    });
    form.append(fieldset);
    return fieldset;
  });
  const submit = element('button', 'button primary', 'Provjeri odgovore →');
  submit.type = 'submit';
  const result = element('div', 'quiz-result');
  result.setAttribute('role', 'status');
  result.hidden = true;
  form.append(submit, result);
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    submit.disabled = true;
    const answers = lesson.questions.map((question) => Number(new FormData(form).get(`question-${question.id}`)));
    try {
      const data = await request(`/api/lessons/${lesson.id}/quiz`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers }),
      });
      fieldsets.forEach((fieldset, index) => {
        fieldset.querySelector('.feedback')?.remove();
        [...fieldset.querySelectorAll('.answer')].forEach((label, optionIndex) => {
          label.classList.toggle('correct', optionIndex === data.results[index].correctIndex);
          label.classList.toggle('incorrect', optionIndex === answers[index] && !data.results[index].correct);
        });
        fieldset.append(element('p', 'feedback', data.results[index].explanation));
      });
      result.classList.toggle('failed', !data.passed);
      result.textContent = `${data.score}/${data.total} točnih odgovora · ${data.percent}%. ${data.passed ? 'Bravo! Lekcija je završena.' : 'Pročitaj objašnjenja i pokušaj ponovno.'}`;
      result.hidden = false;
      if (data.passed) saveProgress(lesson.id);
      submit.textContent = 'Ponovno provjeri →';
    } catch (error) {
      result.classList.add('failed');
      result.textContent = `Provjera nije uspjela. ${error.message} Pokušaj ponovno.`;
      result.hidden = false;
    } finally {
      submit.disabled = false;
    }
  });
  section.append(form);
  return section;
}

function renderLesson(lesson) {
  const view = $('#lesson-view');
  const back = element('a', 'back-link', '← Sve lekcije');
  back.href = '#';
  const header = element('header', 'lesson-header');
  const heading = element('h1', '', lesson.title);
  heading.tabIndex = -1;
  const meta = element('div', 'lesson-meta');
  const pdf = element('a', '', `PDF · str. ${lesson.pages.join(', ')} ↗`);
  pdf.href = `/api/source#page=${lesson.pages[0]}`;
  pdf.target = '_blank';
  pdf.rel = 'noopener';
  pdf.setAttribute('aria-label', `Izvorni PDF, stranica ${lesson.pages[0]} (nova kartica)`);
  meta.append(element('span', '', `${lesson.minutes} min čitanja`), element('span', '', `${lesson.examWeight}% udjela u katalogu`), pdf);
  header.append(element('div', 'eyebrow muted', `PODRUČJE ${String(lesson.number).padStart(2, '0')} / 15`), heading, meta);
  const layout = element('div', 'reader-layout');
  const reader = element('article', 'reader');
  lesson.sections.forEach((item) => {
    const section = element('section');
    section.append(element('h2', '', item.title), element('p', '', item.text));
    reader.append(section);
  });
  const example = element('section', 'example');
  example.append(element('h2', '', lesson.example.title), element('p', '', lesson.example.text));
  if (lesson.example.image) {
    const image = lesson.example.image;
    const figure = element('figure', 'example-figure');
    const img = element('img', 'example-image');
    img.src = image.src;
    img.alt = image.alt;
    img.loading = 'lazy';
    img.decoding = 'async';
    const caption = element('figcaption');
    caption.append(element('p', 'image-description', image.caption));
    const credit = element('p', 'image-credit', `${image.author} · `);
    for (const [href, text] of [[image.sourceUrl, 'Wikimedia Commons'], [image.licenseUrl, image.license]]) {
      const link = element('a', '', text);
      link.href = href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label', `${text} (nova kartica)`);
      credit.append(link, document.createTextNode(' · '));
    }
    credit.append(document.createTextNode(image.changes));
    caption.append(credit);
    const failure = element('p', 'image-error', 'Sliku nije moguće učitati. Opis i poveznica na izvor dostupni su ispod.');
    failure.setAttribute('role', 'status');
    failure.hidden = true;
    img.addEventListener('error', () => {
      img.hidden = true;
      failure.hidden = false;
    });
    figure.append(img, failure, caption);
    example.append(figure);
  }
  const takeaway = element('section', 'takeaway');
  takeaway.append(element('h2', '', 'Zapamti'), element('p', '', lesson.takeaway));
  const examPrep = element('section', 'exam-prep');
  const examHeading = element('h2', '', 'Ovo treba znati na ispitu');
  examHeading.id = 'exam-prep-heading';
  examPrep.setAttribute('aria-labelledby', examHeading.id);
  const examList = element('ul', 'exam-checklist');
  examList.append(...lesson.examChecklist.map((text) => element('li', '', text)));
  examPrep.append(
    element('div', 'eyebrow', 'PRIPREMA ZA ISPIT'),
    examHeading,
    element('p', 'exam-intro', 'Provjeri možeš li samostalno objasniti i primijeniti sljedeće ishode. Ovo je autorski pregled prema PDF katalogu, a ne popis službenih pitanja ni jamstvo sadržaja konkretnog ispita.'),
    examList,
  );
  reader.append(example, takeaway, examPrep, createQuiz(lesson));
  const outcomes = element('aside', 'outcomes');
  const list = element('ul');
  list.append(...lesson.outcomes.map((text) => element('li', '', text)));
  outcomes.append(element('h2', '', 'Nakon ove lekcije'), list);
  layout.append(reader, outcomes);
  const navigation = element('nav', 'lesson-navigation');
  navigation.setAttribute('aria-label', 'Prethodna i sljedeća lekcija');
  const index = lessons.findIndex((item) => item.id === lesson.id);
  for (const [offset, label] of [[-1, '← Prethodna lekcija'], [1, 'Sljedeća lekcija →']]) {
    const adjacent = lessons[index + offset];
    if (adjacent) {
      const link = element('a', 'button', label);
      link.href = `#lesson/${adjacent.id}`;
      navigation.append(link);
    }
  }
  view.replaceChildren(back, header, layout, navigation);
  heading.focus({ preventScroll: true });
}

async function navigate() {
  if (!ready) return;
  const version = ++navigationVersion;
  const hash = location.hash;
  const isLesson = hash.startsWith('#lesson/');
  $('#catalog-view').hidden = isLesson;
  $('#lesson-view').hidden = !isLesson;
  $('#catalog-link').classList.toggle('active', !isLesson);
  if (!isLesson) {
    document.title = 'Majstorski ispit · Elektroinstalater';
    renderCatalog();
    return;
  }
  $('#lesson-view').replaceChildren(element('p', '', 'Učitavanje lekcije…'));
  try {
    const id = hash.slice('#lesson/'.length);
    const lesson = await request(`/api/lessons/${encodeURIComponent(id)}`);
    if (version !== navigationVersion) return;
    renderLesson(lesson);
    document.title = `${lesson.title} · Majstorski ispit`;
    window.scrollTo({ top: 0, behavior: 'instant' });
  } catch (error) {
    if (version !== navigationVersion) return;
    const back = element('a', 'button', '← Povratak na lekcije');
    back.href = '#';
    const message = element('p', 'notice', `Lekciju nije moguće otvoriti. ${error.message}`);
    message.setAttribute('role', 'alert');
    $('#lesson-view').replaceChildren(message, back);
  }
}

$('#search').addEventListener('input', renderCatalog);
document.querySelectorAll('[data-filter]').forEach((button) => {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach((item) => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', active);
    });
    renderCatalog();
  });
});
window.addEventListener('hashchange', navigate);

async function initialize() {
  try {
    const [data, catalog] = await Promise.all([request('/api/lessons'), request('/api/catalog')]);
    lessons = data.lessons;
    $('#lesson-count').textContent = catalog.totalLessons;
    $('#minutes-count').textContent = catalog.totalMinutes;
    $('#source-note').textContent = catalog.source.note;
    loadProgress();
    renderProgress();
    ready = true;
    $('#loading').hidden = true;
    await navigate();
  } catch (error) {
    $('#loading').hidden = true;
    notify(`Program nije moguće učitati. ${error.message}`);
    const retry = element('button', 'button', 'Pokušaj ponovno');
    retry.type = 'button';
    retry.addEventListener('click', () => {
      notify('');
      $('#lesson-grid').replaceChildren();
      $('#loading').hidden = false;
      initialize();
    });
    $('#lesson-grid').replaceChildren(retry);
  }
}
initialize();
