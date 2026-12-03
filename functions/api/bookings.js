const REDIS_KEY = 'ta_demo_bookings_v1';

const CORS_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, x-admin-password'
};

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: CORS_HEADERS
  });
}

function getRedisConfig(env) {
  const url = env.KV_REST_API_URL || env.UPSTASH_REDIS_REST_URL || '';
  const token = env.KV_REST_API_TOKEN || env.UPSTASH_REDIS_REST_TOKEN || '';
  return url && token ? { url: String(url).replace(/\/$/, ''), token: String(token) } : null;
}

function getMemoryStore() {
  if (!Array.isArray(globalThis.__TA_BOOKINGS)) {
    globalThis.__TA_BOOKINGS = [];
  }
  return globalThis.__TA_BOOKINGS;
}

async function readBookings(env) {
  if (env && env.BOOKINGS_KV) {
    try {
      const raw = await env.BOOKINGS_KV.get(REDIS_KEY, 'json');
      return { items: Array.isArray(raw) ? raw : [], storageMode: 'cloudflare-kv' };
    } catch (err) {
      console.error('KV read error:', err);
    }
  }

  const redis = getRedisConfig(env || {});
  if (redis) {
    try {
      const resp = await fetch(`${redis.url}/get/${REDIS_KEY}`, {
        headers: { Authorization: `Bearer ${redis.token}` }
      });
      const json = await resp.json();
      if (json && json.result) {
        const parsed = typeof json.result === 'string' ? JSON.parse(json.result) : json.result;
        return { items: Array.isArray(parsed) ? parsed : [], storageMode: 'redis' };
      }
      return { items: [], storageMode: 'redis' };
    } catch (err) {
      console.error('Redis read error:', err);
    }
  }

  return { items: getMemoryStore(), storageMode: 'memory' };
}

async function writeBookings(env, items) {
  const trimmed = items.slice(0, 500);

  if (env && env.BOOKINGS_KV) {
    try {
      await env.BOOKINGS_KV.put(REDIS_KEY, JSON.stringify(trimmed));
      return 'cloudflare-kv';
    } catch (err) {
      console.error('KV write error:', err);
    }
  }

  const redis = getRedisConfig(env || {});
  if (redis) {
    try {
      await fetch(`${redis.url}/set/${REDIS_KEY}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${redis.token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(JSON.stringify(trimmed))
      });
      return 'redis';
    } catch (err) {
      console.error('Redis write error:', err);
    }
  }

  globalThis.__TA_BOOKINGS = trimmed;
  return 'memory';
}

function isAuthorized(request, env) {
  const expected = (env && env.ADMIN_PASSWORD) || 'Target@2009';
  const provided = request.headers.get('x-admin-password') || '';
  return Boolean(provided && provided === expected);
}

async function parseJsonBody(request) {
  try {
    return await request.json();
  } catch {
    return {};
  }
}

export async function onRequest(context) {
  const { request, env } = context;

  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  if (request.method === 'POST') {
    const body = await parseJsonBody(request);
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    const company = String(body.company || '').trim();
    const phone = String(body.phone || '').trim();
    const service = String(body.service || 'WhatsApp Business API').trim();
    const msg = String(body.msg || '').trim();
    const sourcePage = String(body.sourcePage || 'Website').trim();

    if (!name || !email || !phone || !msg) {
      return jsonResponse({ ok: false, error: 'Missing required booking fields.' }, 400);
    }

    const { items } = await readBookings(env);
    const booking = {
      id: 'BK-' + Date.now().toString(36).toUpperCase(),
      name,
      email,
      company: company || '-',
      phone,
      service,
      msg,
      sourcePage,
      status: 'New',
      createdAt: new Date().toISOString()
    };

    const nextItems = [booking, ...items];
    const storageMode = await writeBookings(env, nextItems);
    return jsonResponse({ ok: true, booking, storageMode }, 201);
  }

  if (!isAuthorized(request, env)) {
    return jsonResponse({ ok: false, error: 'Invalid admin password.' }, 401);
  }

  if (request.method === 'GET') {
    const { items, storageMode } = await readBookings(env);
    return jsonResponse({ ok: true, bookings: items, storageMode }, 200);
  }

  if (request.method === 'PATCH') {
    const body = await parseJsonBody(request);
    const id = String(body.id || '').trim();
    const status = String(body.status || '').trim();
    const { items } = await readBookings(env);
    const idx = items.findIndex(b => b.id === id);
    if (idx === -1) {
      return jsonResponse({ ok: false, error: 'Booking not found.' }, 404);
    }
    if (status) items[idx].status = status;
    items[idx].updatedAt = new Date().toISOString();
    const storageMode = await writeBookings(env, items);
    return jsonResponse({ ok: true, booking: items[idx], storageMode }, 200);
  }

  if (request.method === 'DELETE') {
    const urlObj = new URL(request.url);
    const id = urlObj.searchParams.get('id') || '';
    const { items } = await readBookings(env);
    const filtered = items.filter(b => b.id !== id);
    const storageMode = await writeBookings(env, filtered);
    return jsonResponse({ ok: true, remaining: filtered.length, storageMode }, 200);
  }

  return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
}
