import {
  getSecurityHeaders,
  jsonResponse,
  readBookings,
  verifyBackupToken
} from '../_lib/security.js';

const METHODS = 'GET, OPTIONS';

export async function onRequest(context) {
  const { request, env } = context;

  try {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: getSecurityHeaders(request, METHODS) });
    }

    if (request.method !== 'GET') {
      return jsonResponse(request, { ok: false, error: 'Method not allowed.' }, 405, {}, METHODS);
    }

    const authorized = await verifyBackupToken(request, env);
    if (!authorized) {
      return jsonResponse(request, { ok: false, error: 'Unauthorized.' }, 401, {}, METHODS);
    }

    const { items, storageMode } = await readBookings(env);
    return jsonResponse(
      request,
      {
        ok: true,
        exportedAt: new Date().toISOString(),
        count: items.length,
        storageMode,
        bookings: items
      },
      200,
      {},
      METHODS
    );
  } catch {
    return jsonResponse(request, { ok: false, error: 'Unable to process request.' }, 500, {}, METHODS);
  }
}
