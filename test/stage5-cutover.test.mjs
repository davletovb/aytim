import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { basename, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { Miniflare, convertV4MiniflareOptions } from 'miniflare';
import { workerOptions, migrate } from './worker-helper.mjs';
import { codes, phrases, units } from '../dist/content.mjs';
import { words, wordGroups } from '../dist/words.mjs';
import { stories } from '../dist/stories.mjs';
import { lessonTopics } from '../dist/lesson-words.mjs';
import { levelPlan, morphology, stepDescriptions } from '../dist/v2-levels.mjs';
import {
  accessibleLevel, applyPlacement, entryRevealed, lessonUnlocked, lessonVocabulary,
  path, placementSettled, placementState, reviewEntryPermitted, storyUnlocked
} from '../dist/journey.mjs';
import { newCourse, reviewQueue, searchText, seededRandom } from '../dist/engine.mjs';
import { nextPlacementQuestion, readingQuestions } from '../dist/practice.mjs';
import { validateState } from '../dist/progress-data.mjs';
import { mergeProgress } from '../dist/progress-merge.mjs';
import {
  accountKeys, clearAccountProgress, deleteAccountProgress, discardGuestProgress,
  guestKeys, loadAccountProgress
} from '../dist/account-data.mjs';
import { CloudSync } from '../dist/cloud-sync.mjs';
import { curriculumVersion, curriculumVersionHeader, v1ToV2Level } from '../dist/curriculum-version.mjs';
import { progressEpoch, progressEpochHeader } from '../dist/learning-reset.mjs';
import { vocabularyEntries } from '../dist/vocabulary.mjs';
import { resolveMiniAppRoute } from '../dist/mini-app-links.mjs';
import { aidWords } from '../dist/reading-aid.mjs';
import { markRussianStress } from '../dist/russian-stress.mjs';
import { applySpeakerForms, feminineForms } from '../dist/speaker-forms.mjs';
import { lessonExchanges } from '../dist/dialogues.mjs';
import { copy } from '../dist/copy.mjs';
import { makeWordBank, reviewedWritingPhrases, tileWords, wordBankMatches } from '../dist/word-bank.mjs';
import { alternativeOrders } from '../dist/word-orders.mjs';
import { botWebhook } from '../src/telegram-bot.mjs';
import { storyQuestions } from '../src/telegram-stories.mjs';
import worker from '../src/worker.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));

function memoryStorage(entries = []) {
  const values = new Map(entries);
  return {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: key => values.delete(key),
    key: index => [...values.keys()][index] ?? null,
    get length() { return values.size; }
  };
}

function unstressedRussianTokens(text, entryId) {
  return [...markRussianStress(text, entryId).matchAll(/[а-яё\u0301]+(?:-[а-яё\u0301]+)*/giu)]
    .map(([word]) => word)
    .filter(word => (word.match(/[аеёиоуыэюя]/giu) ?? []).length > 1 && !word.includes('\u0301'));
}

test('Release Gate 2(a): open v1 tabs get 409 on GET and PUT /api/progress before D1 access and stay isolated in v2 storage', async () => {
  const mf = new Miniflare(convertV4MiniflareOptions(workerOptions));
  try {
    await migrate(mf);
    const db = await mf.getD1Database('DB');
    const now = Date.now();
    const token = 'b'.repeat(64);
    const tokenHash = createHash('sha256').update(token).digest('hex');
    const v2State = validateState({
      base: 'uz', target: 'en', courses: {
        'uz>en': {
          best: { greetings: 100, story: 100 },
          cards: { 'greetings-1': { step: 2, due: now + 86400000 } },
          curriculumVersion: 2,
          legacyUnlockedV1Level: 6,
          journey: { level: 13, evidence: {}, recent: {}, lastActivity: null }
        }
      }
    });
    const storedJson = JSON.stringify(v2State);
    await db.batch([
      db.prepare('CREATE TABLE IF NOT EXISTS learning_reset_events (epoch TEXT PRIMARY KEY, applied INTEGER NOT NULL DEFAULT 0)'),
      db.prepare('INSERT OR REPLACE INTO learning_reset_events (epoch, applied) VALUES (?, 1)').bind(progressEpoch),
      db.prepare('INSERT INTO learners (id, state_json, revision, created_at, updated_at) VALUES (?, ?, ?, ?, ?)')
        .bind('learner-v2', storedJson, 4, now, now),
      db.prepare('INSERT INTO telegram_accounts (telegram_id, learner_id, display_name, created_at, last_login_at) VALUES (?, ?, ?, ?, ?)')
        .bind('800001', 'learner-v2', 'Returning', now, now),
      db.prepare('INSERT INTO learner_sessions (token_hash, learner_id, expires_at, authenticated) VALUES (?, ?, ?, 1)')
        .bind(tokenHash, 'learner-v2', now + 86400000)
    ]);

    const baseHeaders = {
      'X-Aytim-Client': '1',
      Origin: 'https://aytim.test',
      Cookie: '__Host-aytim_session=' + token,
      'X-Aytim-Account': '800001',
      [progressEpochHeader]: progressEpoch
    };

    // Missing header AND stale header '1' are rejected on both GET and PUT before reading/writing D1.
    for (const badHeaders of [baseHeaders, { ...baseHeaders, [curriculumVersionHeader]: '1' }]) {
      const getRes = await mf.dispatchFetch('https://aytim.test/api/progress', { headers: badHeaders });
      assert.equal(getRes.status, 409);
      assert.deepEqual(await getRes.json(), { error: 'Client update required', reloadRequired: true });

      const putRes = await mf.dispatchFetch('https://aytim.test/api/progress', {
        method: 'PUT',
        headers: { ...badHeaders, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profileId: 'learner-v2',
          revision: 4,
          state: { base: 'uz', target: 'en', courses: { 'uz>en': { best: { greetings: 80 }, cards: {} } } }
        })
      });
      assert.equal(putRes.status, 409);
      assert.deepEqual(await putRes.json(), { error: 'Client update required', reloadRequired: true });
    }

    // D1 row was never overwritten or touched.
    const row = await db.prepare('SELECT revision, state_json FROM learners WHERE id = ?').bind('learner-v2').first();
    assert.equal(row.revision, 4);
    assert.equal(row.state_json, storedJson);

    // Direct cold-Worker call with an instrumented DB verifies ZERO D1 calls (not even ensureProgressReset) on 409.
    let dbCalls = 0;
    const mockDb = {
      batch() {
        dbCalls++;
        throw new Error('Unexpected D1 batch on stale curriculum version');
      },
      prepare(sql) {
        dbCalls++;
        throw new Error('Unexpected D1 query on stale curriculum version: ' + sql);
      }
    };
    for (const method of ['GET', 'PUT']) {
      const res = await worker.fetch(new Request('https://aytim.test/api/progress', {
        method, headers: baseHeaders, ...(method === 'PUT' ? { body: '{}' } : {})
      }), { DB: mockDb }, {});
      assert.equal(res.status, 409);
      assert.deepEqual(await res.json(), { error: 'Client update required', reloadRequired: true });
    }
    assert.equal(dbCalls, 0);

    // Local browser storage isolation: Stage 5 seeds v3 from v2 without deleting v2,
    // and subsequent writes from an open v1 tab stay confined to v2 without corrupting v3.
    const user = { telegramId: '800001', name: 'Returning' };
    const v2Key = 'aytim.progress.v2.telegram.800001';
    const v3Key = accountKeys(user).progress;
    assert.equal(v3Key, 'aytim.progress.v3.telegram.800001');
    const v1Initial = JSON.stringify({
      base: 'uz', target: 'en', transliterate: true,
      courses: { 'uz>en': { best: { greetings: 100 }, cards: {}, journey: { level: 6, evidence: {}, recent: {}, lastActivity: null } } }
    });
    const store = memoryStorage([[v2Key, v1Initial]]);
    const firstLoad = loadAccountProgress(store, { user });
    assert.equal(firstLoad.state.courses['uz>en'].journey.level, 13);
    assert.equal(firstLoad.state.courses['uz>en'].curriculumVersion, 2);
    assert.equal(store.getItem(v2Key), v1Initial, 'v2 key is preserved for rollback safety');
    const v3Snapshot = store.getItem(v3Key);
    assert.ok(v3Snapshot);

    // An already-open v1 tab writes a new lesson, higher score, and sessions into v2 (no curriculumVersion 2, sync blocked by 409).
    store.setItem(v2Key, JSON.stringify({
      base: 'uz', target: 'en',
      courses: {
        'uz>en': {
          best: { greetings: 100, 'polite-requests': 100 },
          cards: {},
          activityDays: { '2026-12-14': { seconds: 120, sessions: 2, xp: 20, lessons: ['polite-requests'], recalled: [] } }
        }
      }
    }));
    const secondLoad = loadAccountProgress(store, { user });
    assert.equal(store.getItem(v3Key), v3Snapshot);
    assert.equal(secondLoad.state.courses['uz>en'].journey.level, 13);
    assert.equal(secondLoad.state.courses['uz>en'].best.greetings, 100);
    assert.equal(secondLoad.state.courses['uz>en'].best['polite-requests'], undefined, 'open v1 tab progress stays isolated in v2');
    assert.equal(secondLoad.state.courses['uz>en'].activityDays?.['2026-12-14'], undefined);
  } finally {
    await mf.dispose();
  }
});

