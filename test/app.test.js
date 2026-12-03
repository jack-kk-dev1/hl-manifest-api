'use strict';

const test = require('node:test');
const assert = require('node:assert');
const http = require('node:http');
const app = require('../src/app');
const { summarizeByPort } = require('../src/lib/summary');

test('health endpoint reports ok', async () => {
  const server = app.listen(0);
  const { port } = server.address();
  const body = await new Promise((resolve, reject) => {
    http.get({ port, path: '/health' }, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => resolve(JSON.parse(data)));
    }).on('error', reject);
  });
  server.close();
  assert.strictEqual(body.status, 'ok');
});

test('summarizeByPort counts containers per port', () => {
  const result = summarizeByPort([{ port: 'Rotterdam' }, { port: 'Singapore' }, { port: 'Rotterdam' }]);
  assert.deepStrictEqual(result, { Rotterdam: 2, Singapore: 1 });
});
