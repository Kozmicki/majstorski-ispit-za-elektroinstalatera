import { app } from './app.js';
import { config } from './config/index.js';

const server = app.listen(config.port, config.host, () => {
  console.log(`Majstorski ispit: http://${config.host}:${config.port}`);
});
server.on('error', (error) => {
  console.error('Poslužitelj nije moguće pokrenuti:', error.message);
  process.exitCode = 1;
});
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    server.close();
    server.closeIdleConnections();
  });
}