test('Release Gate 2(b): validateState migrates v1->v2 idempotently across all 9 mappings and isolates fresh newCourse()', () => {
  // Fresh courses start at curriculumVersion 2 and never acquire legacyUnlockedV1Level.
  const fresh = newCourse();
  assert.equal(fresh.curriculumVersion, 2);
  assert.equal(Object.hasOwn(fresh, 'legacyUnlockedV1Level'), false);
  const validatedFresh = validateState({ base: 'uz', target: 'en', courses: { 'uz>en': fresh } }).courses['uz>en'];
  assert.equal(validatedFresh.curriculumVersion, 2);
  assert.equal(Object.hasOwn(validatedFresh, 'legacyUnlockedV1Level'), false);

  // All 9 v1ToV2Level mappings (1..8, plus 9 when checkpoint-8 >= 10).
  for (let oldLevel = 1; oldLevel <= 9; oldLevel++) {
    const rawCourse = {
      best: {},
      cards: {},
      journey: { level: Math.min(8, oldLevel), evidence: {}, recent: {}, lastActivity: null },
      practiceBest: oldLevel === 9 ? { 'checkpoint-8': 10, translation: 6 } : { ['checkpoint-' + Math.max(1, oldLevel - 1)]: oldLevel > 1 ? 10 : 5 },
      skills: {
        listening: { practice: 3, tests: { [Math.min(8, oldLevel)]: { attempts: 2, best: 4, total: 5, completed: 5 } } }
      }
    };
    const rawCopy = structuredClone(rawCourse);
    const once = validateState({ base: 'uz', target: 'en', courses: { 'uz>en': rawCourse } });
    assert.deepEqual(rawCourse, rawCopy, 'migration must never mutate caller input');
    const migrated = once.courses['uz>en'];
    assert.equal(migrated.curriculumVersion, 2);
    assert.equal(migrated.legacyUnlockedV1Level, oldLevel);
    assert.equal(migrated.journey.level, v1ToV2Level[oldLevel], 'v1 level ' + oldLevel);
    assert.deepEqual(migrated.skills.listening.tests, {});
    assert.ok(migrated.skills.listening.legacyTests[String(Math.min(8, oldLevel))]);
    if (oldLevel === 9) {
      assert.equal(migrated.practiceBest['legacy-checkpoint-8'], 10);
      assert.equal(migrated.practiceBest['checkpoint-8'], undefined);
      assert.equal(migrated.practiceBest.translation, 6);
    }
    // Strictly idempotent on repeated validation.
    assert.deepEqual(validateState(once), once);
  }

  // Contiguous all-completed v2 level advance: L17 has 5 legacy lessons (work, messages, short-update, apologising, formal-requests).
  const completedL17 = validateState({
    base: 'uz', target: 'en', courses: {
      'uz>en': {
        best: { work: 100, messages: 90, 'short-update': 88, apologising: 80, 'formal-requests': 100 },
        cards: {},
        journey: { level: 8, evidence: {}, recent: {}, lastActivity: null }
      }
    }
  }).courses['uz>en'];
  assert.equal(completedL17.legacyUnlockedV1Level, 8);
  assert.equal(completedL17.journey.level, 18, 'contiguous all-completed L17 advances to L18');
});

test('Release Gate 2(c): simulated rollback to Stage 2 preserves offline v3 saves, D1 level 13, and rolls forward cleanly', async () => {
  // Build an isolated Stage 2 rollback module bundle (activeCurriculumVersion = 1, 8 levels, v2 storage keys, no v1->v2 migration).
  const { outputFiles: [bundle] } = await build({
    stdin: {
      resolveDir: root,
      contents: [
        "export { validateState } from './dist/progress-data.mjs';",
        "export { guestKeys, loadAccountProgress } from './dist/account-data.mjs';",
        "export { checkpointKey, usesLegacyAssessments } from './dist/curriculum-version.mjs';",
        "export { path, accessibleLevel, journeyFor, checkpointUnlocked } from './dist/journey.mjs';"
      ].join('\n')
    },
    bundle: true, format: 'esm', platform: 'node', write: false,
    plugins: [{
      name: 'stage2-rollback-sim',
      setup(builder) {
        builder.onLoad({ filter: /\/dist\/(curriculum-version|progress-data|account-data|journey)\.mjs$/ }, ({ path: file }) => {
          const name = basename(file);
          let source = readFileSync(file, 'utf8');
          if (name === 'curriculum-version.mjs') {
            source = source.replace('const activeCurriculumVersion = curriculumVersion;', 'const activeCurriculumVersion = 1;');
          } else if (name === 'progress-data.mjs') {
            source = source.replace('return migrateCourseV1ToV2(result);', 'return result;');
          } else if (name === 'account-data.mjs') {
            source = source.replaceAll('.v3.', '.v2.');
          } else if (name === 'journey.mjs') {
            source = source.replace('export const path = levelPlan.map(', 'export const path = levelPlan.slice(0, 8).map(');
          }
          return { contents: source, loader: 'js', resolveDir: dirname(file) };
        });
      }
    }]
  });
  const stage2 = await import('data:text/javascript;base64,' + Buffer.from(bundle.contents).toString('base64'));

  // 1. Stage 5 state synced to D1 at level 13 + an additional offline Stage 5 edit saved in v3 localStorage.
  const syncedV2 = validateState({
    base: 'uz', target: 'en', transliterate: true, courses: {
      'uz>en': {
        best: { greetings: 100, story: 100 },
        cards: { 'greetings-1': { step: 1, due: 1000 } },
        curriculumVersion: 2,
        legacyUnlockedV1Level: 6,
        practiceBest: { 'legacy-checkpoint-5': 11, 'checkpoint-12': 10 },
        skills: { writing: { practice: 2, tests: { 13: { attempts: 1, best: 4, total: 5, completed: 5 } }, legacyTests: { 5: { attempts: 1, best: 4, total: 5, completed: 5 } } } },
        journey: { level: 13, evidence: {}, recent: {}, lastActivity: null }
      }
    }
  });
  const offlineV3 = structuredClone(syncedV2);
  offlineV3.courses['uz>en'].best['personal-milestones'] = 100;
  const offlineV3Json = JSON.stringify(offlineV3);

  const storage = memoryStorage([
    [guestKeys.progress, offlineV3Json],
    ['aytim.progress.v2.guest', JSON.stringify(syncedV2)]
  ]);

  // 2. Roll back to Stage 2: offline v3 key stays untouched; Stage 2 caps effective access at 8 while keeping journey.level = 13.
  assert.equal(stage2.guestKeys.progress, 'aytim.progress.v2.guest');
  const rolledLoad = stage2.loadAccountProgress(storage, { user: null });
  const rolledCourse = rolledLoad.state.courses['uz>en'];
  assert.equal(stage2.usesLegacyAssessments(rolledCourse), true);
  assert.equal(stage2.accessibleLevel(rolledCourse), 8);
  assert.equal(stage2.journeyFor(rolledCourse).level, 8);
  assert.equal(rolledCourse.journey.level, 13, 'Stage 2 rollback never downgrades saved journey.level');
  assert.equal(rolledCourse.curriculumVersion, 2);
  assert.equal(stage2.checkpointKey(rolledCourse, 6), 'legacy-checkpoint-6');
  // Learner earns a legacy checkpoint + completes a lesson OFFLINE during rollback (local-only in v2, never synced to D1).
  rolledCourse.practiceBest[stage2.checkpointKey(rolledCourse, 6)] = 11;
  rolledCourse.best.memories = 100;
  const savedDuringRollback = stage2.validateState(rolledLoad.state);
  storage.setItem('aytim.progress.v2.guest', JSON.stringify(savedDuringRollback));
  assert.equal(savedDuringRollback.courses['uz>en'].journey.level, 13);
  assert.equal(savedDuringRollback.courses['uz>en'].curriculumVersion, 2);
  assert.equal(storage.getItem(guestKeys.progress), offlineV3Json, 'Stage 2 never touches v3 offline storage');

  // 3. Roll forward back to Stage 5: even WITHOUT D1, loadAccountProgress merges local-only offline rollback work into v3.
  const reloadedLocal = loadAccountProgress(storage, { user: null });
  const localFinal = reloadedLocal.state.courses['uz>en'];
  assert.equal(localFinal.curriculumVersion, 2);
  assert.equal(localFinal.legacyUnlockedV1Level, 6);
  assert.equal(localFinal.journey.level, 13);
  assert.equal(localFinal.best['personal-milestones'], 100, 'offline v3 lesson survived rollback');
  assert.equal(localFinal.best.memories, 100, 'local-only rollback lesson was not stranded in v2');
  assert.equal(localFinal.practiceBest['legacy-checkpoint-6'], 11);
  assert.equal(localFinal.practiceBest['checkpoint-12'], 10);
  assert.deepEqual(localFinal.skills.writing.tests['13'], { attempts: 1, best: 4, total: 5, completed: 5 });

  // Merging with a synced D1 rollback copy also remains idempotent and lossless.
  const merged = mergeProgress(syncedV2, reloadedLocal.state, savedDuringRollback);
  const finalCourse = merged.courses['uz>en'];
  assert.equal(finalCourse.best['personal-milestones'], 100);
  assert.equal(finalCourse.best.memories, 100);
  assert.equal(finalCourse.practiceBest['legacy-checkpoint-6'], 11);
});

