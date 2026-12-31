import { Router } from 'express';
import { getCatalog, getLesson, gradeLesson, listLessons } from '../modules/lessons/lessons.service.js';

export const lessonsRouter = Router();

lessonsRouter.get('/catalog', (_req, res) => res.json(getCatalog()));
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
