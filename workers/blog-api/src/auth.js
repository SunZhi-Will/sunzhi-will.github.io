// 站長登入：Google 簽發的 ID token 換成這個網站自己的 cookie。只有 ADMIN_EMAIL 能進
const GOOGLE_JWKS = 'https://www.googleapis.com/oauth2/v3/certs';
const ISSUERS = ['https://accounts.google.com', 'accounts.google.com'];
const SESSION_SECONDS = 7 * 86_400;
const COOKIE = 'blog_admin';

const encoder = new TextEncoder();
const RS256 = { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' };

const fromBase64Url = (text) => Uint8Array.from(atob(text.replace(/-/g, '+').replace(/_/g, '/')), (char) => char.charCodeAt(0));
const toBase64Url = (buffer) => btoa(String.fromCharCode(...new Uint8Array(buffer))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const decodeJson = (part) => JSON.parse(new TextDecoder().decode(fromBase64Url(part)));

/** 驗證通過回傳 true。任何格式錯誤、過期、不是給本站、不是站長的都回 false */
export async function isOwnerToken(token, env) {
  if (!env.GOOGLE_CLIENT_ID || !env.ADMIN_EMAIL || typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 3) return false;

  let header, claims, signature;
  try {
    [header, claims] = [decodeJson(parts[0]), decodeJson(parts[1])];
    signature = fromBase64Url(parts[2]);
  } catch {
    return false;
  }
  if (header?.alg !== 'RS256' || !claims) return false;

  const now = Date.now() / 1000;
  const valid =
    ISSUERS.includes(claims.iss) &&
    claims.aud === env.GOOGLE_CLIENT_ID &&
    typeof claims.exp === 'number' &&
    claims.exp > now &&
    claims.email_verified === true &&
    String(claims.email).toLowerCase() === env.ADMIN_EMAIL.trim().toLowerCase();
  if (!valid) return false;

  // GOOGLE_JWKS_URL 只給本機測試用，正式環境不設定
  const response = await fetch(env.GOOGLE_JWKS_URL || GOOGLE_JWKS);
  if (!response.ok) throw new Error(`google certs ${response.status}`);
  const jwk = (await response.json()).keys.find((key) => key.kid === header.kid);
  if (!jwk) return false;
  const key = await crypto.subtle.importKey('jwk', { kty: jwk.kty, n: jwk.n, e: jwk.e }, RS256, false, ['verify']);
  return crypto.subtle.verify(RS256, key, signature, encoder.encode(`${parts[0]}.${parts[1]}`));
}

// 信箱也放進簽章，換站長時舊的登入就失效
const sessionKey = (env) =>
  crypto.subtle.importKey('raw', encoder.encode(`admin-session|${env.HASH_SECRET}|${env.ADMIN_EMAIL}`), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);

const cookie = (value, maxAge) => `${COOKIE}=${value}; Path=/admin; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Strict`;

export async function createSession(env) {
  const expires = String(Math.floor(Date.now() / 1000) + SESSION_SECONDS);
  const signature = await crypto.subtle.sign('HMAC', await sessionKey(env), encoder.encode(expires));
  return cookie(`${expires}.${toBase64Url(signature)}`, SESSION_SECONDS);
}

export const clearSession = () => cookie('', 0);

export async function hasSession(request, env) {
  if (!env.HASH_SECRET || !env.ADMIN_EMAIL) return false;
  const value = (request.headers.get('cookie') ?? '').split(/;\s*/).find((item) => item.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1);
  const [expires, signature] = value?.split('.') ?? [];
  if (!signature || !/^\d+$/.test(expires) || Number(expires) < Date.now() / 1000) return false;
  try {
    return await crypto.subtle.verify('HMAC', await sessionKey(env), fromBase64Url(signature), encoder.encode(expires));
  } catch {
    return false;
  }
}
