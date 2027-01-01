import { Router } from 'express';
import { getCatalog, getExamPrep, getLesson, gradeLesson, listLessons, createSimulation, gradeSimulation, getPracticalThemes } from '../modules/lessons/lessons.service.js';
import { getExamImageSvg } from '../modules/lessons/exam.images.js';
import path from 'node:path';

export const lessonsRouter = Router();

lessonsRouter.get('/catalog', (_req, res) => res.json(getCatalog()));
lessonsRouter.get('/exam-prep', (_req, res) => res.json(getExamPrep()));
lessonsRouter.get('/sources/general', (_req, res) => {
  res.type('pdf').sendFile(path.resolve(process.cwd(), 'files/Pravo_i_gospodarstvo.pdf'));
});
lessonsRouter.get('/sources/pedagogy', (_req, res) => {
  res.type('pdf').sendFile(path.resolve(process.cwd(), 'files/Radna_pedagogija.pdf'));
});
lessonsRouter.get('/exam-prep/images/:lessonId/:index.svg', (req, res) => {
  const index = Number(req.params.index);
  if (!/^\d+$/.test(req.params.index) || !Number.isSafeInteger(index)) {
    return res.status(404).json({ error: 'Ilustracija nije pronađena.' });
  }
  const svg = getExamImageSvg(req.params.lessonId, index);
  if (!svg) return res.status(404).json({ error: 'Ilustracija nije pronađena.' });
  res.type('svg').send(svg);
});
lessonsRouter.get('/exam/simulation', (req, res) => {
  const area = typeof req.query.area === 'string' && req.query.area !== 'kombinirano'
    ? req.query.area : undefined;
  try {
    const count = req.query.count === undefined ? 20 : Number(req.query.count);
    res.json({ questions: createSimulation(area, count) });
  } catch (error) {
    res.status(error.status || 400).json({ error: error.message });
  }
});
lessonsRouter.post('/exam/simulation/grade', (req, res) => {
  try {
    res.json(gradeSimulation(req.body?.answers));
  } catch (error) {
    res.status(error.status || 400).json({ error: error.message });
  }
});
lessonsRouter.get('/practical-themes', (_req, res) => res.json({ themes: getPracticalThemes() }));
lessonsRouter.get('/lessons', (req, res) => {
  if (req.query.q !== undefined && typeof req.query.q !== 'string') {
    return res.status(400).json({ error: 'Parametar q mora biti tekst.' });
  }
  res.json({ lessons: listLessons(req.query.q) });
});
lessonsRouter.get('/lessons/:id', (req, res) => {
  const lesson = getLesson(req.params.id);
  if (!lesson) return res.status(404).json({ error: 'Lekcija nije pronađena.' });
  res.json(lesson);
});
lessonsRouter.post('/lessons/:id/quiz', (req, res) => {
  const result = gradeLesson(req.params.id, req.body?.answers);
  if (!result) return res.status(404).json({ error: 'Lekcija nije pronađena.' });
  res.json(result);
});
