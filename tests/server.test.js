const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { createApp, getMockReply } = require('../server');

let server;
let baseUrl;

before(async () => {
  const app = createApp();
  await new Promise((resolve) => {
    server = app.listen(0, '127.0.0.1', resolve);
  });
  const { port } = server.address();
  baseUrl = `http://127.0.0.1:${port}`;
});

after(async () => {
  await new Promise((resolve) => server.close(resolve));
});

test('getMockReply includes the submitted prompt', () => {
  const reply = getMockReply('Explain machine learning');
  assert.match(reply, /Explain machine learning/);
});

test('POST /api/prompt returns 400 for empty prompt', async () => {
  const res = await fetch(`${baseUrl}/api/prompt`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt: '   ' }),
  });

  assert.equal(res.status, 400);
  const data = await res.json();
  assert.match(data.error, /prompt/i);
});

test('POST /api/prompt returns 400 when prompt is missing', async () => {
  const res = await fetch(`${baseUrl}/api/prompt`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({}),
  });

  assert.equal(res.status, 400);
});

test('POST /api/prompt returns mock reply without API key', async () => {
  const originalKey = process.env.OPENAI_API_KEY;
  delete process.env.OPENAI_API_KEY;

  const res = await fetch(`${baseUrl}/api/prompt`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt: 'Explain machine learning' }),
  });

  if (originalKey) {
    process.env.OPENAI_API_KEY = originalKey;
  }

  assert.equal(res.status, 200);
  const data = await res.json();
  assert.match(data.reply, /Explain machine learning/);
  assert.equal(data.source, 'mock');
});

test('GET / serves the prompt page', async () => {
  const res = await fetch(`${baseUrl}/`);
  assert.equal(res.status, 200);
  const html = await res.text();
  assert.match(html, /Your prompt/);
  assert.match(html, /id="submit-btn"/);
});
