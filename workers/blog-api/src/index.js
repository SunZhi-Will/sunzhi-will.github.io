// 部落格後端：人數統計與留言。資料在 D1，不存 IP、不用 cookie。
import adminPage from './admin.html';
import { clearSession, createSession, hasSession, isOwnerToken } from './auth.js';

const DAY_MS = 86_400_000;
const MAX_BODY_BYTES = 8_000;
const COMMENTS_PER_10_MIN = 3;
const MAX_PENDING = 300;

const PATH_PATTERN = /^\/(?:en|(?:en\/)?projects(?:\/[a-z0-9-]{1,80})?|blog(?:\/[A-Za-z0-9_.-]{1,100})?|pricing|links)?$/;
const SLUG_PATTERN = /^[A-Za-z0-9_-][A-Za-z0-9_.-]{0,99}$/;
const BOT_PATTERN = /bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse|curl|wget|python|axios|node-fetch/i;

const encoder = new TextEncoder();

// 以台北時間切日，和站長看報表的日期一致
const dayOf = (ms) => new Date(ms + 8 * 3_600_000).toISOString().slice(0, 10);

class HttpError extends Error {
  constructor(status, code) {
    super(code);
    this.status = status;
    this.code = code;
  }
}

async function hmacHex(secret, text) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(text));
  return [...new Uint8Array(signature).slice(0, 12)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

function visitorHash(request, env, day) {
  if (!env.HASH_SECRET) throw new Error('HASH_SECRET is not set');
  const ip = request.headers.get('cf-connecting-ip') ?? '';
  const agent = request.headers.get('user-agent') ?? '';
  // 日期放進雜湊，所以同一個人隔天就對不起來
  return hmacHex(env.HASH_SECRET, `${day}|${ip}|${agent}`);
}

async function readJson(request) {
  // 邊讀邊算大小，超過就停，不先整包讀進記憶體
  const chunks = [];
  let size = 0;
  for await (const chunk of request.body ?? []) {
    size += chunk.byteLength;
    if (size > MAX_BODY_BYTES) throw new HttpError(413, 'too_large');
    chunks.push(chunk);
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  try {
    const data = JSON.parse(new TextDecoder().decode(bytes));
    if (data && typeof data === 'object' && !Array.isArray(data)) return data;
  } catch {
    // 下面統一回 400
  }
  throw new HttpError(400, 'bad_json');
}

// 控制字元與零寬字元清掉，連續空行收成一行
const cleanText = (value) =>
  typeof value === 'string'
    ? value.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g, '').replace(/\n{3,}/g, '\n\n').trim()
    : '';

function sourceOf(data) {
  if (data.ref === 'newsletter') return 'newsletter';
  if (typeof data.referrer !== 'string' || !data.referrer) return 'direct';
  try {
    const host = new URL(data.referrer).hostname.replace(/^www\./, '').slice(0, 80);
    // 站內換頁不算來源
    return host === 'sunzhi-will.github.io' ? null : host || 'direct';
  } catch {
    return 'direct';
  }
}

const totalFor = (env, path) =>
  env.DB.prepare('SELECT readers FROM totals WHERE path = ?').bind(path).first('readers');

async function recordView(request, env, ctx) {
  const data = await readJson(request);
  const path = data.path;
  if (typeof path !== 'string' || !PATH_PATTERN.test(path)) throw new HttpError(400, 'bad_path');

  if (!BOT_PATTERN.test(request.headers.get('user-agent') || 'bot')) {
    const day = dayOf(Date.now());
    const visitor = await visitorHash(request, env, day);
    const insertSeen = env.DB.prepare('INSERT OR IGNORE INTO seen (day, path, visitor) VALUES (?, ?, ?)');
    const [page, site] = await env.DB.batch([insertSeen.bind(day, path, visitor), insertSeen.bind(day, '*', visitor)]);
    const bump = env.DB.prepare(
      'INSERT INTO daily (path, day, views, visitors) VALUES (?1, ?2, 1, ?3) ON CONFLICT (path, day) DO UPDATE SET views = views + 1, visitors = visitors + ?3'
    );
    const statements = [bump.bind(path, day, page.meta.changes), bump.bind('*', day, site.meta.changes)];
    if (page.meta.changes) {
      statements.push(env.DB.prepare('INSERT INTO totals (path, readers) VALUES (?, 1) ON CONFLICT (path) DO UPDATE SET readers = readers + 1').bind(path));
    }
    const source = sourceOf(data);
    if (source && page.meta.changes) {
      statements.push(
        env.DB.prepare('INSERT INTO sources (day, source, visits) VALUES (?, ?, 1) ON CONFLICT (day, source) DO UPDATE SET visits = visits + 1').bind(day, source)
      );
    }
    await env.DB.batch(statements);
    // 每位訪客當天第一次來時，順手清掉前天以前的去重紀錄，不必另外佔用排程額度
    if (site.meta.changes) ctx.waitUntil(env.DB.prepare('DELETE FROM seen WHERE day < ?').bind(dayOf(Date.now() - DAY_MS)).run());
  }
  return { readers: (await totalFor(env, path)) ?? 0 };
}

async function listReaders(env) {
  const { results } = await env.DB.prepare("SELECT path, readers FROM totals WHERE path >= '/blog/' AND path < '/blog0'").all();
  return { readers: Object.fromEntries(results.map((row) => [row.path.slice('/blog/'.length), row.readers])) };
}

async function listComments(url, env) {
  const slug = url.searchParams.get('slug') ?? '';
  if (!SLUG_PATTERN.test(slug)) throw new HttpError(400, 'bad_slug');
  const { results } = await env.DB.prepare(
    "SELECT id, name, body, is_author, created_at FROM comments WHERE slug = ? AND status = 'approved' ORDER BY created_at LIMIT 300"
  )
    .bind(slug)
    .all();
  return { comments: results.map(({ is_author, created_at, ...rest }) => ({ ...rest, isAuthor: is_author === 1, createdAt: created_at })) };
}

async function addComment(request, env, ctx) {
  const data = await readJson(request);
  // 隱藏欄位有值就是機器人，假裝成功，不讓它知道被擋
  if (data.website) return { status: 'pending' };
  const slug = data.slug;
  const name = cleanText(data.name).replace(/\n/g, ' ');
  const body = cleanText(data.body);
  if (typeof slug !== 'string' || !SLUG_PATTERN.test(slug)) throw new HttpError(400, 'bad_slug');
  if (!name || name.length > 40) throw new HttpError(400, 'bad_name');
  if (body.length < 2 || body.length > 2000) throw new HttpError(400, 'bad_body');

  const now = Date.now();
  const visitor = await visitorHash(request, env, dayOf(now));
  const [recent, pending] = await env.DB.batch([
    env.DB.prepare('SELECT COUNT(*) AS n FROM comments WHERE visitor = ? AND created_at > ?').bind(visitor, now - 600_000),
    env.DB.prepare("SELECT COUNT(*) AS n FROM comments WHERE status = 'pending'"),
  ]);
  if (recent.results[0].n >= COMMENTS_PER_10_MIN || pending.results[0].n >= MAX_PENDING) throw new HttpError(429, 'rate_limited');

  await env.DB.prepare('INSERT INTO comments (id, slug, name, body, visitor, created_at) VALUES (?, ?, ?, ?, ?, ?)')
    .bind(crypto.randomUUID(), slug, name, body, visitor, now)
    .run();
  if (env.NOTIFY_WEBHOOK) ctx.waitUntil(notify(env.NOTIFY_WEBHOOK, slug, env.ADMIN_ORIGIN));
  return { status: 'pending' };
}

// 選用：設定 Discord webhook 就會通知有新留言。只送文章代號，不送留言內容
async function notify(webhook, slug, origin) {
  try {
    const response = await fetch(webhook, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ content: `部落格有新留言待確認：${slug}\n${origin}/admin`, allowed_mentions: { parse: [] } }),
    });
    if (!response.ok) console.error(JSON.stringify({ event: 'notify_failed', status: response.status }));
  } catch (error) {
    console.error(JSON.stringify({ event: 'notify_failed', message: String(error) }));
  }
}

