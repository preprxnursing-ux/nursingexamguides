// Shared Web-Crypto HMAC-SHA256 Admin session helper (compatible with Node 24 & Cloudflare Workers)

const DEFAULT_PASSCODE = 'NEG-ADMIN-2026';
const DEFAULT_SECRET = 'neg-admin-session-key-2026';

async function getHmacKey(secret) {
  const enc = new TextEncoder();
  return crypto.subtle.importKey(
    'raw',
    enc.encode(secret || DEFAULT_SECRET),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
}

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

export function getExpectedPasscode(envObj) {
  return (envObj?.ADMIN_PASSCODE || DEFAULT_PASSCODE).toString();
}

export function getSigningSecret(envObj) {
  return (envObj?.ADMIN_SESSION_SECRET || DEFAULT_SECRET).toString();
}

export async function signAdminToken(envObj, ttlMs = 12 * 60 * 60 * 1000) {
  const payload = JSON.stringify({
    role: 'admin',
    iat: Date.now(),
    exp: Date.now() + ttlMs
  });
  const payloadB64 = btoa(payload).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const key = await getHmacKey(getSigningSecret(envObj));
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payloadB64));
  return `${payloadB64}.${toHex(sig)}`;
}

export async function verifyAdminToken(token, envObj) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return false;
  const [payloadB64, sigHex] = token.split('.');
  const sigBytes = fromHex(sigHex);
  if (!payloadB64 || !sigBytes) return false;

  try {
    const key = await getHmacKey(getSigningSecret(envObj));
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

export function extractBearerOrQueryToken(authHeader, queryToken) {
  if (authHeader && authHeader.toLowerCase().startsWith('bearer ')) {
    return authHeader.slice(7).trim();
  }
  if (queryToken && typeof queryToken === 'string') {
    return queryToken.trim();
  }
  return '';
}
