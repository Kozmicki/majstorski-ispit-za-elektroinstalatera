import { lessons, source } from './lessons.data.js';
import { lessonImages } from './lessons.images.js';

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
