// Shared Web-Crypto HMAC-SHA256 Admin session helper (compatible with Node 24 & Cloudflare Workers)
// Reads ADMIN_PASSWORD (primary) or ADMIN_PASSCODE from server/Worker environment secrets.
// Never imported by client browser code.

export const ADMIN_COOKIE_NAME = 'neg_admin_session';

function toHex(buf) {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function fromHex(hex) {
  if (!hex || hex.length % 2 !== 0) return null;
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < hex.length; i += 2) {
    const val = parseInt(hex.slice(i, i + 2), 16);
    if (Number.isNaN(val)) return null;
    bytes[i / 2] = val;
  }
  return bytes;
}

export function getExpectedPassword(envObj) {
  const raw = envObj?.ADMIN_PASSWORD || envObj?.ADMIN_PASSCODE || '';
  return raw.toString().trim();
}

export function getSigningSecret(envObj) {
  const explicit = (envObj?.ADMIN_SESSION_SECRET || '').toString().trim();
  if (explicit) return explicit;
  const pw = getExpectedPassword(envObj);
  return pw ? `neg-session-hmac::${pw}` : '';
}

export async function verifyAdminPassword(inputPassword, envObj) {
  const expected = getExpectedPassword(envObj);
  const candidate = (inputPassword || '').toString();
  if (!expected || !candidate) return false;

  const enc = new TextEncoder();
  const [hashA, hashB] = await Promise.all([
    crypto.subtle.digest('SHA-256', enc.encode(candidate)),
    crypto.subtle.digest('SHA-256', enc.encode(expected))
  ]);
  const a = new Uint8Array(hashA);
  const b = new Uint8Array(hashB);
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

async function getHmacKey(secret) {
  const enc = new TextEncoder();
  return crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
}

export async function signAdminToken(envObj, ttlMs = 12 * 60 * 60 * 1000) {
  const secret = getSigningSecret(envObj);
  if (!secret) {
    throw new Error('ADMIN_PASSWORD is not configured on the server.');
  }
  const payload = JSON.stringify({
    role: 'admin',
    iat: Date.now(),
    exp: Date.now() + ttlMs
  });
  const payloadB64 = btoa(payload).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const key = await getHmacKey(secret);
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payloadB64));
  return `${payloadB64}.${toHex(sig)}`;
}

export async function verifyAdminToken(token, envObj) {
  const secret = getSigningSecret(envObj);
  if (!secret || !token || typeof token !== 'string' || !token.includes('.')) return false;
  const [payloadB64, sigHex] = token.split('.');
  const sigBytes = fromHex(sigHex);
  if (!payloadB64 || !sigBytes) return false;

  try {
    const key = await getHmacKey(secret);
    const ok = await crypto.subtle.verify(
      'HMAC',
      key,
      sigBytes,
      new TextEncoder().encode(payloadB64)
    );
    if (!ok) return false;

    const padded = payloadB64.replace(/-/g, '+').replace(/_/g, '/');
    const json = atob(padded);
    const parsed = JSON.parse(json);
    return parsed?.role === 'admin' && Number(parsed?.exp) > Date.now();
  } catch {
    return false;
  }
}

export function parseCookies(cookieHeader) {
  const out = {};
  if (!cookieHeader || typeof cookieHeader !== 'string') return out;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    try {
      out[key] = decodeURIComponent(val);
    } catch {
      out[key] = val;
    }
  }
  return out;
}

export function extractAdminToken({ cookieHeader, authHeader, queryToken } = {}) {
  const cookies = parseCookies(cookieHeader);
  if (cookies[ADMIN_COOKIE_NAME]) {
    return cookies[ADMIN_COOKIE_NAME];
  }
  if (authHeader && authHeader.toLowerCase().startsWith('bearer ')) {
    return authHeader.slice(7).trim();
  }
  if (queryToken && typeof queryToken === 'string') {
    return queryToken.trim();
  }
  return '';
}

export function extractBearerOrQueryToken(authHeader, queryToken) {
  return extractAdminToken({ authHeader, queryToken });
}

export function buildAdminCookieHeader(token, { secure = false, maxAgeSeconds = 43200 } = {}) {
  const attrs = [
    `${ADMIN_COOKIE_NAME}=${encodeURIComponent(token || '')}`,
    'HttpOnly',
    'SameSite=Lax',
    'Path=/',
    `Max-Age=${maxAgeSeconds}`
  ];
  if (secure) attrs.push('Secure');
  return attrs.join('; ');
}
