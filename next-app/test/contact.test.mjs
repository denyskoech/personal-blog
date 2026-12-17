import test from 'node:test';
import assert from 'node:assert/strict';
import { sendMessage } from '../src/lib/contact.mjs';

const draft = Object.freeze({ name: 'Test', email: 'demo@example.com', message: 'A short note' });

test('POST sends the form as JSON and requires confirmation', async () => {
  let sent;
  const result = await sendMessage(draft, async (url, options) => {
    sent = { url, ...options };
    return Response.json({ success: true });
  });
  assert.equal(sent.url, '/api/messages');
  assert.equal(sent.method, 'POST');
  assert.equal(sent.headers['Content-Type'], 'application/json');
  assert.deepEqual(JSON.parse(sent.body), draft);
  assert.equal(result.status, 'sent');
});

for (const [label, attempt] of [
  ['server failure', () => Response.json({}, { status: 500 })],
  ['network failure', () => Promise.reject(new Error('offline'))],
  ['unexpected HTML', () => new Response('<html></html>')],
  ['unconfirmed response', () => Response.json({ success: false })],
]) {
  test(label + ' leaves the same draft available to retry', async () => {
    const attempts = [];
    const request = async (_url, { body }) => {
      attempts.push(JSON.parse(body));
      return attempts.length === 1 ? attempt() : Response.json({ success: true });
    };
    const failed = await sendMessage(draft, request);
    assert.equal(failed.status, 'error');
    assert.match(failed.message, /confirm/);
    assert.equal(attempts.length, 1);
    const retried = await sendMessage(draft, request);
    assert.equal(retried.status, 'sent');
    assert.deepEqual(attempts, [draft, draft]);
  });
}

test('invalid submissions get a useful correction', async () => {
  const result = await sendMessage(draft, async () => new Response(null, { status: 400 }));
  assert.equal(result.status, 'error');
  assert.match(result.message, /email/);
});
