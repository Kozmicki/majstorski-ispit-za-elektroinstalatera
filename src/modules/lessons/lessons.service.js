import { lessons, source } from './lessons.data.js';
import { lessonImages } from './lessons.images.js';
import { examAnswers } from './exam.answers.js';
import { getExamItemImage } from './exam.images.js';
import { examBank, practicalThemes } from '../exam/exam.bank.js';

export function listLessons(query = '') {
  const search = query.trim().toLocaleLowerCase('hr');
  return lessons.filter((lesson) =>
    `${lesson.title} ${lesson.description} ${lesson.outcomes.join(' ')}`
      .toLocaleLowerCase('hr').includes(search)
  ).map(({ id, number, title, description, minutes, pages, examWeight }) => ({
    id, number, title, description, minutes, pages, examWeight,
  }));
}

export function getLesson(id) {
  const lesson = lessons.find((item) => item.id === id);
  if (!lesson) return null;
  return {
    ...lesson,
    example: { ...lesson.example, image: lessonImages[id] },
    questions: lesson.questions.map(({ prompt, options }, index) => ({ id: index, prompt, options })),
  };
}

export function gradeLesson(id, answers) {
  const lesson = lessons.find((item) => item.id === id);
  if (!lesson) return null;
  if (!Array.isArray(answers) || answers.length !== lesson.questions.length ||
    answers.some((answer, index) => !Number.isInteger(answer) || answer < 0 ||
      answer >= lesson.questions[index].options.length)) {
    const error = new Error('Odgovori moraju sadržavati jedan valjan odabir za svako pitanje.');
    error.status = 400;
    throw error;
  }
  const results = lesson.questions.map((question, index) => ({
    id: index,
    correct: answers[index] === question.correctIndex,
    correctIndex: question.correctIndex,
    explanation: question.explanation,
  }));
  const score = results.filter((item) => item.correct).length;
  const percent = Math.round(score / results.length * 100);
  return { score, total: results.length, percent, passed: percent >= 60, results };
}

export function getCatalog() {
  return { source, totalLessons: lessons.length, totalMinutes: lessons.reduce((sum, lesson) => sum + lesson.minutes, 0) };
}

export function getExamPrep() {
  const topics = lessons.map((lesson) => {
    const answers = examAnswers[lesson.id];
    if (!answers || answers.length !== lesson.examChecklist.length ||
      answers.some((answer) => typeof answer !== 'string' || !answer.trim())) {
      throw new Error(`Nepotpuni ispitni odgovori za područje ${lesson.id}.`);
    }
    return {
      id: lesson.id,
      number: lesson.number,
      title: lesson.title,
      pages: lesson.pages,
      items: lesson.examChecklist.map((requirement, index) => ({
        requirement,
        answer: answers[index],
        image: getExamItemImage(lesson.id, index),
      })),
    };
  });
  return {
    title: 'Ovo treba znati na ispitu',
    note: 'Autorski sažetak prema ishodima PDF kataloga, ne službena pitanja ni jamstvo sadržaja ispita. Svaka stavka ima pripadajuću fotografiju ili obrazovnu shemu, a ne izvedbeni nacrt. Rad na instalacijama prepusti osposobljenim osobama.',
    totalItems: topics.reduce((sum, topic) => sum + topic.items.length, 0),
    topics,
  };
}

export function getExamBank(area) {
  const areas = ['gospodarstvo', 'pravni-propisi', 'radna-pedagogija', 'elektrotehnika'];
  if (area && !areas.includes(area)) {
    const error = new Error('Nepoznato područje probnog ispita.');
    error.status = 400;
    throw error;
  }
  const selected = area ? examBank.filter((item) => item.area === area) : examBank;
  return selected.map((item, index) => ({
    id: `${area || 'kombinirano'}-${index}`,
    area: item.area,
    chapter: item.chapter,
    level: item.level,
    type: item.type,
    prompt: item.prompt,
    options: item.options,
  }));
}

export function createSimulation(area, count = 20) {
  let selected = examBank;
  if (area) selected = examBank.filter((item) => item.area === area);
  if (!['gospodarstvo', 'pravni-propisi', 'radna-pedagogija', 'elektrotehnika', undefined].includes(area)) {
    const error = new Error('Nepoznato područje probnog ispita.');
    error.status = 400;
    throw error;
  }
  const safeCount = Math.min(Math.max(Number(count) || 20, 1), 100);
  const pool = [...selected];
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, safeCount).map((item, index) => {
    const options = item.options ? [...item.options] : undefined;
    if (options) {
      const order = options.map((_, i) => i);
      for (let i = order.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
      item = { ...item, options: order.map((i) => options[i]) };
      if (Array.isArray(item.correct)) {
        item.correct = item.correct.map((oldIndex) => order.indexOf(oldIndex));
      } else if (Number.isInteger(item.correct)) item.correct = order.indexOf(item.correct);
    }
    return {
      id: `${index}-${Math.random().toString(36).slice(2, 8)}`,
      area: item.area,
      chapter: item.chapter,
      level: item.level,
      type: item.type,
      prompt: item.prompt,
      options: item.options,
      answers: item.answers,
    };
  });
}

export function gradeSimulation(answers) {
  if (!Array.isArray(answers) || answers.length === 0) {
    const error = new Error('Odgovori moraju biti popis.');
    error.status = 400;
    throw error;
  }
  const results = answers.map((answer) => {
    const item = examBank.find((candidate) =>
      `${candidate.prompt}` === answer.prompt
    );
    if (!item) return { correct: false, explanation: 'Pitanje više nije dostupno u bazi.' };
    let correct = false;
    if (item.type === 'multiple') {
      const submitted = Array.isArray(answer.answer) ? answer.answer : [];
      const correctOptions = item.correct.map((index) => item.options[index]);
      correct = submitted.length === correctOptions.length &&
        correctOptions.every((option) => submitted.includes(option));
    } else if (item.type === 'text') {
      const submitted = String(answer.answer || '').trim().toLocaleLowerCase('hr');
      correct = item.answers.some((accepted) => submitted.includes(accepted.toLocaleLowerCase('hr')));
    } else if (Number.isInteger(item.correct) && item.options) {
      correct = answer.answer === item.options[item.correct];
    }
    return {
      correct,
      prompt: item.prompt,
      answer: answer.answer,
      correctAnswer: item.type === 'multiple'
        ? item.correct.map((index) => item.options[index])
        : item.type === 'text' ? item.answers.join(' / ') : item.options?.[item.correct],
      explanation: item.explanation,
      area: item.area,
      chapter: item.chapter,
    };
  });
  const score = results.filter((item) => item.correct).length;
  const percent = Math.round(score / results.length * 100);
  return { score, total: results.length, percent, passed: percent >= 60, results };
}

export function getPracticalThemes() {
  return practicalThemes.map((theme, index) => {
    const steps = [
      `Priprema: najavi cilj „${theme.goal}”, provjeri predznanje i pripremi ${theme.tools}`,
      `Pokazivanje i objašnjavanje: podijeli radnju na korake i pokaži sigurnu izvedbu.`,
      `Ponavljanje uz učenikovo izvođenje: učenik izgovara korake i izvede radnju uz mentorovu pomoć.`,
      `Vježbanje i osamostaljivanje: učenik ponavlja zadatak samostalno i provjerava rezultat prema kriterijima.`,
    ];
    return { id: index + 1, ...theme, steps };
  });
}