test('Cutover first sync carries forward v2 sync baseline so concurrent edits keep 4 sessions and 40 XP', async () => {
  const mf = new Miniflare(convertV4MiniflareOptions(workerOptions));
  try {
    await migrate(mf);
    const db = await mf.getD1Database('DB');
    const now = Date.now();
    const token = 'c'.repeat(64);
    const tokenHash = createHash('sha256').update(token).digest('hex');
    const day = '2026-12-13';
    const user = { telegramId: '800009', name: 'DualDevice' };

    const baselineV1 = {
      base: 'uz', target: 'en', transliterate: true,
      courses: {
        'uz>en': {
          best: { greetings: 100 },
          cards: {},
          activityDays: { [day]: { seconds: 120, sessions: 2, xp: 20, lessons: ['greetings'], recalled: [] } },
          journey: { level: 1, evidence: {}, recent: {}, lastActivity: null }
        }
      }
    };
    const deviceACloud = validateState({
      ...baselineV1,
      courses: {
        'uz>en': {
          ...baselineV1.courses['uz>en'],
          best: { greetings: 100, 'polite-requests': 100 },
          activityDays: { [day]: { seconds: 180, sessions: 3, xp: 30, lessons: ['greetings', 'polite-requests'], recalled: [] } }
        }
      }
    });
    const deviceBOfflineV1 = {
      ...baselineV1,
      courses: {
        'uz>en': {
          ...baselineV1.courses['uz>en'],
          best: { greetings: 100, introductions: 100 },
          activityDays: { [day]: { seconds: 180, sessions: 3, xp: 30, lessons: ['greetings', 'introductions'], recalled: [] } }
        }
      }
    };

    await db.batch([
      db.prepare('CREATE TABLE IF NOT EXISTS learning_reset_events (epoch TEXT PRIMARY KEY, applied INTEGER NOT NULL DEFAULT 0)'),
      db.prepare('INSERT OR REPLACE INTO learning_reset_events (epoch, applied) VALUES (?, 1)').bind(progressEpoch),
      db.prepare('INSERT INTO learners (id, state_json, revision, created_at, updated_at) VALUES (?, ?, ?, ?, ?)')
        .bind('dual-device', JSON.stringify(deviceACloud), 3, now, now),
      db.prepare('INSERT INTO telegram_accounts (telegram_id, learner_id, display_name, created_at, last_login_at) VALUES (?, ?, ?, ?, ?)')
        .bind(user.telegramId, 'dual-device', user.name, now, now),
      db.prepare('INSERT INTO learner_sessions (token_hash, learner_id, expires_at, authenticated) VALUES (?, ?, ?, 1)')
        .bind(tokenHash, 'dual-device', now + 86400000)
    ]);

    const store = memoryStorage([
      ['aytim.progress.v2.telegram.' + user.telegramId, JSON.stringify(deviceBOfflineV1)],
      ['aytim.cloud.v2.telegram.' + user.telegramId, JSON.stringify({
        profileId: 'dual-device', revision: 2, snapshot: JSON.stringify(baselineV1)
      })]
    ]);

    const loaded = loadAccountProgress(store, { user });
    let state = loaded.state;
    const sync = new CloudSync({
      storage: store,
      metadataKey: loaded.keys.metadata,
      accountId: user.telegramId,
      hasLocal: loaded.hasLocal,
      getState: () => state,
      applyState: next => { state = next; store.setItem(loaded.keys.progress, JSON.stringify(next)); },
      fetcher: (path, options = {}) => {
        const headers = new Headers(options.headers);
        headers.set('Origin', 'https://aytim.test');
        headers.set('Cookie', '__Host-aytim_session=' + token);
        return mf.dispatchFetch('https://aytim.test' + path, { ...options, headers });
      }
    });
    await sync.connect();
    await sync.flush();

    assert.equal(state.courses['uz>en'].activityDays[day].sessions, 4, 'both concurrent sessions preserved');
    assert.equal(state.courses['uz>en'].activityDays[day].xp, 40, 'both concurrent XP increments preserved');
    assert.equal(state.courses['uz>en'].best['polite-requests'], 100);
    assert.equal(state.courses['uz>en'].best.introductions, 100);
  } finally {
    await mf.dispose();
  }
});

