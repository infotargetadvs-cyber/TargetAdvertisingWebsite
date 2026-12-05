import {
  clearRateState,
  clearSessionCookie,
  createSessionCookie,
  getClientIp,
  getRateState,
  getSecurityHeaders,
  incrementRateState,
  isAuthConfigured,
  jsonResponse,
  parseJsonSafely,
  verifyAdminPassword,
  verifySession
} from '../_lib/security.js';

const LOGIN_WINDOW_SEC = 15 * 60; // 15 minutes
const MAX_FAILED_LOGINS = 5;
const METHODS = 'GET, POST, DELETE, OPTIONS';

export async function onRequest(context) {
  const { request, env } = context;

  try {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: getSecurityHeaders(request, METHODS) });
    }

    if (request.method === 'GET') {
      const authenticated = await verifySession(request, env);
      return jsonResponse(request, { ok: true, authenticated }, 200, {}, METHODS);
    }

    if (request.method === 'DELETE') {
      return jsonResponse(
        request,
        { ok: true, authenticated: false },
        200,
        { 'Set-Cookie': clearSessionCookie(request) },
        METHODS
      );
    }

    if (request.method === 'POST') {
      if (!isAuthConfigured(env)) {
        return jsonResponse(
          request,
          { ok: false, error: 'Admin authentication is not configured on the server.' },
          503,
          {},
          METHODS
        );
      }

      const ip = getClientIp(request);
      const rlKey = `login:${ip}`;
      const state = await getRateState(env, rlKey, LOGIN_WINDOW_SEC);
      const now = Math.floor(Date.now() / 1000);

      if (state.count >= MAX_FAILED_LOGINS && state.resetAt > now) {
        const retryAfter = Math.max(1, state.resetAt - now);
        return jsonResponse(
          request,
          { ok: false, error: 'Too many failed login attempts. Please try again later.' },
          429,
          { 'Retry-After': String(retryAfter) },
          METHODS
        );
      }

      const parsed = await parseJsonSafely(request, 4096);
      if (parsed.tooLarge || parsed.invalidJson) {
        return jsonResponse(request, { ok: false, error: 'Invalid login request.' }, 400, {}, METHODS);
      }

      const password = String((parsed.body && parsed.body.password) || '');
      const valid = await verifyAdminPassword(password, env);

      if (!valid) {
        await incrementRateState(env, rlKey, LOGIN_WINDOW_SEC);
        return jsonResponse(request, { ok: false, error: 'Invalid credentials.' }, 401, {}, METHODS);
      }

      await clearRateState(env, rlKey);
      const cookie = await createSessionCookie(request, env);
      if (!cookie) {
        return jsonResponse(request, { ok: false, error: 'Unable to create session.' }, 500, {}, METHODS);
      }

      return jsonResponse(
        request,
        { ok: true, authenticated: true },
        200,
        { 'Set-Cookie': cookie },
        METHODS
      );
    }

    return jsonResponse(request, { ok: false, error: 'Method not allowed.' }, 405, {}, METHODS);
  } catch {
    return jsonResponse(request, { ok: false, error: 'Unable to process request.' }, 500, {}, METHODS);
  }
}
