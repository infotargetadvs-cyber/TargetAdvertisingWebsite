import {
  cleanText,
  getClientIp,
  getRateState,
  getSecurityHeaders,
  incrementRateState,
  isValidStatus,
  jsonResponse,
  parseJsonSafely,
  readBookings,
  validateBookingPayload,
  verifySession,
  writeBookings
} from '../_lib/security.js';

const BOOKING_WINDOW_SEC = 15 * 60; // 15 minutes
const MAX_BOOKINGS_PER_IP = 10;
const METHODS = 'GET, POST, PATCH, DELETE, OPTIONS';

export async function onRequest(context) {
  const { request, env } = context;

  try {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: getSecurityHeaders(request, METHODS) });
    }

    if (request.method === 'POST') {
      const ip = getClientIp(request);
      const rlKey = `booking:${ip}`;
      const state = await getRateState(env, rlKey, BOOKING_WINDOW_SEC);
      const now = Math.floor(Date.now() / 1000);

      if (state.count >= MAX_BOOKINGS_PER_IP && state.resetAt > now) {
        const retryAfter = Math.max(1, state.resetAt - now);
        return jsonResponse(
          request,
          { ok: false, error: 'Too many requests. Please try again later.' },
          429,
          { 'Retry-After': String(retryAfter) },
          METHODS
        );
      }

      const parsed = await parseJsonSafely(request, 16384);
      if (parsed.tooLarge) {
        return jsonResponse(request, { ok: false, error: 'Request payload too large.' }, 413, {}, METHODS);
      }
      if (parsed.invalidJson) {
        return jsonResponse(request, { ok: false, error: 'Invalid request format.' }, 400, {}, METHODS);
      }

      const validation = validateBookingPayload(parsed.body);
      if (validation.error) {
        return jsonResponse(request, { ok: false, error: validation.error }, 400, {}, METHODS);
      }

      await incrementRateState(env, rlKey, BOOKING_WINDOW_SEC);
      const { items } = await readBookings(env);
      const booking = {
        id: 'BK-' + Date.now().toString(36).toUpperCase(),
        ...validation.data,
        status: 'New',
        createdAt: new Date().toISOString()
      };

      const storageMode = await writeBookings(env, [booking, ...items]);
      return jsonResponse(
        request,
        {
          ok: true,
          booking: {
            id: booking.id,
            service: booking.service,
            status: booking.status,
            createdAt: booking.createdAt
          },
          storageMode
        },
        201,
        {},
        METHODS
      );
    }

    // Admin-only routes below
    const authenticated = await verifySession(request, env);
    if (!authenticated) {
      return jsonResponse(request, { ok: false, error: 'Unauthorized.' }, 401, {}, METHODS);
    }

    if (request.method === 'GET') {
      const { items, storageMode } = await readBookings(env);
      return jsonResponse(request, { ok: true, bookings: items, storageMode }, 200, {}, METHODS);
    }

    if (request.method === 'PATCH') {
      const parsed = await parseJsonSafely(request, 4096);
      if (parsed.tooLarge || parsed.invalidJson) {
        return jsonResponse(request, { ok: false, error: 'Invalid request payload.' }, 400, {}, METHODS);
      }

      const id = cleanText(parsed.body && parsed.body.id, 40);
      const status = cleanText(parsed.body && parsed.body.status, 40);
      if (!id || !isValidStatus(status)) {
        return jsonResponse(request, { ok: false, error: 'Invalid booking ID or status.' }, 400, {}, METHODS);
      }

      const { items } = await readBookings(env);
      const idx = items.findIndex(b => b.id === id);
      if (idx === -1) {
        return jsonResponse(request, { ok: false, error: 'Booking not found.' }, 404, {}, METHODS);
      }

      items[idx].status = status;
      items[idx].updatedAt = new Date().toISOString();
      const storageMode = await writeBookings(env, items);
      return jsonResponse(request, { ok: true, booking: items[idx], storageMode }, 200, {}, METHODS);
    }

    if (request.method === 'DELETE') {
      const urlObj = new URL(request.url);
      const id = cleanText(urlObj.searchParams.get('id'), 40);
      if (!id) {
        return jsonResponse(request, { ok: false, error: 'Invalid booking ID.' }, 400, {}, METHODS);
      }

      const { items } = await readBookings(env);
      const filtered = items.filter(b => b.id !== id);
      const storageMode = await writeBookings(env, filtered);
      return jsonResponse(request, { ok: true, remaining: filtered.length, storageMode }, 200, {}, METHODS);
    }

    return jsonResponse(request, { ok: false, error: 'Method not allowed.' }, 405, {}, METHODS);
  } catch {
    return jsonResponse(request, { ok: false, error: 'Unable to process request.' }, 500, {}, METHODS);
  }
}