test('Cutover storage lifecycle prevents v2 resurrection on claim/discard/sign-out/delete and preserves pending guest choice', () => {
  const userA = { telegramId: '800011', name: 'Alice' };
  const guestV1 = JSON.stringify({
    base: 'uz', target: 'en', transliterate: true,
    courses: { 'uz>en': { best: { greetings: 100 }, cards: {} } }
  });
  const accountV1 = JSON.stringify({
    base: 'uz', target: 'en', transliterate: true,
    courses: { 'uz>en': { best: { 'polite-requests': 100 }, cards: {} } }
  });

  // 1. Returning guest seeds v3, claims into account A, signs out -> guest starts empty while v2 rollback key remains intact.
  const claimStore = memoryStorage([
    ['aytim.progress.v2.guest', guestV1],
    ['aytim.cloud.v2.guest', JSON.stringify({ profileId: 'guest-p1', revision: 1 })]
  ]);
  const seededGuest = loadAccountProgress(claimStore, { user: null });
  assert.equal(seededGuest.state.courses['uz>en'].best.greetings, 100);
  const claimed = loadAccountProgress(claimStore, { user: userA, profileId: 'guest-p1', importFromProfileId: 'guest-p1' });
  assert.equal(claimed.migrated, true);
  assert.equal(claimed.state.courses['uz>en'].best.greetings, 100);
  assert.equal(claimStore.getItem('aytim.progress.v2.guest'), guestV1, 'v2 guest kept for rollback');
  clearAccountProgress(claimStore, userA);
  const guestAfterSignOut = loadAccountProgress(claimStore, { user: null });
  assert.equal(guestAfterSignOut.hasLocal, false, 'claimed guest progress must not reappear after sign-out');
  assert.deepEqual(guestAfterSignOut.state.courses, {});

  // 2. Signed-out account does not resurrect stale v2 account copy on next load (even if an open v1 tab writes to v2); deleting account removes v2 as well.
  const accountStore = memoryStorage([
    ['aytim.progress.v2.telegram.' + userA.telegramId, accountV1]
  ]);
  const loadedA = loadAccountProgress(accountStore, { user: userA });
  assert.equal(loadedA.state.courses['uz>en'].best['polite-requests'], 100);
  clearAccountProgress(accountStore, userA);
  assert.equal(accountStore.getItem('aytim.progress.v2.telegram.' + userA.telegramId), accountV1, 'sign-out preserves v2 for rollback');
  assert.equal(loadAccountProgress(accountStore, { user: userA }).hasLocal, false, 'sign-out does not resurrect v2 copy');
  accountStore.setItem('aytim.progress.v2.telegram.' + userA.telegramId, JSON.stringify({
    base: 'uz', target: 'en', transliterate: true,
    courses: { 'uz>en': { best: { 'polite-requests': 100, introductions: 100 }, cards: {} } }
  }));
  assert.equal(loadAccountProgress(accountStore, { user: userA }).hasLocal, false, 'open v1 tab write after sign-out does not resurrect v2 copy');
  deleteAccountProgress(accountStore, userA);
  assert.equal(accountStore.getItem('aytim.progress.v2.telegram.' + userA.telegramId), null, 'account deletion removes v2 copy');
  assert.equal(accountStore.getItem(accountKeys(userA).progress), null);
  assert.equal(loadAccountProgress(accountStore, { user: userA }).hasLocal, false);

  // 3. Pending "keep guest progress?" choice stored in v2 survives upgrade even after session rotation,
  // discarding sticks, and an already-open v1 tab saving another lesson into v2 cannot resurrect discarded guest data.
  const pendingStore = memoryStorage([
    ['aytim.progress.v2.telegram.' + userA.telegramId, accountV1],
    ['aytim.import.v2.telegram.' + userA.telegramId, 'guest-pending'],
    ['aytim.progress.v2.guest', guestV1],
    ['aytim.cloud.v2.guest', JSON.stringify({ profileId: 'guest-pending', revision: 2 })]
  ]);
  const prompted = loadAccountProgress(pendingStore, { user: userA });
  assert.ok(prompted.guestState, 'pending v2 guest choice survives upgrade after session rotation');
  assert.equal(prompted.guestState.courses['uz>en'].best.greetings, 100);
  assert.equal(prompted.state.courses['uz>en'].best['polite-requests'], 100);
  discardGuestProgress(pendingStore, userA);
  assert.equal(loadAccountProgress(pendingStore, { user: userA }).guestState, null, 'discarded guest choice stays dismissed');
  assert.equal(loadAccountProgress(pendingStore, { user: null }).hasLocal, false, 'discarded guest copy does not return');
  assert.equal(pendingStore.getItem('aytim.progress.v2.guest'), guestV1, 'v2 guest still preserved for rollback');
  // Simulate an already-open pre-cutover v1 tab saving another lesson into v2.guest.
  pendingStore.setItem('aytim.progress.v2.guest', JSON.stringify({
    base: 'uz', target: 'en', transliterate: true,
    courses: { 'uz>en': { best: { greetings: 100, introductions: 100 }, cards: {} } }
  }));
  const guestAfterOldTab = loadAccountProgress(pendingStore, { user: null });
  assert.equal(guestAfterOldTab.hasLocal, false, 'open v1 tab cannot resurrect discarded guest progress');
  assert.deepEqual(guestAfterOldTab.state.courses, {});

  // 4. Same pending guest-import choice is STILL offered when the guest view loads BEFORE the account view.
  const guestFirstStore = memoryStorage([
    ['aytim.progress.v2.telegram.' + userA.telegramId, accountV1],
    ['aytim.import.v2.telegram.' + userA.telegramId, 'guest-pending'],
    ['aytim.progress.v2.guest', guestV1],
    ['aytim.cloud.v2.guest', JSON.stringify({ profileId: 'guest-pending', revision: 2 })]
  ]);
  const guestLoadedFirst = loadAccountProgress(guestFirstStore, { user: null });
  assert.equal(guestLoadedFirst.state.courses['uz>en'].best.greetings, 100);
  const promptedAfterGuest = loadAccountProgress(guestFirstStore, { user: userA });
  assert.ok(promptedAfterGuest.guestState, 'pending v2 guest choice survives when guest loads first');
  assert.equal(promptedAfterGuest.guestState.courses['uz>en'].best.greetings, 100);
  assert.equal(promptedAfterGuest.state.courses['uz>en'].best['polite-requests'], 100);
});

