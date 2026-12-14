import { defaultPair } from './engine.mjs';
import { validateState } from './progress-data.mjs';
import { mergeProgress } from './progress-merge.mjs';

export const guestKeys = { progress: 'aytim.progress.v3.guest', metadata: 'aytim.cloud.v3.guest' };
const legacyGuestKeys = { progress: 'aytim.progress.v2.guest', metadata: 'aytim.cloud.v2.guest' };
const lastAccountKey = 'aytim.account.last';

// The last verified account lets a failed sign-in check keep using that account's cache. Its sync still
// has to prove the session to the Worker, so a stale record cannot reach anyone else's progress.
export function rememberAccount(storage, user) {
  try {
    if (user) storage.setItem(lastAccountKey, JSON.stringify({ telegramId: user.telegramId, name: user.name, username: user.username ?? null }));
    else storage.removeItem(lastAccountKey);
  } catch { /* Without storage, a failed sign-in check falls back to guest mode. */ }
}

export function rememberedAccount(storage, telegramId) {
  try {
    const user = JSON.parse(storage.getItem(lastAccountKey) ?? 'null');
    if (typeof user?.telegramId !== 'string' || !/^[1-9]\d{0,15}$/.test(user.telegramId) || typeof user.name !== 'string') return null;
    return telegramId === undefined || telegramId === user.telegramId ? user : null;
  } catch { return null; }
}

export function accountKeys(user) {
  if (!user) return guestKeys;
  const id = user.telegramId;
  return { progress: 'aytim.progress.v3.telegram.' + id, metadata: 'aytim.cloud.v3.telegram.' + id, importFrom: 'aytim.import.v3.telegram.' + id };
}

function legacyAccountKeys(user) {
  if (!user) return legacyGuestKeys;
  const id = user.telegramId;
  return { progress: 'aytim.progress.v2.telegram.' + id, metadata: 'aytim.cloud.v2.telegram.' + id, importFrom: 'aytim.import.v2.telegram.' + id };
}

function seedKey(user) {
  return user ? 'aytim.v2seed.v3.telegram.' + user.telegramId : 'aytim.v2seed.v3.guest';
}

function fingerprint(text) {
  let a = 0x811c9dc5;
  let b = 0x01000193;
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    a = Math.imul(a ^ code, 0x01000193) >>> 0;
    b = Math.imul(b ^ (code + i), 0x85ebca6b) >>> 0;
  }
  return text.length + ':' + a.toString(16) + ':' + b.toString(16);
}

function migrateMetadata(rawMeta) {
  if (!rawMeta || typeof rawMeta !== 'object' || Array.isArray(rawMeta)) return null;
  const next = {};
  if (typeof rawMeta.profileId === 'string') next.profileId = rawMeta.profileId;
  if (Number.isSafeInteger(rawMeta.revision)) next.revision = rawMeta.revision;
  if (typeof rawMeta.snapshot === 'string') {
    try { next.snapshot = JSON.stringify(validateState(JSON.parse(rawMeta.snapshot))); }
    catch { /* Drop a damaged snapshot while keeping profileId/revision if valid. */ }
  }
  return Object.keys(next).length ? next : null;
}

function markLegacySeeded(storage, user) {
  const legacyRaw = storage.getItem(legacyAccountKeys(user).progress);
  if (legacyRaw !== null) storage.setItem(seedKey(user), fingerprint(legacyRaw));
}

// Clear a signed-out account's v3 cache while preserving any untouched v2 cache
// for rollback and recording that v2 snapshot as consumed so sign-in never resurrects it.
export function clearAccountProgress(storage, user) {
  markLegacySeeded(storage, user);
  for (const key of Object.values(accountKeys(user))) storage.removeItem(key);
}

// Account deletion removes every local copy (v3, legacy v2, and seed marker) for that account.
export function deleteAccountProgress(storage, user) {
  for (const key of Object.values(accountKeys(user))) storage.removeItem(key);
  for (const key of Object.values(legacyAccountKeys(user))) storage.removeItem(key);
  storage.removeItem(seedKey(user));
}

// Discarding or consuming a guest candidate removes v3 guest keys and records the
// legacy v2 guest fingerprint as consumed without deleting the v2 rollback cache.
export function discardGuestProgress(storage, user = null) {
  markLegacySeeded(storage, null);
  storage.removeItem(guestKeys.progress);
  storage.removeItem(guestKeys.metadata);
  if (user) storage.removeItem(accountKeys(user).importFrom);
}

export function hasProgress(state) {
  return Object.values(state.courses).some(course => Object.keys(course.cards).length ||
    Object.values(course.best).some(Boolean) || Object.values(course.practiceBest ?? {}).some(Boolean) ||
    Object.values(course.storyBest ?? {}).some(Boolean) || Object.values(course.activityDays ?? {}).some(day => day.sessions) ||
    Object.keys(course.journey?.evidence ?? {}).length || course.placement ||
    course.journey?.level > 1 || course.legacyUnlockedV1Level > 1);
}

const read = (storage, key) => JSON.parse(storage.getItem(key) ?? 'null');

