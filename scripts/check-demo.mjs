// The demo email route, run against a stand-in for Brevo. Nothing is sent.
import assert from 'node:assert/strict';
import { POST } from '../app/api/demo/route.js';

let sent = [];
let answers = [];
globalThis.fetch = async (url, { body }) => {
  sent.push(JSON.parse(body));
  return new Response('', { status: answers.shift() ?? 200 });
};
console.error = () => {};

const good = { first: 'Ada', last: 'Lee', email: 'ada@example.com', company: 'Example\r\nCo', job: 'Lead', industry: 'Other', idea: '' };
const post = async (body, { origin = 'https://site.test', statuses = [] } = {}) => {
  sent = [];
  answers = statuses;
  const res = await POST(new Request('https://site.test/api/demo', { method: 'POST', headers: { origin, host: 'site.test' }, body: JSON.stringify(body) }));
  return res.status;
};

process.env.BREVO_API_KEY = '';
process.env.DEMO_FROM = '';
process.env.DEMO_TO = '';
assert.equal(await post(good), 503, 'not configured');

process.env.BREVO_API_KEY = 'test';
process.env.DEMO_FROM = 'ArcFolios <demo@example.com>';
assert.equal(await post(good), 200);
assert.equal(sent.length, 2);
assert.deepEqual(sent[0].to, [{ email: 'info@soothsayeranalytics.com' }, { email: 'eric@soothsayeranalytics.com' }]);
assert.deepEqual(sent[0].sender, { name: 'ArcFolios', email: 'demo@example.com' });
assert.deepEqual(sent[0].replyTo, { email: 'ada@example.com' });
assert.equal(sent[0].subject, 'New ArcFolios demo request: Example Co, Ada Lee');
assert.match(sent[0].textContent, /Idea shared: Not provided/);
assert.deepEqual(sent[1].to, [{ email: 'ada@example.com' }]);
assert.match(sent[1].textContent, /^Hi Ada,/);

for (const bad of [{ email: 'a@b.com,c@d.com' }, { email: 'nope' }, { first: '' }, { first: 'see www.spam.test' }, { industry: 'Banking' }, { idea: 'x'.repeat(1001) }]) {
  assert.equal(await post({ ...good, ...bad }), 400, JSON.stringify(bad).slice(0, 40));
  assert.equal(sent.length, 0);
}
assert.equal(await post(good, { origin: 'https://elsewhere.test' }), 403);
assert.equal(await post({ ...good, hp_field: 'x' }), 200);
assert.equal(sent.length, 0, 'bot gets no email');
assert.equal(await post(good, { statuses: [500] }), 502, 'team email failed');
assert.equal(sent.length, 1, 'no confirmation when the team did not get it');
assert.equal(await post(good, { statuses: [200, 500] }), 200, 'confirmation failed');
process.env.DEMO_FROM = 'demo@example.com';
assert.equal(await post(good), 200);
assert.deepEqual(sent[0].sender, { email: 'demo@example.com' });
console.log('demo route: emails and checks pass');
