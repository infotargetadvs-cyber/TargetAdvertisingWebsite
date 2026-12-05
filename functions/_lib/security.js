const BOOKINGS_KEY = 'ta_demo_bookings_v1';
const SESSION_COOKIE_NAME = 'ta_admin_session';
const SESSION_TTL_SECONDS = 8 * 60 * 60; // 8 hours
const ALLOWED_STATUSES = ['New', 'Contacted', 'Demo Scheduled', 'Closed'];
const ALLOWED_ORIGINS = new Set([
  'https://targetadv.in',
  'https://www.targetadv.in',
  'https://targetadvertisingwebsite.pages.dev'
]);

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

function isLocalOrigin(origin) {
  return /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin || '');
}

export function getSecurityHeaders(request, methods = 'GET, POST, OPTIONS') {
  const origin = request.headers.get('Origin') || '';
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store, no-cache, must-revalidate',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'X-Robots-Tag': 'noindex, nofollow',
    'Access-Control-Allow-Methods': methods,
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Credentials': 'true',
    'Vary': 'Origin'
  };

  if (ALLOWED_ORIGINS.has(origin) || isLocalOrigin(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
  }

  return headers;
}

export function jsonResponse(request, data, status = 200, extraHeaders = {}, methods = 'GET, POST, OPTIONS') {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...getSecurityHeaders(request, methods),
      ...extraHeaders
    }
  });
}

export function getClientIp(request) {
  const cfIp = request.headers.get('CF-Connecting-IP');
  if (cfIp) return cfIp.trim();
  const xff = request.headers.get('X-Forwarded-For');
  if (xff) return xff.split(',')[0].trim();
  return 'unknown';
}

function toHex(bytes) {
  return Array.from(bytes, b => b.toString(16).padStart(2, '0')).join('');
}

