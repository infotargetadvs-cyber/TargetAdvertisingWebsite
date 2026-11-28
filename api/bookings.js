const fs = require('fs');
const os = require('os');
const path = require('path');

const TMP_FILE = path.join(os.tmpdir(), 'ta-bookings.json');
const REDIS_KEY = 'ta_demo_bookings_v1';

function getRedisConfig() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '';
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
  return url && token ? { url: url.replace(/\/$/, ''), token } : null;
}

async function readBookings() {
  const redis = getRedisConfig();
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
  try {
    if (fs.existsSync(TMP_FILE)) {
      const data = JSON.parse(fs.readFileSync(TMP_FILE, 'utf8'));
      return { items: Array.isArray(data) ? data : [], storageMode: 'tmp' };
    }
  } catch (err) {
    console.error('Tmp read error:', err);
  }
  return { items: [], storageMode: 'tmp' };
}

async function writeBookings(items) {
  const redis = getRedisConfig();
  if (redis) {
    try {
      await fetch(`${redis.url}/set/${REDIS_KEY}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${redis.token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(JSON.stringify(items))
      });
      return 'redis';
    } catch (err) {
      console.error('Redis write error:', err);
    }
  }
  try {
    fs.writeFileSync(TMP_FILE, JSON.stringify(items, null, 2), 'utf8');
  } catch (err) {
    console.error('Tmp write error:', err);
  }
  return 'tmp';
}

function isAuthorized(req) {
  const expected = process.env.ADMIN_PASSWORD || 'Target@2009';
  const provided = req.headers['x-admin-password'] || '';
  return Boolean(provided && provided === expected);
}

async function parseJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body || '{}');
  return new Promise((resolve) => {
    let raw = '';
    req.on('data', chunk => { raw += chunk; });
    req.on('end', () => {
      try { resolve(JSON.parse(raw || '{}')); }
      catch { resolve({}); }
    });
  });
}

module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-admin-password');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    return res.end();
  }

  if (req.method === 'POST') {
    const body = await parseJsonBody(req);
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    const company = String(body.company || '').trim();
    const phone = String(body.phone || '').trim();
    const service = String(body.service || 'WhatsApp Business API').trim();
    const msg = String(body.msg || '').trim();
    const sourcePage = String(body.sourcePage || 'Website').trim();

    if (!name || !email || !phone || !msg) {
      res.statusCode = 400;
      return res.end(JSON.stringify({ ok: false, error: 'Missing required booking fields.' }));
    }

    const { items } = await readBookings();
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

    items.unshift(booking);
    const storageMode = await writeBookings(items.slice(0, 500));
    res.statusCode = 201;
    return res.end(JSON.stringify({ ok: true, booking, storageMode }));
  }

  if (!isAuthorized(req)) {
    res.statusCode = 401;
    return res.end(JSON.stringify({ ok: false, error: 'Invalid admin password.' }));
  }

  if (req.method === 'GET') {
    const { items, storageMode } = await readBookings();
    res.statusCode = 200;
    return res.end(JSON.stringify({ ok: true, bookings: items, storageMode }));
  }

  if (req.method === 'PATCH') {
    const body = await parseJsonBody(req);
    const id = String(body.id || '').trim();
    const status = String(body.status || '').trim();
    const { items } = await readBookings();
    const idx = items.findIndex(b => b.id === id);
    if (idx === -1) {
      res.statusCode = 404;
      return res.end(JSON.stringify({ ok: false, error: 'Booking not found.' }));
    }
    if (status) items[idx].status = status;
    items[idx].updatedAt = new Date().toISOString();
    const storageMode = await writeBookings(items);
    res.statusCode = 200;
    return res.end(JSON.stringify({ ok: true, booking: items[idx], storageMode }));
  }

  if (req.method === 'DELETE') {
    const urlObj = new URL(req.url, 'http://localhost');
    const id = urlObj.searchParams.get('id') || '';
    const { items } = await readBookings();
    const filtered = items.filter(b => b.id !== id);
    const storageMode = await writeBookings(filtered);
    res.statusCode = 200;
    return res.end(JSON.stringify({ ok: true, remaining: filtered.length, storageMode }));
  }

  res.statusCode = 405;
  return res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
};