test('Roll-forward after Stage 2 rollback preserves exact session and XP counts without double-counting or drops', async () => {
  const mf = new Miniflare(convertV4MiniflareOptions(workerOptions));
  const day = '2026-12-14';
  const makeState = (sessions, lessons = ['greetings'], cv = undefined) => ({
    base: 'uz', target: 'en', transliterate: true,
    courses: {
      'uz>en': {
        best: Object.fromEntries(lessons.map(id => [id, 100])),
        cards: {},
        ...(cv ? { curriculumVersion: cv } : {}),
        activityDays: sessions > 0
          ? { [day]: { seconds: sessions * 60, sessions, xp: sessions * 10, lessons, recalled: [] } }
          : {},
        journey: { level: 1, evidence: {}, recent: {}, lastActivity: null }
      }
    }
  });
  try {
    await migrate(mf);
    const db = await mf.getD1Database('DB');
    const now = Date.now();
    await db.batch([
      db.prepare('CREATE TABLE IF NOT EXISTS learning_reset_events (epoch TEXT PRIMARY KEY, applied INTEGER NOT NULL DEFAULT 0)'),
      db.prepare('INSERT OR REPLACE INTO learning_reset_events (epoch, applied) VALUES (?, 1)').bind(progressEpoch)
    ]);

    async function seedCloudAccount({ id, telegramId, name, token, cloudState, revision }) {
      const tokenHash = createHash('sha256').update(token).digest('hex');
      await db.batch([
        db.prepare('INSERT INTO learners (id, state_json, revision, created_at, updated_at) VALUES (?, ?, ?, ?, ?)')
          .bind(id, JSON.stringify(cloudState), revision, now, now),
        db.prepare('INSERT INTO telegram_accounts (telegram_id, learner_id, display_name, created_at, last_login_at) VALUES (?, ?, ?, ?, ?)')
          .bind(telegramId, id, name, now, now),
        db.prepare('INSERT INTO learner_sessions (token_hash, learner_id, expires_at, authenticated) VALUES (?, ?, ?, 1)')
          .bind(tokenHash, id, now + 86400000)
      ]);
      return (path, options = {}) => {
        const headers = new Headers(options.headers);
        headers.set('Origin', 'https://aytim.test');
        headers.set('Cookie', '__Host-aytim_session=' + token);
        return mf.dispatchFetch('https://aytim.test' + path, { ...options, headers });
      };
    }

    async function syncAfterReload(store, user, fetcher) {
      const loaded = loadAccountProgress(store, { user });
      let state = loaded.state;
      const sync = new CloudSync({
        storage: store,
        metadataKey: loaded.keys.metadata,
        accountId: user.telegramId,
        hasLocal: loaded.hasLocal,
        getState: () => state,
        applyState: next => { state = next; store.setItem(loaded.keys.progress, JSON.stringify(next)); },
        fetcher
      });
      try {
        await sync.connect();
        await sync.flush();
      } finally { sync.stop(); }
      return state;
    }

    // Scenario A: 2 synced sessions, +1 offline in Stage 5, +2 synced during Stage 2 rollback -> 5 sessions, 50 XP.
    {
      const user = { telegramId: '800021', name: 'RollbackA' };
      const initial2 = makeState(2, ['greetings']);
      const rollback4 = makeState(4, ['greetings', 'polite-requests']);
      const fetcher = await seedCloudAccount({
        id: 'rb-a', telegramId: user.telegramId, name: user.name, token: 'd'.repeat(64),
        cloudState: rollback4, revision: 3
      });
      const store = memoryStorage([
        ['aytim.progress.v2.telegram.' + user.telegramId, JSON.stringify(initial2)],
        ['aytim.cloud.v2.telegram.' + user.telegramId, JSON.stringify({ profileId: 'rb-a', revision: 2, snapshot: JSON.stringify(initial2) })]
      ]);
      // Stage 5 seeds v3 from v2, then learner adds +1 offline session in v3.
      const seeded = loadAccountProgress(store, { user });
      const offlineV3 = structuredClone(seeded.state);
      offlineV3.courses['uz>en'].best.introductions = 100;
      offlineV3.courses['uz>en'].activityDays[day] = { seconds: 180, sessions: 3, xp: 30, lessons: ['greetings', 'introductions'], recalled: [] };
      store.setItem(seeded.keys.progress, JSON.stringify(offlineV3));
      // Stage 2 rollback adds +2 sessions and syncs to D1 at revision 3.
      store.setItem('aytim.progress.v2.telegram.' + user.telegramId, JSON.stringify(rollback4));
      store.setItem('aytim.cloud.v2.telegram.' + user.telegramId, JSON.stringify({ profileId: 'rb-a', revision: 3, snapshot: JSON.stringify(rollback4) }));
      // Roll forward to Stage 5 and sync against D1.
      const finalState = await syncAfterReload(store, user, fetcher);
      assert.equal(finalState.courses['uz>en'].activityDays[day].sessions, 5);
      assert.equal(finalState.courses['uz>en'].activityDays[day].xp, 50);
      assert.equal(finalState.courses['uz>en'].best['polite-requests'], 100);
      assert.equal(finalState.courses['uz>en'].best.introductions, 100);
      const row = await db.prepare('SELECT state_json FROM learners WHERE id = ?').bind('rb-a').first();
      assert.equal(JSON.parse(row.state_json).courses['uz>en'].activityDays[day].sessions, 5);
      assert.equal(JSON.parse(row.state_json).courses['uz>en'].activityDays[day].xp, 50);
    }

    // Scenario B: 1 synced + 2 unsynced at update (=3), +1 offline in Stage 5 (=4), +2 synced in Stage 2 rollback (=5) -> 6 sessions, 60 XP.
    {
      const user = { telegramId: '800022', name: 'RollbackB' };
      const synced1 = makeState(1, ['greetings']);
      const unsynced3 = makeState(3, ['greetings']);
      const rollback5 = makeState(5, ['greetings', 'polite-requests']);
      const fetcher = await seedCloudAccount({
        id: 'rb-b', telegramId: user.telegramId, name: user.name, token: 'e'.repeat(64),
        cloudState: rollback5, revision: 2
      });
      const store = memoryStorage([
        ['aytim.progress.v2.telegram.' + user.telegramId, JSON.stringify(unsynced3)],
        ['aytim.cloud.v2.telegram.' + user.telegramId, JSON.stringify({ profileId: 'rb-b', revision: 1, snapshot: JSON.stringify(synced1) })]
      ]);
      const seeded = loadAccountProgress(store, { user });
      const offlineV3 = structuredClone(seeded.state);
      offlineV3.courses['uz>en'].activityDays[day] = { seconds: 240, sessions: 4, xp: 40, lessons: ['greetings'], recalled: [] };
      store.setItem(seeded.keys.progress, JSON.stringify(offlineV3));
      // Stage 2 rollback adds +2 sessions on top of its 3 and syncs to D1 at revision 2.
      store.setItem('aytim.progress.v2.telegram.' + user.telegramId, JSON.stringify(rollback5));
      store.setItem('aytim.cloud.v2.telegram.' + user.telegramId, JSON.stringify({ profileId: 'rb-b', revision: 2, snapshot: JSON.stringify(rollback5) }));
      const finalState = await syncAfterReload(store, user, fetcher);
      assert.equal(finalState.courses['uz>en'].activityDays[day].sessions, 6);
      assert.equal(finalState.courses['uz>en'].activityDays[day].xp, 60);
    }

    // Scenario C: Stage 5 syncs past initial seed (rev 4, 3 sessions) + 1 offline (=4);
    // Stage 2 rollback pulls rev 4 (cv 2) and adds +2 offline (=5) -> 6 sessions, 60 XP.
    {
      const user = { telegramId: '800023', name: 'RollbackC' };
      const initial1 = makeState(1, ['greetings']);
      const syncedV2Rev4 = validateState(makeState(3, ['greetings', 'polite-requests'], 2));
      const offlineV3 = validateState(makeState(4, ['greetings', 'polite-requests', 'introductions'], 2));
      const offlineRollback = validateState(makeState(5, ['greetings', 'polite-requests', 'family'], 2));
      const store = memoryStorage([
        ['aytim.progress.v2.telegram.' + user.telegramId, JSON.stringify(initial1)],
        ['aytim.cloud.v2.telegram.' + user.telegramId, JSON.stringify({ profileId: 'rb-c', revision: 1, snapshot: JSON.stringify(initial1) })]
      ]);
      const seeded = loadAccountProgress(store, { user });
      // Stage 5 synced up to rev 4 (3 sessions), then added +1 offline (4 sessions).
      store.setItem(seeded.keys.progress, JSON.stringify(offlineV3));
      store.setItem(seeded.keys.metadata, JSON.stringify({ profileId: 'rb-c', revision: 4, snapshot: JSON.stringify(syncedV2Rev4) }));
      // Stage 2 rollback downloaded rev 4 from D1 and added +2 sessions offline.
      store.setItem('aytim.progress.v2.telegram.' + user.telegramId, JSON.stringify(offlineRollback));
      store.setItem('aytim.cloud.v2.telegram.' + user.telegramId, JSON.stringify({ profileId: 'rb-c', revision: 4, snapshot: JSON.stringify(syncedV2Rev4) }));
      const reloaded = loadAccountProgress(store, { user });
      assert.equal(reloaded.state.courses['uz>en'].activityDays[day].sessions, 6);
      assert.equal(reloaded.state.courses['uz>en'].activityDays[day].xp, 60);
      assert.equal(reloaded.state.courses['uz>en'].best.introductions, 100);
      assert.equal(reloaded.state.courses['uz>en'].best.family, 100);
    }

    // Scenario D: Stage 2 rollback only syncs already-unsynced work (v2 progress bytes unchanged, v2 revision advances) -> 3 sessions, 30 XP.
    {
      const user = { telegramId: '800024', name: 'RollbackD' };
      const empty0 = makeState(0, []);
      const unsynced2 = makeState(2, ['greetings']);
      const fetcher = await seedCloudAccount({
        id: 'rb-d', telegramId: user.telegramId, name: user.name, token: 'f'.repeat(64),
        cloudState: unsynced2, revision: 2
      });
      const store = memoryStorage([
        ['aytim.progress.v2.telegram.' + user.telegramId, JSON.stringify(unsynced2)],
        ['aytim.cloud.v2.telegram.' + user.telegramId, JSON.stringify({ profileId: 'rb-d', revision: 1, snapshot: JSON.stringify(empty0) })]
      ]);
      const seeded = loadAccountProgress(store, { user });
      const offlineV3 = structuredClone(seeded.state);
      offlineV3.courses['uz>en'].activityDays[day] = { seconds: 180, sessions: 3, xp: 30, lessons: ['greetings'], recalled: [] };
      store.setItem(seeded.keys.progress, JSON.stringify(offlineV3));
      // Stage 2 rollback syncs the existing 2 sessions to rev 2 without changing v2.progress bytes.
      store.setItem('aytim.cloud.v2.telegram.' + user.telegramId, JSON.stringify({ profileId: 'rb-d', revision: 2, snapshot: JSON.stringify(unsynced2) }));
      const finalState = await syncAfterReload(store, user, fetcher);
      assert.equal(finalState.courses['uz>en'].activityDays[day].sessions, 3);
      assert.equal(finalState.courses['uz>en'].activityDays[day].xp, 30);
    }
  } finally {
    await mf.dispose();
  }
});