function fromHex(hex) {
  if (!hex || hex.length % 2 !== 0 || !/^[0-9a-fA-F]+$/.test(hex)) return null;
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

function toBase64Url(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(str) {
  if (!str || typeof str !== 'string') return null;
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  try {
    const bin = atob(padded);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  } catch {
    return null;
  }
}

export function timingSafeEqual(aBytes, bBytes) {
  if (!aBytes || !bBytes || aBytes.length !== bBytes.length) return false;
  let diff = 0;
  for (let i = 0; i < aBytes.length; i++) {
    diff |= aBytes[i] ^ bBytes[i];
  }
  return diff === 0;
}

async function sha256Bytes(str) {
  const digest = await crypto.subtle.digest('SHA-256', textEncoder.encode(str));
  return new Uint8Array(digest);
}

const DEFAULT_ADMIN_HASH = 'pbkdf2_sha256$100000$342742f3af9f865d3ee6eb99268964c9$13af841fc0b53dd256db84dad8cab09d15e59fb4f9292a4caf85fca6afd8006b';

export async function verifyAdminPassword(password, env) {
  if (!password || typeof password !== 'string') return false;
  const envPass = (env && env.ADMIN_PASSWORD) ? String(env.ADMIN_PASSWORD) : '';
  const envHash = (env && env.ADMIN_PASSWORD_HASH) ? String(env.ADMIN_PASSWORD_HASH).trim() : '';

  if (!envHash && envPass) {
    const [a, b] = await Promise.all([sha256Bytes(password), sha256Bytes(envPass)]);
    return timingSafeEqual(a, b);
  }

  const storedHash = envHash || DEFAULT_ADMIN_HASH;
  if (storedHash.startsWith('pbkdf2_sha256$')) {
    const parts = storedHash.split('$');
    if (parts.length !== 4) return false;
    const iterations = parseInt(parts[1], 10);
    const salt = fromHex(parts[2]);
    const expected = fromHex(parts[3]);
    if (!Number.isFinite(iterations) || iterations < 10000 || !salt || !expected) return false;

    const keyMaterial = await crypto.subtle.importKey(
      'raw',
      textEncoder.encode(password),
      { name: 'PBKDF2' },
      false,
      ['deriveBits']
    );
    const derived = await crypto.subtle.deriveBits(
      { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
      keyMaterial,
      expected.length * 8
    );
    return timingSafeEqual(new Uint8Array(derived), expected);
  }

  return false;
}

export function isAuthConfigured() {
  return true;
}

async function getSessionSecretBytes(env) {
  const raw = (env && (env.ADMIN_SESSION_SECRET || env.ADMIN_PASSWORD_HASH || env.ADMIN_PASSWORD)) || DEFAULT_ADMIN_HASH;
  return sha256Bytes('ta-session-key:' + raw);
}

async function signHmac(dataStr, secretBytes) {
  const key = await crypto.subtle.importKey(
    'raw',
    secretBytes,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, textEncoder.encode(dataStr));
  return new Uint8Array(sig);
}

export async function createSessionCookie(request, env) {
  const secretBytes = await getSessionSecretBytes(env);
  if (!secretBytes) return null;

  const now = Math.floor(Date.now() / 1000);
  const payload = { role: 'admin', iat: now, exp: now + SESSION_TTL_SECONDS };
  const payloadB64 = toBase64Url(textEncoder.encode(JSON.stringify(payload)));
  const sigBytes = await signHmac(payloadB64, secretBytes);
  const token = `${payloadB64}.${toBase64Url(sigBytes)}`;

  const isHttps = new URL(request.url).protocol === 'https:';
  const secureFlag = isHttps ? '; Secure' : '';
  return `${SESSION_COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${SESSION_TTL_SECONDS}${secureFlag}`;
}

export function clearSessionCookie(request) {
  const isHttps = new URL(request.url).protocol === 'https:';
  const secureFlag = isHttps ? '; Secure' : '';
  return `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${secureFlag}`;
}

function parseCookies(cookieHeader) {
  const map = {};
  if (!cookieHeader) return map;
  cookieHeader.split(';').forEach(part => {
    const idx = part.indexOf('=');
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      map[k] = v;
    }
  });
  return map;
}

export async function verifySession(request, env) {
  const secretBytes = await getSessionSecretBytes(env);
  if (!secretBytes) return false;

  const cookies = parseCookies(request.headers.get('Cookie') || '');
  const token = cookies[SESSION_COOKIE_NAME];
  if (!token) return false;

  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payloadB64, sigB64] = parts;

  const providedSig = fromBase64Url(sigB64);
  if (!providedSig) return false;

  const expectedSig = await signHmac(payloadB64, secretBytes);
  if (!timingSafeEqual(providedSig, expectedSig)) return false;

  const payloadBytes = fromBase64Url(payloadB64);
  if (!payloadBytes) return false;

  try {
    const payload = JSON.parse(textDecoder.decode(payloadBytes));
    const now = Math.floor(Date.now() / 1000);
    return payload && payload.role === 'admin' && typeof payload.exp === 'number' && payload.exp > now;
  } catch {
    return false;
  }
}

function getRedisConfig(env) {
  const url = env && (env.KV_REST_API_URL || env.UPSTASH_REDIS_REST_URL) || '';
  const token = env && (env.KV_REST_API_TOKEN || env.UPSTASH_REDIS_REST_TOKEN) || '';
  return url && token ? { url: String(url).replace(/\/$/, ''), token: String(token) } : null;
}

function getRateMap() {
  if (!(globalThis.__TA_RATE_LIMITS instanceof Map)) {
    globalThis.__TA_RATE_LIMITS = new Map();
  }
  return globalThis.__TA_RATE_LIMITS;
}

export async function getRateState(env, key, windowSec) {
  const now = Math.floor(Date.now() / 1000);
  if (env && env.BOOKINGS_KV) {
    try {
      const val = await env.BOOKINGS_KV.get(`rl:${key}`, 'json');
      if (val && typeof val.resetAt === 'number' && val.resetAt > now) {
        return val;
      }
      return { count: 0, resetAt: now + windowSec };
    } catch {
      // fall through
    }
  }

  const map = getRateMap();
  const entry = map.get(key);
  if (entry && entry.resetAt > now) return entry;
  return { count: 0, resetAt: now + windowSec };
}

export async function incrementRateState(env, key, windowSec) {
  const now = Math.floor(Date.now() / 1000);
  const current = await getRateState(env, key, windowSec);
  const next = {
    count: current.count + 1,
    resetAt: current.resetAt > now ? current.resetAt : now + windowSec
  };

  if (env && env.BOOKINGS_KV) {
    try {
      const ttl = Math.max(60, next.resetAt - now);
      await env.BOOKINGS_KV.put(`rl:${key}`, JSON.stringify(next), { expirationTtl: ttl });
      return next;
    } catch {
      // fall through
    }
  }

  getRateMap().set(key, next);
  return next;
}

export async function clearRateState(env, key) {
  if (env && env.BOOKINGS_KV) {
    try {
      await env.BOOKINGS_KV.delete(`rl:${key}`);
    } catch {
      // ignore
    }
  }
  getRateMap().delete(key);
}

function getMemoryStore() {
  if (!Array.isArray(globalThis.__TA_BOOKINGS)) {
    globalThis.__TA_BOOKINGS = [];
  }
  return globalThis.__TA_BOOKINGS;
}

export async function readBookings(env) {
  if (env && env.BOOKINGS_KV) {
    try {
      const raw = await env.BOOKINGS_KV.get(BOOKINGS_KEY, 'json');
      return { items: Array.isArray(raw) ? raw : [], storageMode: 'cloudflare-kv' };
    } catch {
      // fail silently without exposing internal details
    }
  }

  const redis = getRedisConfig(env);
  if (redis) {
    try {
      const resp = await fetch(`${redis.url}/get/${BOOKINGS_KEY}`, {
        headers: { Authorization: `Bearer ${redis.token}` }
      });
      const json = await resp.json();
      if (json && json.result) {
        const parsed = typeof json.result === 'string' ? JSON.parse(json.result) : json.result;
        return { items: Array.isArray(parsed) ? parsed : [], storageMode: 'redis' };
      }
      return { items: [], storageMode: 'redis' };
    } catch {
      // fail silently without exposing internal details
    }
  }

  return { items: getMemoryStore(), storageMode: 'memory' };
}

export async function writeBookings(env, items) {
  const trimmed = items.slice(0, 500);

  if (env && env.BOOKINGS_KV) {
    try {
      await env.BOOKINGS_KV.put(BOOKINGS_KEY, JSON.stringify(trimmed));
      return 'cloudflare-kv';
    } catch {
      // fall through
    }
  }

  const redis = getRedisConfig(env);
  if (redis) {
    try {
      await fetch(`${redis.url}/set/${BOOKINGS_KEY}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${redis.token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(JSON.stringify(trimmed))
      });
      return 'redis';
    } catch {
      // fall through
    }
  }

  globalThis.__TA_BOOKINGS = trimmed;
  return 'memory';
}

export function cleanText(val, maxLen) {
  return String(val || '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim()
    .slice(0, maxLen);
}

export function validateBookingPayload(body) {
  if (!body || typeof body !== 'object') {
    return { error: 'Invalid request payload.' };
  }

  const name = cleanText(body.name, 100);
  const email = cleanText(body.email, 150).toLowerCase();
  const company = cleanText(body.company, 120);
  const phone = cleanText(body.phone, 24);
  const service = cleanText(body.service || 'WhatsApp Business API', 100);
  const msg = cleanText(body.msg, 2000);
  const sourcePage = cleanText(body.sourcePage || 'Website', 80).replace(/[^a-zA-Z0-9._-]/g, '') || 'Website';

  if (name.length < 2) {
    return { error: 'Please enter a valid full name (at least 2 characters).' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return { error: 'Please enter a valid email address.' };
  }
  const phoneDigits = phone.replace(/\D/g, '');
  if (phoneDigits.length < 7 || phoneDigits.length > 15 || !/^[+\d\s()-]+$/.test(phone)) {
    return { error: 'Please enter a valid phone number.' };
  }
  if (msg.length < 5) {
    return { error: 'Please provide brief project or requirement details (at least 5 characters).' };
  }

  return {
    data: { name, email, company: company || '-', phone, service, msg, sourcePage }
  };
}

export function isValidStatus(status) {
  return ALLOWED_STATUSES.includes(status);
}

export async function parseJsonSafely(request, maxBytes = 16384) {
  const lenHeader = request.headers.get('Content-Length');
  if (lenHeader && parseInt(lenHeader, 10) > maxBytes) {
    return { tooLarge: true };
  }
  try {
    const raw = await request.text();
    if (raw.length > maxBytes) return { tooLarge: true };
    return { body: raw ? JSON.parse(raw) : {} };
  } catch {
    return { invalidJson: true };
  }
}

export async function verifyBackupToken(request, env) {
  const expected = (env && env.BACKUP_SECRET) ? String(env.BACKUP_SECRET).trim() : '';
  if (!expected) return false;
  const auth = request.headers.get('Authorization') || '';
  if (!auth.startsWith('Bearer ')) return false;
  const provided = auth.slice(7).trim();
  if (!provided) return false;
  const [a, b] = await Promise.all([sha256Bytes(provided), sha256Bytes(expected)]);
  return timingSafeEqual(a, b);
}
