// 對本機的 wrangler dev 執行，見 docs/setup/blog-api.md。只能打 127.0.0.1
import assert from 'node:assert/strict';
import test from 'node:test';

const base = process.env.API_URL ?? 'http://127.0.0.1:8799';
assert.equal(new URL(base).hostname, '127.0.0.1');
const origin = 'https://sunzhi-will.github.io';
const slug = `test-${Date.now()}`;
const call = async (path, { body, ip = '1.1.1.1', ua = 'Mozilla/5.0 Test', from = origin, token } = {}) => {
  const response = await fetch(base + path, {
    method: body ? 'POST' : 'GET',
    headers: { origin: from, 'user-agent': ua, 'cf-connecting-ip': ip, ...(token ? { authorization: `Bearer ${token}` } : {}) },
    body: body && (typeof body === 'string' ? body : JSON.stringify(body)),
  });
  return { status: response.status, data: await response.json(), cors: response.headers.get('access-control-allow-origin') };
};
const view = (extra = {}, options = {}) => call('/v1/view', { body: { path: `/blog/${slug}`, ...extra }, ...options });

test('同一人同一天只算一次，機器人不算', async () => {
  assert.equal((await view({ ref: 'newsletter' })).data.readers, 1);
  assert.equal((await view()).data.readers, 1);
  assert.equal((await view({}, { ua: 'Mozilla/5.0 Safari' })).data.readers, 2);
  assert.equal((await view({}, { ua: 'Googlebot/2.1' })).data.readers, 2);
  assert.equal((await call('/v1/readers')).data.readers[slug], 2);
});

test('拒絕不認得的路徑、來源與過大的內容', async () => {
  assert.equal((await view({ path: '/wp-admin' })).status, 400);
  const foreign = await view({}, { from: 'https://evil.example' });
  assert.equal(foreign.status, 403);
  assert.equal(foreign.cors, null);
  assert.equal((await call('/v1/comments', { body: 'x'.repeat(9000) })).status, 413);
  assert.equal((await call('/v1/comments', { body: '{oops' })).status, 400);
});

test('留言要先審核，公開後才看得到，站長可以回覆與刪除', async () => {
  const ua = `Mozilla/5.0 ${slug}`;
  const text = '<img src=x onerror=alert(1)> 你好';
  assert.equal((await call('/v1/comments', { body: { slug, name: '讀者', body: text }, ua })).data.status, 'pending');
  assert.equal((await call('/v1/comments', { body: { slug, name: 'bot', body: 'spam', website: 'x' }, ua })).status, 200);
  assert.equal((await call('/v1/comments', { body: { slug, name: '', body: 'hi' }, ua })).status, 400);
  assert.deepEqual((await call(`/v1/comments?slug=${slug}`)).data.comments, []);

  assert.equal((await call('/admin/api')).status, 401);
  assert.equal((await call('/admin/api', { token: 'wrong' })).status, 401);
  const token = 'local-test-token';
  const mine = (await call('/admin/api', { token })).data.pending.filter((item) => item.slug === slug);
  assert.equal(mine.length, 1);
  assert.equal((await call('/admin/api', { token, body: { action: 'approve', id: mine[0].id } })).status, 200);
  assert.equal((await call('/admin/api', { token, body: { action: 'reply', slug, body: '謝謝' } })).status, 200);
  const { comments } = (await call(`/v1/comments?slug=${slug}`)).data;
  assert.deepEqual(comments.map((item) => [item.body, item.isAuthor]), [[text, false], ['謝謝', true]]);
  assert.ok(!('visitor' in comments[0]));
  await call('/admin/api', { token, body: { action: 'delete', id: mine[0].id } });
  assert.equal((await call(`/v1/comments?slug=${slug}`)).data.comments.length, 1);
});

test('十分鐘內最多三則留言', async () => {
  const ua = `Mozilla/5.0 limit ${slug}`;
  const send = () => call('/v1/comments', { body: { slug, name: 'A', body: '測試' }, ua });
  for (let i = 0; i < 3; i += 1) assert.equal((await send()).status, 200);
  assert.equal((await send()).status, 429);
});
