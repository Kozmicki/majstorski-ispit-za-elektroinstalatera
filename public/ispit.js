import { createLessonImage, element } from './ui.js';

const select = document.querySelector('#topic-select');
const container = document.querySelector('#summary-topics');
const count = document.querySelector('#summary-count');
const errorBox = document.querySelector('#summary-error');
let topics = [];

function render() {
  const visible = topics.filter((topic) => !select.value || topic.id === select.value);
  container.replaceChildren(...visible.map((topic) => {
    const section = element('section', 'summary-topic');
    const heading = element('h2', '', `${String(topic.number).padStart(2, '0')} · ${topic.title}`);
    heading.id = `topic-${topic.id}`;
    section.setAttribute('aria-labelledby', heading.id);
    const source = element('a', 'summary-source', `PDF · str. ${topic.pages.join(', ')} ↗`);
    source.href = `/api/source#page=${topic.pages[0]}`;
    source.target = '_blank';
    source.rel = 'noopener';
    source.setAttribute('aria-label', `Izvorni PDF, stranica ${topic.pages[0]} (nova kartica)`);
    const header = element('header', 'summary-topic-header');
    header.append(heading, source);
    const list = element('ol', 'summary-answers');
    list.append(...topic.items.map((item) => {
      const row = element('li', 'summary-answer');
      const content = element('div', 'summary-answer-content');
      content.append(element('h3', '', item.requirement), element('p', '', item.answer));
      row.append(content, createLessonImage(item.image));
      return row;
    }));
    section.append(header, list);
    return section;
  }));
  count.textContent = `${visible.reduce((sum, topic) => sum + topic.items.length, 0)} kratkih odgovora · područja: ${visible.length}`;
}

async function load() {
  errorBox.hidden = true;
  select.disabled = true;
  count.textContent = 'Učitavanje ispitnog sažetka…';
  try {
    const response = await fetch('/api/exam-prep');
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Zahtjev nije uspio.');
    topics = data.topics;
    document.querySelector('#summary-note').textContent = data.note;
    select.replaceChildren(element('option', '', 'Sva područja'));
    select.firstElementChild.value = '';
    topics.forEach((topic) => {
      const option = element('option', '', `${topic.number}. ${topic.title}`);
      option.value = topic.id;
      select.append(option);
    });
    select.disabled = false;
    render();
  } catch (error) {
    count.textContent = 'Sažetak nije učitan.';
    const retry = element('button', 'button', 'Pokušaj ponovno');
    retry.type = 'button';
    retry.addEventListener('click', load);
    errorBox.replaceChildren(element('p', '', `Ispitni sažetak nije moguće učitati. ${error.message}`), retry);
    errorBox.hidden = false;
  }
}

select.addEventListener('change', render);
load();
