const area = document.querySelector('#area');
const count = document.querySelector('#count');
const start = document.querySelector('#start');
const simulation = document.querySelector('#simulation');
const card = document.querySelector('#question-card');
const progress = document.querySelector('#question-progress');
const next = document.querySelector('#next');
const result = document.querySelector('#result');
const status = document.querySelector('#sim-status');
let questions = [];
let index = 0;
let answers = [];

async function request(path, options) {
  const response = await fetch(path, options);
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Zahtjev nije uspio.');
  return data;
}

function renderQuestion() {
  const item = questions[index];
  progress.textContent = `Pitanje ${index + 1} od ${questions.length} · ${item.area} · ${item.level}`;
  const heading = document.createElement('h2');
  heading.textContent = item.prompt;
  card.replaceChildren(heading);
  if (item.type === 'multiple') {
    item.options.forEach((option) => {
      const label = document.createElement('label');
      label.className = 'answer';
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.value = option;
      label.append(input, document.createTextNode(option));
      card.append(label);
    });
  } else if (item.type === 'text') {
    const input = document.createElement('input');
    input.id = 'text-answer';
    input.type = 'text';
    input.className = 'text-answer';
    input.placeholder = 'Kratak odgovor';
    card.append(input);
  } else {
    item.options.forEach((option) => {
      const label = document.createElement('label');
      label.className = 'answer';
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'answer';
      input.value = option;
      label.append(input, document.createTextNode(option));
      card.append(label);
    });
  }
  next.textContent = index === questions.length - 1 ? 'Predaj odgovor →' : 'Sljedeće pitanje →';
}

function collectAnswer() {
  const item = questions[index];
  let answer;
  if (item.type === 'multiple') {
    answer = [...card.querySelectorAll('input[type="checkbox"]:checked')].map((input) => input.value);
  } else if (item.type === 'text') {
    answer = card.querySelector('#text-answer').value.trim();
  } else {
    answer = card.querySelector('input[type="radio"]:checked')?.value;
  }
  answers.push({ prompt: item.prompt, answer });
}

start.addEventListener('click', async () => {
  start.disabled = true;
  result.hidden = true;
  try {
    const data = await request(`/api/exam/simulation?area=${encodeURIComponent(area.value)}&count=${encodeURIComponent(count.value)}`);
    questions = data.questions;
    index = 0;
    answers = [];
    simulation.hidden = false;
    status.textContent = 'Odgovori na jedno pitanje odjednom.';
    renderQuestion();
  } catch (error) {
    status.textContent = error.message;
  } finally {
    start.disabled = false;
  }
});

next.addEventListener('click', async () => {
  collectAnswer();
  if (index < questions.length - 1) {
    index += 1;
    renderQuestion();
    return;
  }
  next.disabled = true;
  try {
    const data = await request('/api/exam/simulation/grade', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ answers }),
    });
    simulation.hidden = true;
    result.hidden = false;
    const heading = document.createElement('h2');
    heading.textContent = `${data.score}/${data.total} točnih · ${data.percent}% · ${data.passed ? 'Prošao/la prag od 60%' : 'Ponovi gradivo i pokušaj ponovno'}`;
    result.replaceChildren(heading);
    data.results.filter((item) => !item.correct).forEach((item) => {
      const box = document.createElement('div');
      box.className = 'wrong-answer';
      box.innerHTML = `<h3>${item.prompt}</h3><p><strong>Tvoj odgovor:</strong> ${item.answer ?? 'Nije odgovoreno'}</p><p><strong>Točan odgovor:</strong> ${Array.isArray(item.correctAnswer) ? item.correctAnswer.join(', ') : item.correctAnswer}</p><p>${item.explanation}</p><small>${item.area} · ${item.chapter}</small>`;
      result.append(box);
    });
    const saved = { date: new Date().toISOString(), area: area.value, count: data.total, percent: data.percent, score: data.score };
    const key = 'majstorski-ispit:simulation-results:v1';
    const prior = JSON.parse(localStorage.getItem(key) || '[]');
    localStorage.setItem(key, JSON.stringify([saved, ...prior].slice(0, 20)));
    status.textContent = 'Rezultat je spremljen u ovom pregledniku.';
  } catch (error) {
    status.textContent = error.message;
  } finally {
    next.disabled = false;
  }
});

async function loadThemes() {
  try {
    const data = await request('/api/practical-themes');
    const container = document.querySelector('#practical-themes');
    container.replaceChildren(...data.themes.map((theme) => {
      const article = document.createElement('article');
      article.className = 'practical-theme';
      article.innerHTML = `<h3>${theme.id}. ${theme.title}</h3>
        <p><strong>Cilj:</strong> ${theme.goal}</p>
        <p><strong>Predznanje:</strong> ${theme.priorKnowledge}</p>
        <p><strong>Alat i materijal:</strong> ${theme.tools}</p>
        <p><strong>Zaštita:</strong> ${theme.safety}</p>
        <ol>${theme.steps.map((step) => `<li>${step}</li>`).join('')}</ol>
        <p><strong>Upute učeniku:</strong> Najprije ${theme.steps.map((step) => step.split(': ')[1] || step).join('; potom ')}.</p>
        <p><strong>Moguće pogreške:</strong> ${theme.errors.join('; ')}.</p>
        <p><strong>Ispravak:</strong> ${theme.correction}</p>`;
      return article;
    }));
  } catch (error) {
    document.querySelector('#practical-themes').textContent = error.message;
  }
}

loadThemes();
