import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { app } from '../src/app.js';
import { lessons } from '../src/modules/lessons/lessons.data.js';
import { gradeLesson } from '../src/modules/lessons/lessons.service.js';

let server;
let baseUrl;
before(async () => {
  server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});
after(() => new Promise((resolve, reject) => {
  server.close((error) => error ? reject(error) : resolve());
  server.closeAllConnections();
}));

test('katalog pokriva svih 15 područja PDF-a, a pregled ne otkriva odgovore', async () => {
  const response = await fetch(`${baseUrl}/api/lessons`);
  assert.equal(response.status, 200);
  const data = await response.json();
  assert.equal(data.lessons.length, 15);
  assert.equal(new Set(data.lessons.map((lesson) => lesson.id)).size, 15);
  assert.equal(data.lessons.reduce((sum, lesson) => sum + lesson.examWeight, 0), 100);
  for (const lesson of data.lessons) {
    assert.equal('questions' in lesson, false);
    const detail = await (await fetch(`${baseUrl}/api/lessons/${lesson.id}`)).json();
    assert.ok(detail.sections.length >= 3);
    assert.ok(detail.outcomes.length >= 3);
    assert.ok(detail.example.text);
    assert.ok(detail.pages.every((page) => page >= 1 && page <= 24));
    for (const question of detail.questions) {
      assert.equal('correctIndex' in question, false);
      assert.equal('explanation' in question, false);
    }
    const answers = lessons.find((item) => item.id === lesson.id).questions.map((item) => item.correctIndex);
    const result = await (await fetch(`${baseUrl}/api/lessons/${lesson.id}/quiz`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ answers }),
    })).json();
    assert.equal(result.percent, 100);
    assert.equal(result.passed, true);
  }
});

test('pretraga radi bez obzira na veličinu slova, a neispravni parametri se odbijaju', async () => {
  const data = await (await fetch(`${baseUrl}/api/lessons?q=RASVJETA`)).json();
  assert.ok(data.lessons.some((lesson) => lesson.id === 'elektricna-rasvjeta'));
  const empty = await (await fetch(`${baseUrl}/api/lessons?q=nepostojeci-pojam`)).json();
  assert.deepEqual(empty.lessons, []);
  assert.equal((await fetch(`${baseUrl}/api/lessons?q=a&q=b`)).status, 400);
});

test('svih 15 proširenih lekcija izlaže zaseban sadržajan pregled ispitnih ishoda', async () => {
  for (const lesson of lessons) {
    const response = await fetch(`${baseUrl}/api/lessons/${lesson.id}`);
    assert.equal(response.status, 200);
    const detail = await response.json();
    assert.ok(detail.sections.length >= 6, `${lesson.id}: gradivo nije prošireno`);
    assert.ok(Array.isArray(detail.examChecklist), `${lesson.id}: nedostaje ispitni pregled`);
    assert.ok(detail.examChecklist.length >= 6, `${lesson.id}: nepotpun ispitni pregled`);
    assert.equal(new Set(detail.examChecklist).size, detail.examChecklist.length);
    assert.ok(detail.examChecklist.every((item) => typeof item === 'string' && item.trim().length > 40));
    assert.ok(detail.sections.every((item) => item.title && item.text));
    assert.ok(detail.example.image, `${lesson.id}: izgubljen slikovni primjer`);
    assert.equal(detail.questions.length, lesson.questions.length);
  }
  const catalog = await (await fetch(`${baseUrl}/api/catalog`)).json();
  assert.equal(catalog.totalMinutes, lessons.reduce((sum, lesson) => sum + lesson.minutes, 0));
  assert.match(catalog.source.note, /nisu službena pitanja/i);
});

test('svaka lekcija ima dostupnu lokalnu sliku s opisom, izvorom i licencom', async () => {
  for (const lesson of lessons) {
    const detail = await (await fetch(`${baseUrl}/api/lessons/${lesson.id}`)).json();
    const image = detail.example.image;
    assert.ok(image.alt && image.caption && image.author && image.license && image.changes);
    assert.match(image.src, /^\/images\/examples\/[\w-]+\.(svg|jpg|png)$/);
    assert.equal(new URL(image.sourceUrl).hostname, 'commons.wikimedia.org');
    assert.equal(new URL(image.licenseUrl).protocol, 'https:');
    const response = await fetch(`${baseUrl}${image.src}`);
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /^image\//);
    const bytes = new Uint8Array(await response.arrayBuffer());
    assert.ok(bytes.length > 100);
    if (image.src.endsWith('.svg')) {
      assert.match(new TextDecoder().decode(bytes), /<svg[\s>]/);
    } else if (image.src.endsWith('.jpg')) {
      assert.deepEqual([...bytes.slice(0, 3)], [255, 216, 255]);
    } else {
      assert.deepEqual([...bytes.slice(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]);
    }
  }
});

test('kviz računa pogrešne i djelomično točne odgovore', () => {
  const lesson = lessons[0];
  const wrong = lesson.questions.map((item) => (item.correctIndex + 1) % item.options.length);
  assert.equal(gradeLesson(lesson.id, wrong).percent, 0);
  const partial = [...wrong];
  partial[0] = lesson.questions[0].correctIndex;
  const result = gradeLesson(lesson.id, partial);
  assert.equal(result.percent, 50);
  assert.equal(result.passed, false);
  assert.equal(result.results[0].correct, true);
  assert.ok(result.results[0].explanation);
});

test('kviz odbija izostavljene, nepotpune i nevaljane odgovore', async () => {
  for (const answers of [undefined, [], [0], [0, 10], [-1, 0], ['1', 0], [0.5, 0], null, { 0: 1 }]) {
    const response = await fetch(`${baseUrl}/api/lessons/propisi-i-norme/quiz`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ answers }),
    });
    assert.equal(response.status, 400);
    assert.ok((await response.json()).error);
  }
});

test('nepoznate lekcije i putanje vraćaju 404, a neispravan JSON 400', async () => {
  assert.equal((await fetch(`${baseUrl}/api/lessons/nepoznata`)).status, 404);
  assert.equal((await fetch(`${baseUrl}/api/lessons/nepoznata/quiz`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}',
  })).status, 404);
  assert.equal((await fetch(`${baseUrl}/nepoznato`)).status, 404);
  const malformed = await fetch(`${baseUrl}/api/lessons/propisi-i-norme/quiz`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{',
  });
  assert.equal(malformed.status, 400);
  assert.match((await malformed.json()).error, /JSON/);
});

test('frontend, sigurnosna zaglavlja, PDF i podaci o katalogu su dostupni', async () => {
  const response = await fetch(baseUrl);
  assert.equal(response.status, 200);
  assert.match(await response.text(), /<html lang="hr">/);
  assert.ok(response.headers.get('content-security-policy'));
  assert.equal(response.headers.get('x-powered-by'), null);
  for (const path of ['/styles.css', '/app.js', '/api/health']) {
    assert.equal((await fetch(`${baseUrl}${path}`)).status, 200);
  }
  const pdf = await fetch(`${baseUrl}/api/source`);
  assert.equal(pdf.status, 200);
  assert.match(pdf.headers.get('content-type'), /application\/pdf/);
  const bytes = new Uint8Array(await pdf.arrayBuffer());
  assert.equal(new TextDecoder().decode(bytes.slice(0, 5)), '%PDF-');
  const catalog = await (await fetch(`${baseUrl}/api/catalog`)).json();
  assert.equal(catalog.totalLessons, 15);
  assert.equal(catalog.source.exam.passPercent, 60);
  assert.equal(catalog.source.exam.minutes, 120);
});