async function adminSummary(env, url) {
  const days = Math.min(Math.max(Number.parseInt(url.searchParams.get('days') ?? '30', 10) || 30, 1), 365);
  const since = dayOf(Date.now() - (days - 1) * DAY_MS);
  const previousSince = dayOf(Date.now() - (days * 2 - 1) * DAY_MS);
  const [daily, previous, pages, sources, pending, approved, commentCounts] = await env.DB.batch([
    env.DB.prepare("SELECT day, views, visitors FROM daily WHERE path = '*' AND day >= ? ORDER BY day").bind(since),
    env.DB.prepare("SELECT COALESCE(SUM(visitors), 0) AS n FROM daily WHERE path = '*' AND day >= ? AND day < ?").bind(previousSince, since),
    env.DB.prepare("SELECT path, SUM(views) AS views, SUM(visitors) AS visitors FROM daily WHERE path <> '*' AND day >= ? GROUP BY path ORDER BY visitors DESC LIMIT 500").bind(since),
    env.DB.prepare('SELECT source, SUM(visits) AS visits FROM sources WHERE day >= ? GROUP BY source ORDER BY visits DESC LIMIT 30').bind(since),
    env.DB.prepare("SELECT id, slug, name, body, created_at FROM comments WHERE status = 'pending' ORDER BY created_at LIMIT 300"),
    env.DB.prepare("SELECT id, slug, name, body, is_author, created_at FROM comments WHERE status = 'approved' ORDER BY created_at DESC LIMIT 50"),
    env.DB.prepare("SELECT slug, COUNT(*) AS n FROM comments WHERE status = 'approved' GROUP BY slug"),
  ]);
  const { readers } = await listReaders(env);
  return {
    since,
    daily: daily.results,
    previous: previous.results[0].n,
    totals: readers,
    comments: Object.fromEntries(commentCounts.results.map((row) => [row.slug, row.n])),
    pages: pages.results,
    sources: sources.results,
    pending: pending.results,
    approved: approved.results,
  };
}

