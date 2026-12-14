import { keepStoredSettings, maxSaveBytes, validateState } from '../dist/progress-data.mjs';
import { auth } from './auth.mjs';
import { activateTelegramBot } from './telegram-bootstrap.mjs';
import { body, cookie, hash, json, requireSameOrigin } from './http.mjs';
import { guest, guestSessionDays, progress, publicUser, session } from './sessions.mjs';
import { recognize } from './recognition.mjs';
import { ensureProgressReset } from './progress-reset.mjs';
import { progressEpoch, progressEpochHeader } from '../dist/learning-reset.mjs';
import { curriculumVersion, curriculumVersionHeader } from '../dist/curriculum-version.mjs';

// Audio and the Telegram bot need the whole learning catalog. They load it on first use, so an
// isolate that only syncs progress or checks a sign-in never builds it.
const speech = () => import('./speech.mjs');
const bot = () => import('./telegram-bot.mjs');

async function api(request, env, ctx) {
  const url = new URL(request.url);
  if (url.pathname === '/api/audio') return (await speech()).audio(request, env, ctx);
  if (url.pathname === '/api/telegram/webhook') return (await bot()).botWebhook(request, env, ctx);
  if (url.pathname === '/api/speech') return recognize(request, env);
  if (url.pathname.startsWith('/api/auth/')) return auth(request, env);
  requireSameOrigin(request);
  if (['/api/recovery-code', '/api/restore'].includes(url.pathname)) {
    return json({ error: 'Recovery codes have been replaced by Telegram sign-in' }, 410);
  }
  if (url.pathname !== '/api/progress') return json({ error: 'Not found' }, 404);
  if (!['GET', 'PUT'].includes(request.method)) return json({ error: 'Method not allowed' }, 405, { Allow: 'GET, PUT' });
  if (!env.DB) return json({ error: 'Cloud saving is not configured' }, 503);
  if (request.headers.get(curriculumVersionHeader) !== String(curriculumVersion)) {
    return json({ error: 'Client update required', reloadRequired: true }, 409);
  }
  const learner = await session(request, env.DB);
  // Every client names the account it syncs (none for guests). A stale or fallen-back guest tab
  // therefore cannot read or overwrite a signed-in account through the shared session cookie.
  const expectedAccount = request.headers.get('X-Aytim-Account') || null;
  if (learner ? (learner.telegram_id ?? null) !== expectedAccount : expectedAccount) {
    return json({ error: 'Sign in again to sync progress', reason: 'account' }, 401);
  }
  if (request.method === 'GET') {
    if (learner) {
      // A device that names the copy it already holds (profile, revision and a SHA-256 of that JSON)
      // is told it is unchanged instead of being sent the whole save again. Only a byte-identical
      // stored copy counts, so anything the server changed on its side is still sent.
      const known = url.searchParams;
      if (learner.state_json && known.get('profile') === learner.id && known.get('revision') === String(learner.revision) &&
          known.get('sha256') === await hash(learner.state_json)) {
        return json({ profileId: learner.id, revision: learner.revision, updatedAt: learner.updated_at, user: publicUser(learner), unchanged: true });
      }
      return json(progress(learner));
    }
    const { learner: fresh, secret } = await guest(env.DB);
    return json(progress(fresh), 200, { 'Set-Cookie': cookie(request, secret, { seconds: guestSessionDays * 24 * 60 * 60 }) });
  }
  if (!learner) return json({ error: 'Session required. Sign in to save online.' }, 401);
  if (request.headers.get(progressEpochHeader) !== progressEpoch) {
    return json({ error: 'Refresh Aytim to start the updated curriculum', reason: 'learning-reset', reloadRequired: true }, 409);
  }
  const input = await body(request, maxSaveBytes);
  if (!Number.isSafeInteger(input?.revision) || input.revision < 0 || input.profileId !== learner.id) {
    return json({ error: 'Invalid profile or revision' }, 400);
  }
  let state;
  try { state = validateState(input.state); }
  catch { return json({ error: 'Invalid learning progress' }, 400); }
  // The compare-and-swap below only succeeds against this stored copy, so its settings are current.
  let stored = null;
  try { stored = learner.state_json ? JSON.parse(learner.state_json) : null; } catch { /* Replaced below. */ }
  state = keepStoredSettings(state, stored);
  const updatedAt = Date.now();
  const result = await env.DB.prepare(`UPDATE learners SET state_json = ?, revision = revision + 1, updated_at = ?
    WHERE id = ? AND revision = ? AND EXISTS (
      SELECT 1 FROM learner_sessions s WHERE s.token_hash = ? AND s.learner_id = learners.id AND s.expires_at > ?
      AND s.authenticated = CASE WHEN EXISTS (SELECT 1 FROM telegram_accounts a WHERE a.learner_id = learners.id) THEN 1 ELSE 0 END
    ) RETURNING revision`).bind(JSON.stringify(state), updatedAt, learner.id, input.revision, learner.session_hash, updatedAt).first();
  if (!result) {
    if (!await session(request, env.DB)) return json({ error: 'Sign in again to sync progress' }, 401);
    const current = await env.DB.prepare('SELECT * FROM learners WHERE id = ?').bind(learner.id).first();
    return json({ error: 'Progress changed on another device', ...progress(current) }, 409);
  }
  return json({ profileId: learner.id, revision: result.revision, updatedAt });
}

export default {
  async scheduled(_event, env) {
    if (!env.DB || !env.TELEGRAM_BOT_TOKEN) return;
    await ensureProgressReset(env.DB);
    await (await bot()).sendScheduledReminders(env);
  },
  async fetch(request, env, ctx) {
    const pathname = new URL(request.url).pathname;
    if (pathname !== '/api' && !pathname.startsWith('/api/')) return env.ASSETS.fetch(request);
    try {
      // The regular Aytim app session check initiates one idempotent, server-side
      // Telegram webhook setup; the response is not blocked by Telegram network I/O.
      if (pathname === '/api/auth/session') activateTelegramBot(env, ctx);
      // Audio, speech checks, and stale-curriculum progress requests never read or write learning progress.
      const staleProgress = pathname === '/api/progress' &&
        request.headers.get(curriculumVersionHeader) !== String(curriculumVersion);
      if (env.DB && !['/api/audio', '/api/speech'].includes(pathname) && !staleProgress) await ensureProgressReset(env.DB);
      return await api(request, env, ctx);
    }
    catch (error) {
      return json({ error: error.status ? error.message : 'Cloud saving is temporarily unavailable' }, error.status ?? 503);
    }
  }
};