test('Release Gate 2(d): Telegram graded review starts from raw v1 D1 JSON on upward-moved opinions words and commits cleanly', async () => {
  const mf = new Miniflare(convertV4MiniflareOptions(workerOptions));
  const originalFetch = globalThis.fetch;
  try {
    await migrate(mf);
    const db = await mf.getD1Database('DB');
    const now = Date.now();
    const opinionWords = words.filter(word => word.id.startsWith('word-opinion-words-'));
    assert.ok(opinionWords.length >= 6);
    assert.ok(opinionWords.every(word => word.level === 16 && word.v1Level === 6));

    // Raw unmigrated v1 D1 state (no curriculumVersion): v1 L6 learner who completed opinions.
    const rawV1State = {
      base: 'uz',
      target: 'en',
      transliterate: true,
      courses: {
        'uz>en': {
          best: { story: 100, opinions: 100 },
          cards: Object.fromEntries(opinionWords.map(word => [word.id, { step: -1, due: now - 1000 }])),
          vocabProgress: Object.fromEntries(opinionWords.map(word => [word.id, {
            introducedAt: now - 86400000, attempts: 1, correct: 1, lastAttemptAt: now - 86400000, reviewEvidence: {}
          }])),
          practiceBest: { 'checkpoint-5': 11 },
          journey: { level: 6, evidence: {}, recent: {}, lastActivity: null }
        }
      }
    };
    await db.batch([
      db.prepare('INSERT INTO learners (id, state_json, revision, created_at, updated_at) VALUES (?, ?, ?, ?, ?)')
        .bind('v1-tg', JSON.stringify(rawV1State), 2, now, now),
      db.prepare('INSERT INTO telegram_accounts (telegram_id, learner_id, display_name, created_at, last_login_at) VALUES (?, ?, ?, ?, ?)')
        .bind('900042', 'v1-tg', 'BotLearner', now, now)
    ]);

    const env = { DB: db, TELEGRAM_BOT_TOKEN: 'test', TELEGRAM_WEBHOOK_SECRET: 'test', TELEGRAM_FULL_CHAT: '1' };
    let messageId = 10, screen;
    globalThis.fetch = async (url, options) => {
      if (!String(url).startsWith('https://api.telegram.org/')) return originalFetch(url, options);
      const method = new URL(url).pathname.split('/').pop();
      const payload = JSON.parse(options.body);
      if (method === 'answerCallbackQuery') return Response.json({ ok: true, result: true });
      screen = { ...payload, message_id: payload.message_id ?? ++messageId };
      return Response.json({ ok: true, result: screen });
    };
    let updateId = 1;
    const chat = { id: 900042, type: 'private' }, from = { id: 900042 };
    const post = update => botWebhook(new Request('https://aytim.test/api/telegram/webhook', {
      method: 'POST', headers: { 'X-Telegram-Bot-Api-Secret-Token': 'test' },
      body: JSON.stringify({ update_id: updateId++, ...update })
    }), env);
    const tap = data => post({ callback_query: { id: 'cb-' + updateId, data, from, message: { chat, message_id: screen.message_id } } });
    const buttons = () => (screen.reply_markup?.inline_keyboard ?? []).flat();
    const getRow = () => db.prepare('SELECT * FROM bot_review_sessions WHERE telegram_id = ? ORDER BY created_at DESC LIMIT 1').bind('900042').first();

    assert.equal((await post({ message: { chat, from, text: '/review' } })).status, 200);
    let row = await getRow();
    assert.ok(row, 'graded review session created from raw v1 D1 JSON');
    const round = JSON.parse(row.round_json);
    assert.ok(round.entries.every(id => id.startsWith('word-opinion-words-')), 'round reviews upward-moved L16 opinion words');

    // Play every stage accurately through completion.
    while (row.cursor < round.stages.length) {
      if (row.pending_feedback_json) {
        const next = buttons().find(button => button.callback_data?.endsWith(':n:0'));
        assert.ok(next);
        assert.equal((await tap(next.callback_data)).status, 200);
        row = await getRow();
        continue;
      }
      const stage = round.stages[row.cursor];
      const matched = new Set(JSON.parse(row.matches_json ?? '[]'));
      const action = stage.kind === 'choice' ? 'c' : row.selected_source ? 't' : 's';
      const options = stage.kind === 'choice' ? stage.options : row.selected_source ? stage.targets : stage.sources;
      const targetId = stage.entry ?? row.selected_source ?? stage.sources.find(item => !matched.has(item.id))?.id;
      const index = options.findIndex(option => option.id === targetId);
      const data = buttons().find(button => button.callback_data?.endsWith(':' + action + ':' + index))?.callback_data;
      assert.ok(data, 'missing callback button for stage ' + row.cursor);
      assert.equal((await tap(data)).status, 200);
      row = await getRow();
    }

    assert.ok(row.committed_at, 'saveCompletedReview committed without rejecting upward-moved L16 words');
    const after = await db.prepare('SELECT revision, state_json FROM learners WHERE id = ?').bind('v1-tg').first();
    assert.equal(after.revision, 3);
    const saved = JSON.parse(after.state_json).courses['uz>en'];
    assert.equal(saved.curriculumVersion, 2);
    assert.equal(saved.legacyUnlockedV1Level, 6);
    assert.equal(saved.journey.level, 13);
    assert.equal(saved.cards[round.entries[0]].step, 0, 'reviewed upward-moved L16 card advanced to step 0');

    // Telegram story rotation for this returning v1 L6 learner (now L13) still includes grandfathered higher-level stories.
    const rotatedStories = new Set();
    for (let i = 0; i < 5; i++) {
      assert.equal((await post({ message: { chat, from, text: '/stories' } })).status, 200);
      const storySession = await db.prepare(
        'SELECT story_id FROM bot_story_sessions WHERE telegram_id = ? ORDER BY created_at DESC, message_id DESC LIMIT 1'
      ).bind('900042').first();
      assert.ok(storySession?.story_id);
      rotatedStories.add(storySession.story_id);
    }
    assert.deepEqual([...rotatedStories].sort(), ['clinic-route', 'keys', 'old-photo', 'rain-barrel', 'route-home']);
  } finally {
    globalThis.fetch = originalFetch;
    await mf.dispose();
  }
});

