// 對本機的 wrangler dev 執行，見 docs/setup/blog-api.md。只能打 127.0.0.1
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { webcrypto } from 'node:crypto';
import test from 'node:test';

const base = process.env.API_URL ?? 'http://127.0.0.1:8811';
assert.equal(new URL(base).hostname, '127.0.0.1');
const origin = 'https://sunzhi-will.github.io';
const slug = `test-${Date.now()}`;
const call = async (path, { body, ip = '1.1.1.1', ua = 'Mozilla/5.0 Test', from = origin, cookie } = {}) => {
  const response = await fetch(base + path, {
    method: body ? 'POST' : 'GET',
    headers: { origin: from, 'user-agent': ua, 'cf-connecting-ip': ip, ...(cookie ? { cookie } : {}) },
    body: body && (typeof body === 'string' ? body : JSON.stringify(body)),
  });
  return { status: response.status, data: await response.json(), cors: response.headers.get('access-control-allow-origin'), setCookie: response.headers.get('set-cookie') };
};

// 假的 Google 金鑰伺服器，對應啟動指令裡的 GOOGLE_JWKS_URL
const RS256 = { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]) };
const [google, stranger] = await Promise.all([1, 2].map(() => webcrypto.subtle.generateKey(RS256, true, ['sign', 'verify'])));
const jwks = JSON.stringify({ keys: [{ ...(await webcrypto.subtle.exportKey('jwk', google.publicKey)), kid: 'k1' }] });
const jwksServer = createServer((_request, response) => response.end(jwks));
await new Promise((resolve) => jwksServer.listen(8812, '127.0.0.1', resolve));
test.after(() => jwksServer.close());

const encode = (value) => Buffer.from(typeof value === 'string' ? value : JSON.stringify(value)).toString('base64url');
async function idToken(claims = {}, { key = google.privateKey, header = {} } = {}) {
  const now = Math.floor(Date.now() / 1000);
  const body = { iss: 'https://accounts.google.com', aud: 'test-client', exp: now + 600, email: 'owner@example.com', email_verified: true, ...claims };
  const data = `${encode({ alg: 'RS256', kid: 'k1', ...header })}.${encode(body)}`;
  return `${data}.${Buffer.from(await webcrypto.subtle.sign('RSASSA-PKCS1-v1_5', key, Buffer.from(data))).toString('base64url')}`;
}
const login = (credential, from = base) => call('/admin/login', { body: { credential }, from });
const ownerCookie = async () => (await login(await idToken())).setCookie.split(';')[0];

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

  const cookie = await ownerCookie();
  const admin = (body) => call('/admin/api', { cookie, body, from: base });
  const mine = (await admin()).data.pending.filter((item) => item.slug === slug);
  assert.equal(mine.length, 1);
  assert.equal((await admin({ action: 'approve', id: mine[0].id })).status, 200);
  assert.equal((await admin({ action: 'reply', slug, body: '謝謝' })).status, 200);
  const { comments } = (await call(`/v1/comments?slug=${slug}`)).data;
  assert.deepEqual(comments.map((item) => [item.body, item.isAuthor]), [[text, false], ['謝謝', true]]);
  assert.ok(!('visitor' in comments[0]));
  assert.equal((await admin()).data.comments[slug], 2);
  await admin({ action: 'delete', id: mine[0].id });
  assert.equal((await call(`/v1/comments?slug=${slug}`)).data.comments.length, 1);
});

test('十分鐘內最多三則留言', async () => {
  const ua = `Mozilla/5.0 limit ${slug}`;
  const send = () => call('/v1/comments', { body: { slug, name: 'A', body: '測試' }, ua });
  for (let i = 0; i < 3; i += 1) assert.equal((await send()).status, 200);
  assert.equal((await send()).status, 429);
});

test('只有站長的 Google 帳號能登入', async () => {
  const ok = await login(await idToken());
  assert.equal(ok.status, 200);
  assert.match(ok.setCookie, /HttpOnly; Secure; SameSite=Strict/);
  assert.equal(ok.data.setCookie, undefined);

  const rejected = {
    別人的帳號: await idToken({ email: 'someone@example.com' }),
    信箱未驗證: await idToken({ email_verified: false }),
    給別的網站的: await idToken({ aud: 'other-client' }),
    過期的: await idToken({ exp: Math.floor(Date.now() / 1000) - 10 }),
    不是Google發的: await idToken({ iss: 'https://evil.example' }),
    自己偽造簽章的: await idToken({}, { key: stranger.privateKey }),
    不簽章的: await idToken({}, { header: { alg: 'none' } }),
    亂填的: 'a.b.c',
  };
  for (const [name, token] of Object.entries(rejected)) {
    const result = await login(token);
    assert.equal(result.status, 403, name);
    assert.equal(result.setCookie, null, name);
  }
});

test('後台需要有效的登入，寫入只接受後台頁面', async () => {
  const cookie = await ownerCookie();
  assert.equal((await call('/admin/api')).status, 401);
  assert.equal((await call('/admin/api', { cookie })).status, 200);
  const [name, value] = cookie.split('=');
  const later = `${name}=${Number(value.split('.')[0]) + 9999}.${value.split('.')[1]}`;
  assert.equal((await call('/admin/api', { cookie: later })).status, 401, '竄改期限');
  assert.equal((await call('/admin/api', { cookie: `${name}=1.abc` })).status, 401);
  assert.equal((await call('/admin/api', { cookie, body: { action: 'delete', id: 'x' }, from: origin })).status, 403);
  assert.equal((await login(await idToken(), 'https://evil.example')).status, 403);
  assert.match((await call('/admin/logout', { cookie, body: {}, from: base })).setCookie, /Max-Age=0/);
});