export function loadAccountProgress(storage, account, pair = defaultPair) {
  const keys = accountKeys(account.user);
  const legacyKeys = legacyAccountKeys(account.user);
  const markerKey = seedKey(account.user);
  let state;
  let raw;
  let migrated = false;
  let guestState = null;
  let storageAvailable = true;
  try { raw = storage.getItem(keys.progress); } catch { storageAvailable = false; }
  try { if (raw) state = validateState(JSON.parse(raw)); } catch { /* A damaged save starts fresh; the cloud copy can still restore it. */ }
  // Seed v3 from v2 once per unique v2 snapshot (keeping v2 untouched for rollback),
  // carry forward the v2 sync baseline and pending import marker, and merge if v2
  // was updated offline during a rollback while a v3 cache already existed.
  if (storageAvailable) {
    try {
      const legacyRaw = storage.getItem(legacyKeys.progress);
      const legacyPrint = legacyRaw !== null ? fingerprint(legacyRaw) : null;
      const recordedSeed = storage.getItem(markerKey);
      if (legacyRaw !== null && legacyPrint !== recordedSeed) {
        try {
          const legacyState = validateState(JSON.parse(legacyRaw));
          if (!state) {
            state = legacyState;
            storage.setItem(keys.progress, JSON.stringify(state));
            if (storage.getItem(keys.metadata) === null) {
              const legacyMeta = migrateMetadata(read(storage, legacyKeys.metadata));
              if (legacyMeta) storage.setItem(keys.metadata, JSON.stringify(legacyMeta));
            }
          } else {
            // v2 changed after v3 was created (e.g., offline work during Stage 2 rollback).
            const v3Meta = read(storage, keys.metadata);
            const v2Meta = read(storage, legacyKeys.metadata);
            let sharedBase = null;
            if (v3Meta?.profileId && v3Meta.profileId === v2Meta?.profileId &&
                Number.isSafeInteger(v3Meta.revision) && v3Meta.revision === v2Meta.revision &&
                typeof v3Meta.snapshot === 'string') {
              try { sharedBase = JSON.parse(v3Meta.snapshot); } catch { sharedBase = null; }
            }
            const merged = mergeProgress(sharedBase, state, legacyState);
            if (!sharedBase) {
              merged.base = state.base;
              merged.target = state.target;
              merged.transliterate = state.transliterate;
              if (state.speaker !== undefined) merged.speaker = state.speaker;
              else delete merged.speaker;
              if (state.theme !== undefined) merged.theme = state.theme;
              else delete merged.theme;
            }
            const nextJson = JSON.stringify(merged);
            state = merged;
            if (nextJson !== JSON.stringify(validateState(JSON.parse(raw)))) {
              storage.setItem(keys.progress, nextJson);
            }
          }
        } catch { /* A damaged v2 cache starts fresh; the cloud copy can still restore it. */ }
        storage.setItem(markerKey, legacyPrint);
      }
      if (account.user && raw === null && recordedSeed === null && storage.getItem(keys.importFrom) === null) {
        const legacyImport = storage.getItem(legacyKeys.importFrom);
        const legacyGuestRaw = storage.getItem(legacyGuestKeys.progress);
        const legacyGuestConsumed = legacyGuestRaw !== null && storage.getItem(seedKey(null)) === fingerprint(legacyGuestRaw);
        if (legacyImport && !legacyGuestConsumed) storage.setItem(keys.importFrom, legacyImport);
      }
    } catch { /* Damaged or unavailable legacy storage must not block loading. */ }
  }
  if (account.user && storageAvailable) {
    try {
      // The Worker names the guest profile whose session started this sign-in. Remembering it per account
      // keeps an unanswered guest-progress choice across later session rotations.
      const legacyGuestRaw = storage.getItem(legacyGuestKeys.progress);
      const legacyGuestConsumed = legacyGuestRaw !== null && storage.getItem(seedKey(null)) === fingerprint(legacyGuestRaw);
      const importFrom = account.importFromProfileId ?? storage.getItem(keys.importFrom);
      const v3Metadata = read(storage, guestKeys.metadata);
      const v3Guest = read(storage, guestKeys.progress);
      const useLegacyGuest = !v3Guest && Boolean(importFrom) && !legacyGuestConsumed;
      const metadata = useLegacyGuest ? migrateMetadata(read(storage, legacyGuestKeys.metadata)) : v3Metadata;
      const guest = useLegacyGuest ? read(storage, legacyGuestKeys.progress) : v3Guest;
      const candidate = importFrom && metadata?.profileId === importFrom && guest ? validateState(guest) : null;
      if (candidate && hasProgress(candidate)) {
        if (state && JSON.stringify(state) !== JSON.stringify(candidate)) {
          guestState = candidate;
          storage.setItem(keys.importFrom, importFrom);
        } else {
          state = candidate;
          storage.setItem(keys.progress, JSON.stringify(state));
          if (metadata && account.profileId === importFrom) storage.setItem(keys.metadata, JSON.stringify(metadata));
          // Claiming removes v3 guest keys and records the legacy v2 guest fingerprint
          // as consumed so signing out never resurrects claimed progress, while keeping v2 for rollback.
          discardGuestProgress(storage, account.user);
          migrated = true;
        }
      }
    } catch { /* Damaged or unavailable browser storage must not prevent sign-in. */ }
  }
  return { keys, state: state ?? { ...pair, courses: {}, transliterate: true }, hasLocal: Boolean(state), migrated, guestState,
    storageAvailable };
}