test('Release Gate 2(e): Luğat hides unreached words for new learners while preserving grandfathered lessons, words, and stories', () => {
  // 1. New learner at Level 1: unreached L1 introductions and L2 colors stay hidden, even with bare cards.
  const fresh = newCourse();
  const colorsWord = words.find(word => word.id === 'word-colors-1');
  const introWord = words.find(word => word.id === 'word-people-1');
  assert.equal(colorsWord.level, 2);
  assert.equal(entryRevealed(fresh, colorsWord), false);
  assert.equal(entryRevealed(fresh, introWord), false);
  fresh.cards[colorsWord.id] = { step: 0, due: 0 };
  assert.equal(entryRevealed(fresh, colorsWord), false, 'bare card above level never reveals word');
  assert.equal(reviewEntryPermitted(fresh, colorsWord), false);

  // 2. Returning v1 L6 learner (now L13, legacyUnlockedV1Level: 6):
  const returning = validateState({
    base: 'uz', target: 'en', courses: {
      'uz>en': {
        best: { story: 100, opinions: 100 },
        cards: { 'word-opinion-words-1': { step: 0, due: 0 }, 'word-learning-tools-1': { step: 0, due: 0 } },
        vocabProgress: { 'word-opinion-words-1': { introducedAt: 1, attempts: 1, correct: 1, lastAttemptAt: 1, reviewEvidence: {} } },
        practiceBest: { 'checkpoint-5': 11 },
        journey: { level: 6, evidence: {}, recent: {}, lastActivity: null }
      }
    }
  }).courses['uz>en'];

  // Grandfathered upward-moved lessons (L16 opinions completed -> compare unlocked; L15 community-garden was v1 L6).
  assert.equal(lessonUnlocked(returning, units.find(unit => unit.id === 'opinions')), true);
  assert.equal(lessonUnlocked(returning, units.find(unit => unit.id === 'compare')), true);
  assert.equal(lessonUnlocked(returning, units.find(unit => unit.id === 'learning-strategies')), false, 'unreached v1 L7 lesson stays locked');

  // Grandfathered words appear in entryRevealed, vocabularyEntries, and reviewQueue; unreached L15 v1-L7 words do not.
  const opinionWord = words.find(word => word.id === 'word-opinion-words-1');
  const unreachedWord = words.find(word => word.id === 'word-learning-tools-1');
  assert.equal(entryRevealed(returning, opinionWord), true);
  assert.equal(entryRevealed(returning, unreachedWord), false);
  assert.equal(reviewEntryPermitted(returning, opinionWord), true);
  assert.equal(reviewEntryPermitted(returning, unreachedWord), false);
  const wordCatalog = wordGroups.map(group => ({ ...group, entries: group.words }));
  const visibleIds = new Set(vocabularyEntries(wordCatalog, returning, { base: 'uz', target: 'en' }).map(row => row.entry.id));
  assert.ok(visibleIds.has(opinionWord.id));
  assert.ok(!visibleIds.has(unreachedWord.id));

  // Grandfathered stories (v1 L6 -> v2 L16 route-home & clinic-route) stay unlocked on Web & Mini App links; v1 L7 stories stay locked.
  const grandfatheredStory = stories.find(story => story.id === 'route-home');
  const lockedStory = stories.find(story => story.id === 'leaking-tap');
  assert.equal(grandfatheredStory.level, 16);
  assert.equal(storyUnlocked(returning, grandfatheredStory), true);
  assert.equal(storyUnlocked(returning, lockedStory), false);
  const fullState = { base: 'uz', target: 'en', courses: { 'uz>en': returning } };
  assert.deepEqual(resolveMiniAppRoute({ page: 'story', id: 'route-home' }, fullState), { page: 'story', id: 'route-home' });
  assert.deepEqual(resolveMiniAppRoute({ page: 'story', id: 'leaking-tap' }, fullState), { page: 'stories' });
});