async function adminAction(request, env) {
  const data = await readJson(request);
  if (data.action === 'approve' || data.action === 'delete') {
    if (typeof data.id !== 'string') throw new HttpError(400, 'bad_id');
    const sql = data.action === 'approve' ? "UPDATE comments SET status = 'approved' WHERE id = ?" : 'DELETE FROM comments WHERE id = ?';
    const { meta } = await env.DB.prepare(sql).bind(data.id).run();
    if (!meta.changes) throw new HttpError(404, 'not_found');
    return { ok: true };
  }
  if (data.action === 'reply') {
    const body = cleanText(data.body);
    if (typeof data.slug !== 'string' || !SLUG_PATTERN.test(data.slug) || !body || body.length > 2000) throw new HttpError(400, 'bad_body');
    await env.DB.prepare("INSERT INTO comments (id, slug, name, body, is_author, status, visitor, created_at) VALUES (?, ?, 'Sun', ?, 1, 'approved', 'author', ?)")
      .bind(crypto.randomUUID(), data.slug, body, Date.now())
      .run();
    return { ok: true };
  }
  throw new HttpError(400, 'bad_action');
}

async function route(request, env, ctx, url, allowed) {
  const key = `${request.method} ${url.pathname}`;
  if (url.pathname.startsWith('/admin/')) {
    // 後台只在自己的網域提供，寫入也只接受從後台頁面送出的
    if (url.origin !== env.ADMIN_ORIGIN) throw new HttpError(404, 'not_found');
    if (request.method !== 'GET' && request.headers.get('origin') !== env.ADMIN_ORIGIN) throw new HttpError(403, 'bad_origin');
    if (key === 'POST /admin/login') {
      if (!(await isOwnerToken((await readJson(request)).credential, env))) throw new HttpError(403, 'not_owner');
      return { ok: true, setCookie: await createSession(env) };
    }
    if (key === 'POST /admin/logout') return { ok: true, setCookie: clearSession() };
    if (!(await hasSession(request, env))) throw new HttpError(401, 'unauthorized');
    if (key === 'GET /admin/api') return adminSummary(env, url);
    if (key === 'POST /admin/api') return adminAction(request, env);
  }
  if (request.method === 'POST' && !allowed) throw new HttpError(403, 'bad_origin');
  if (key === 'POST /v1/view') return recordView(request, env, ctx);
  if (key === 'GET /v1/readers') return listReaders(env);
  if (key === 'GET /v1/comments') return listComments(url, env);
  if (key === 'POST /v1/comments') return addComment(request, env, ctx);
  throw new HttpError(404, 'not_found');
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (request.method === 'GET' && url.pathname === '/' && url.origin === env.ADMIN_ORIGIN) return Response.redirect(`${env.ADMIN_ORIGIN}/admin`, 302);
    if (request.method === 'GET' && url.pathname === '/admin') {
      if (url.origin !== env.ADMIN_ORIGIN) return Response.redirect(`${env.ADMIN_ORIGIN}/admin`, 302);
      return new Response(adminPage.replace('%GOOGLE_CLIENT_ID%', env.GOOGLE_CLIENT_ID).replace('%SITE_URL%', env.SITE_URL), {
        headers: {
          'content-type': 'text/html; charset=utf-8',
          'cache-control': 'no-store',
          'x-robots-tag': 'noindex',
          'referrer-policy': 'strict-origin-when-cross-origin',
          'content-security-policy': `default-src 'none'; img-src data: ${env.SITE_URL}; style-src 'unsafe-inline' https://accounts.google.com/gsi/style; script-src 'unsafe-inline' https://accounts.google.com/gsi/client; frame-src https://accounts.google.com/gsi/; connect-src 'self' ${env.SITE_URL} https://accounts.google.com/gsi/; frame-ancestors 'none'; base-uri 'none'; form-action 'none'`,
        },
      });
    }

    const origin = request.headers.get('origin') ?? '';
    const allowed = env.ALLOWED_ORIGINS.split(',').includes(origin);
    const headers = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', vary: 'origin' };
    if (allowed) headers['access-control-allow-origin'] = origin;
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: { ...headers, 'access-control-allow-methods': 'GET, POST', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400' } });
    }

    try {
      const { setCookie, ...data } = await route(request, env, ctx, url, allowed);
      if (setCookie) headers['set-cookie'] = setCookie;
      return new Response(JSON.stringify(data), { headers });
    } catch (error) {
      if (error instanceof HttpError) return new Response(JSON.stringify({ error: error.code }), { status: error.status, headers });
      console.error(JSON.stringify({ event: 'unhandled', path: url.pathname, message: String(error) }));
      return new Response(JSON.stringify({ error: 'server_error' }), { status: 500, headers });
    }
  },
};
