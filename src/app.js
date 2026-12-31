import express from 'express';
import helmet from 'helmet';
import { config } from './config/index.js';
import { lessonsRouter } from './routes/lessons.routes.js';

export const app = express();
app.disable('x-powered-by');
app.use(helmet({
  contentSecurityPolicy: {
    directives: { 'upgrade-insecure-requests': null },
  },
}));
app.use(express.json({ limit: '16kb' }));
app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));
app.get('/api/source', (_req, res, next) => {
  res.type('pdf').sendFile(config.sourcePdf, (error) => {
    if (error) next(error);
  });
});
app.use('/api', lessonsRouter);
app.use(express.static(config.publicDir));
app.use((_req, res) => res.status(404).json({ error: 'Tražena stranica nije pronađena.' }));
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  const status = Number.isInteger(error.status) && error.status >= 400 && error.status < 600 ? error.status : 500;
  if (status >= 500) console.error(`${req.method} ${req.path}`, error);
  res.status(status).json({
    error: status >= 500 ? 'Dogodila se pogreška na poslužitelju.' :
      error.type === 'entity.parse.failed' ? 'Tijelo zahtjeva mora biti valjan JSON.' :
      error.type === 'entity.too.large' ? 'Zahtjev je prevelik.' : error.message,
  });
});