test('Release Gate 2(f): 20-level catalog, reading bands, Russian stress, expanded stories, placement bounds, and writing orders', () => {
  // 1. Structure & registers.
  assert.equal(path.length, 20);
  assert.equal(levelPlan.length, 20);
  assert.equal(stepDescriptions.length, 20);
  assert.equal(morphology.length, 20);
  assert.equal(units.length, 100);
  assert.equal(phrases.length, 600);
  assert.equal(wordGroups.length, 111);
  assert.equal(words.length, 862);
  assert.equal(stories.length, 42);
  for (const unit of units) {
    assert.ok(['polite', 'casual', 'mixed'].includes(unit.register), unit.id + ' register');
    assert.ok(lessonTopics[unit.id]?.length >= 1, unit.id + ' vocabulary');
  }

  // 2. Four expanded upper stories have 7-9 lines, 110-145 English words, preserved IDs 1..4/5, and 3 questions.
  for (const id of ['leaking-tap', 'rain-barrel', 'team', 'meeting-notes']) {
    const story = stories.find(item => item.id === id);
    assert.ok(story.lines.length >= 7 && story.lines.length <= 9, id + ' line count');
    const enWords = story.lines.flatMap(line => line.text.en.trim().split(/\s+/)).length;
    assert.ok(enWords >= 110 && enWords <= 145, id + ' word count ' + enWords);
    assert.equal(story.questions.length, 3, id + ' questions');
    for (let i = 0; i < story.lines.length; i++) {
      assert.equal(story.lines[i].id, 'story-' + id + '-' + (i + 1));
    }
  }

  // 3. Target-language reading bands (Web & Telegram) + aligned Arabic romanization + 0 unstressed Russian tokens.
  const missingStress = new Set();
  const checkRussian = (text, id) => {
    for (const token of unstressedRussianTokens(text, id)) missingStress.add(id + ':' + token.toLowerCase());
  };
  for (const unit of units) {
    for (const entry of [...unit.phrases, ...(unit.distractors ?? []), ...(unit.examples ?? [])]) {
      checkRussian(entry.text.ru, entry.id);
    }
    for (const { reply } of lessonExchanges(unit)) checkRussian(reply.text.ru, reply.id);
  }
  for (const word of words) checkRussian(word.text.ru, word.id);
  applySpeakerForms('f');
  try {
    for (const id of Object.keys(feminineForms)) {
      const entry = phrases.find(item => item.id === id);
      if (entry) checkRussian(entry.text.ru, entry.id);
    }
  } finally {
    applySpeakerForms('m');
  }

  for (const story of stories) {
    assert.ok(Object.hasOwn(storyQuestions, story.id), story.id + ' Telegram mapping');
    for (const line of story.lines) checkRussian(line.text.ru, line.id);
    const webQuestions = readingQuestions(story, 'uz', 'en', seededRandom(7));
    webQuestions.forEach((question, index) => {
      const expectedLang = story.level >= 13 || (story.level >= 8 && index >= 1) ? 'en' : 'uz';
      assert.equal(question.from, expectedLang, story.id + ' Q' + index + ' from');
      assert.equal(question.to, expectedLang, story.id + ' Q' + index + ' to');
      if (expectedLang === 'en') {
        // Every target-displayed prompt and option must carry aligned Arabic romanization and full Russian stress.
        assert.ok(question.promptEntry.romanization?.trim(), story.id + ' Q' + index + ' prompt romanization');
        assert.equal(aidWords(question.promptEntry.romanization).length, aidWords(question.promptEntry.text.ar).length,
          story.id + ' Q' + index + ' prompt romanization alignment');
        checkRussian(question.promptEntry.text.ru, question.promptEntry.id);
        for (const option of question.options) {
          assert.ok(option.romanization?.trim(), option.id + ' romanization');
          assert.equal(aidWords(option.romanization).length, aidWords(option.text.ar).length,
            option.id + ' romanization alignment');
          checkRussian(option.text.ru, option.id);
        }
      }
    });
  }
  assert.deepEqual([...missingStress], [], 'Unstressed multisyllabic Russian tokens');

  // 4. Exhaustive placement tree bounds (<= 14 without slip, <= 15 max with 1-slip tie-breaker) and copy check.
  const placedLevels = new Set();
  const walk = answers => {
    const state = placementState(answers);
    if (state.settled) {
      placedLevels.add(state.placed);
      assert.ok(answers.length <= (state.slipForgiven ? 15 : 14), 'length ' + answers.length);
      return;
    }
    walk([...answers, { level: state.nextLevel, correct: true }]);
    walk([...answers, { level: state.nextLevel, correct: false }]);
  };
  walk([]);
  assert.equal(placedLevels.size, 20);
  for (const code of codes) {
    assert.doesNotMatch(copy[code].checkLead, /16|sixteen|шестнадцать|ستة عشر|on altı|sechzehn/iu, code + ' checkLead');
  }

  // 5. All 36 new lessons have >= 2 reviewed writing prompts per language and valid alternative word orders.
  for (const unit of units.filter(item => !item.v1Level)) {
    for (const target of codes) {
      assert.ok(reviewedWritingPhrases(unit.phrases, target).length >= 2, unit.id + ' ' + target);
      for (const entry of unit.phrases.filter(item => alternativeOrders[item.id]?.[target])) {
        const bank = makeWordBank(entry, target, seededRandom(17));
        assert.ok(bank.alternatives.length >= 1, entry.id + ' ' + target);
        for (const order of bank.alternatives) {
          const remaining = [...bank.expected];
          const ids = order.map(word => remaining.splice(remaining.findIndex(tile => tile.text === word), 1)[0].id);
          assert.equal(wordBankMatches(bank, ids), true, entry.id + ' ' + target);
          assert.equal(wordBankMatches(bank, ids, { allowAlternatives: false }), false, entry.id + ' ' + target);
        }
      }
    }
  }
  const byPhraseId = new Map(phrases.map(item => [item.id, item]));
  const idsFor = (bank, sentence, code) => {
    const remaining = [...bank.expected];
    return tileWords(sentence, code).map(word => remaining.splice(remaining.findIndex(tile => tile.text === word), 1)[0].id);
  };
  for (const [id, code, sentence] of [
    ['returns-and-exchanges-3', 'en', 'Can I get my money back if this device doesn’t work properly?'],
    ['technical-troubleshooting-1', 'ru', 'На экране появляется сообщение об ошибке всякий раз, когда я открываю общий файл.'],
    ['technical-troubleshooting-1', 'uz', 'Har safar umumiy faylni oçganimda, ekranda xatolik xabari çiqadi.'],
    ['banking-and-bills-5', 'de', 'Prüfen Sie bitte die Kontonummer noch einmal, bevor Sie die Überweisung bestätigen.'],
    ['banking-and-bills-5', 'ar', 'من فضلك، تحقّق من رقم الحساب مرّة أخرى قبل تأكيد التحويل.'],
    ['banking-and-bills-5', 'tr', 'Lütfen havaleyi onaylamadan önce hesap numarasını bir kez daha kontrol edin.'],
    ['personal-milestones-3', 'uz', 'Marosim biz zalga yetib borganimizda allaqaçon boşlangan edi.'],
    ['personal-milestones-3', 'tr', 'Tören salona vardığımızda çoktan başlamıştı.'],
    ['trends-and-data-1', 'uz', 'Qatnaşuv ötgan çorakda ön beş foizga oşdi.'],
    ['weighing-pros-and-cons-5', 'uz', 'Işonçlilik uzoq muddatda kiçik tejamkorlikdan ustun turadi.'],
    ['weighing-pros-and-cons-5', 'tr', 'Güvenilirlik uzun vadede baştaki küçük bir tasarruftan ağır basar.'],
    ['cultural-traditions-2', 'ru', 'Семьи готовятся неделями, хотя праздник длится всего два дня.'],
    ['cultural-traditions-2', 'tr', 'Aileler bayram yalnızca iki gün sürse de haftalarca hazırlanır.'],
    ['cultural-traditions-2', 'uz', 'Oilalar, bayram atigi ikki kun davom etsa ham, haftalab tayyorlanadi.'],
    ['cultural-traditions-2', 'ar', 'تستعدّ العائلات لأسابيع رغم أنّ المهرجان يستمرّ يومين فقط.'],
    ['register-switching-4', 'en', 'For an external partner, that wording sounds a bit abrupt.'],
    ['register-switching-4', 'tr', 'Dış bir iş ortağı için bu ifade biraz sert geliyor.'],
    ['register-switching-4', 'uz', 'Taşqi hamkor uçun bu ifoda biroz keskin eşitiladi.'],
    ['technical-troubleshooting-3', 'de', 'Erst nachdem das neueste Software-Update installiert wurde, tritt das Problem auf.'],
    ['banking-and-bills-3', 'en', 'Yesterday, the transfer was processed, so the account total has already been updated.'],
    ['diplomatic-disagreement-1', 'uz', 'Nega bu yondaşuv jozibali ekanini tuşunaman, biroq muddat borasida bitta xavotirim bor.'],
    ['diplomatic-disagreement-1', 'tr', 'Neden bu yaklaşımın cazip olduğunu anlıyorum ancak zamanlama konusunda bir çekincem var.'],
    ['cultural-traditions-3', 'ar', 'كلّما تعرّفت على التقاليد المحلّية أكثر، صار من الأسهل أن تشعر بالترحيب.'],
    ['assessing-risk-3', 'tr', 'Şimdi bu kestirme zaman kazandırabilir ama sonradan maliyetli hatalara yol açabilir.'],
    ['assessing-risk-3', 'uz', 'Hozir bu qisqa yöl vaqt tejasa ham, keyinroq qimmatga tuşadigan xatolarga olib kelişi mumkin.'],
    ['trends-and-data-3', 'uz', 'Iş kunlarida jadval barqaror ösişni, dam oliş kunlarida esa turğunlikni körsatadi.'],
    ['weighing-pros-and-cons-6', 'uz', 'Agar ikkala variant ham bir xil narxda bölsa, nimasi siz uçun muhimroq bölardi?']
  ]) {
    const bank = makeWordBank(byPhraseId.get(id), code, seededRandom(17));
    const ids = idsFor(bank, sentence, code);
    assert.equal(wordBankMatches(bank, ids), true, id + ' ' + code + ' natural order');
    assert.equal(wordBankMatches(bank, ids, { allowAlternatives: false }), false, id + ' ' + code + ' exact dictation');
  }
  for (const [id, code, sentence] of [
    ['technical-troubleshooting-3', 'de', 'Nachdem das neueste Software-Update installiert wurde, tritt das Problem erst auf.'],
    ['assessing-risk-6', 'ar', 'إذا تأخّر المورّد، أيّ إجراء احترازيّ سيحدّ من الضرر؟'],
    ['returns-and-exchanges-4', 'tr', 'Kendi kutusunda ürünü on dört gün içinde iade edebilirsiniz.'],
    ['personal-milestones-1', 'de', 'Ich arbeitete in einer Buchhandlung nebenbei, während ich an der Universität studierte.'],
    ['personal-milestones-2', 'de', 'Ich zog für meine erste Stelle nach meinem Abschluss in eine neue Stadt.'],
    ['personal-milestones-4', 'ru', 'Переезд за границу в моей жизни стал важным поворотным моментом.'],
    ['weighing-pros-and-cons-5', 'ru', 'Надёжность перевешивает небольшую экономию вначале в долгосрочной перспективе.']
  ]) {
    const bank = makeWordBank(byPhraseId.get(id), code, seededRandom(17));
    assert.equal(wordBankMatches(bank, idsFor(bank, sentence, code)), false, id + ' ' + code + ' unnatural order rejected');
  }

  // 6. Uzbek zipper uses zamok / zamogi and returns-and-exchanges-5 uses natural shop-counter Russian.
  assert.equal(words.find(item => item.text.en === 'zipper')?.text.uz, 'zamok');
  assert.match(byPhraseId.get('returns-and-exchanges-5').text.uz, /^Zamogi\b/);
  assert.equal(byPhraseId.get('returns-and-exchanges-5').text.ru, 'Я хочу вернуть товар, потому что молния сломана.');
  assert.match(stories.find(item => item.id === 'receipt-and-exchange').questions[1].prompt.text.uz, /\bzamogi\b/);
});
