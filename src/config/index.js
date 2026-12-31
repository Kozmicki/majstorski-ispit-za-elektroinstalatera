import { fileURLToPath } from 'node:url';

const port = Number(process.env.PORT ?? 3000);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT mora biti cijeli broj između 1 i 65535.');
}

export const config = Object.freeze({
  port,
  host: process.env.HOST ?? '127.0.0.1',
  publicDir: fileURLToPath(new URL('../../public/', import.meta.url)),
  sourcePdf: fileURLToPath(new URL('../../files/Elektroinstalater.pdf', import.meta.url)),
});
