// Shared by the browser importer and the Worker. Never trust an uploaded save.
import { themes } from './theme.mjs';
import { curriculumVersion, legacyLevelCount, maxCurriculumVersion, maxSavedLevel, v1ToV2Level } from './curriculum-version.mjs';
import { levelPlan } from './v2-levels.mjs';

const codes = ['uz', 'en', 'ru', 'ar', 'tr', 'de'];
const forbidden = new Set(['__proto__', 'prototype', 'constructor']);
export const maxSaveBytes = 1024 * 1024;
const legacyCheckpointPassMark = 10;
const lessonPassScore = 80;

function object(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Invalid save');
  return value;
}

function number(value, min = 0, max = 1e15) {
  if (!Number.isSafeInteger(value) || value < min || value > max) throw new Error('Invalid number');
  return value;
}

function text(value) {
  if (typeof value !== 'string' || value.length > 160 || forbidden.has(value)) throw new Error('Invalid key');
  return value;
}

function dictionary(value, check, limit = 5000) {
  const entries = Object.entries(object(value));
  if (entries.length > limit) throw new Error('Save is too large');
  return Object.fromEntries(entries.map(([key, entry]) => [text(key), check(entry, key)]));
}

function strings(value) {
  if (!Array.isArray(value) || value.length > 100) throw new Error('Invalid list');
  return value.map(text);
}

function skillTests(value, maxLevel) {
  return dictionary(value, (test, level) => {
    if (String(number(Number(level), 1, maxLevel)) !== level) throw new Error('Invalid skill level');
    object(test);
    const attempts = number(test.attempts ?? 0, 0, 100000);
    const best = number(test.best ?? 0, 0, 5);
    const total = number(test.total ?? 0, 0, 5);
    const completed = number(test.completed ?? 0, 0, 5);
    if (best > total || total > completed) throw new Error('Invalid skill results');
    return { attempts, best, total, completed };
  }, maxLevel);
}

function migrateCourseV1ToV2(result) {
  if ((result.curriculumVersion ?? 1) >= curriculumVersion) return result;
  const savedV1Level = Math.min(legacyLevelCount, Math.max(1, result.journey?.level ?? 1));
  let oldAccessibleLevel = Math.max(savedV1Level, result.legacyUnlockedV1Level ?? 1);
  while (oldAccessibleLevel <= legacyLevelCount &&
      (result.practiceBest?.['checkpoint-' + oldAccessibleLevel] ?? 0) >= legacyCheckpointPassMark) {
    oldAccessibleLevel++;
  }
  if (result.practiceBest) {
    const moved = {};
    for (const [key, score] of Object.entries(result.practiceBest)) {
      const match = /^checkpoint-([1-8])$/.exec(key);
      if (match) {
        const legacyKey = 'legacy-checkpoint-' + match[1];
        moved[legacyKey] = Math.max(moved[legacyKey] ?? 0, score);
      } else {
        moved[key] = Math.max(moved[key] ?? 0, score);
      }
    }
    result.practiceBest = moved;
  }
  if (result.skills) {
    const movedSkills = {};
    for (const [skill, entry] of Object.entries(result.skills)) {
      const legacyTests = { ...(entry.legacyTests ?? {}) };
      for (const [level, test] of Object.entries(entry.tests ?? {})) {
        const n = Number(level);
        if (n >= 1 && n <= legacyLevelCount) {
          const prev = legacyTests[level];
          legacyTests[level] = prev ? {
            attempts: Math.max(prev.attempts, test.attempts),
            best: Math.max(prev.best, test.best),
            total: Math.max(prev.total, test.total),
            completed: Math.max(prev.completed, test.completed)
          } : { ...test };
        }
      }
      movedSkills[skill] = {
        practice: entry.practice,
        tests: {},
        ...(Object.keys(legacyTests).length ? { legacyTests } : {})
      };
    }
    result.skills = movedSkills;
  }
  let nextLevel = v1ToV2Level[oldAccessibleLevel] ?? 1;
  while (nextLevel < levelPlan.length &&
      levelPlan[nextLevel - 1].lessons.every(id => (result.best[id] ?? 0) >= lessonPassScore)) {
    nextLevel++;
  }
  result.legacyUnlockedV1Level = oldAccessibleLevel;
  result.journey = result.journey
    ? { ...result.journey, level: Math.max(result.journey.level, nextLevel) }
    : { level: nextLevel, evidence: {}, recent: {}, lastActivity: null };
  result.curriculumVersion = curriculumVersion;
  return result;
}

function course(value) {
  object(value);
  const result = {
    best: dictionary(value.best ?? {}, score => number(score, 0, 10000)),
    cards: dictionary(value.cards ?? {}, card => {
      object(card);
      return { step: number(card.step, -1, 4), due: number(card.due) };
    })
  };
  if (value.curriculumVersion !== undefined) result.curriculumVersion = number(value.curriculumVersion, 1, maxCurriculumVersion);
  if (value.legacyUnlockedV1Level !== undefined) result.legacyUnlockedV1Level = number(value.legacyUnlockedV1Level, 1, legacyLevelCount + 1);
  // Vocabulary exposure and objective direction/format evidence remain separate.
  // Legacy self-reported counts are accepted only for save compatibility.
  if (value.vocabProgress !== undefined) result.vocabProgress = dictionary(value.vocabProgress, progress => {
    object(progress);
    const attempts = number(progress.attempts ?? 0, 0, 100000);
    const correct = number(progress.correct ?? 0, 0, attempts);
    const recallAttempts = number(progress.recallAttempts ?? 0, 0, 100000);
    const recallCorrect = number(progress.recallCorrect ?? 0, 0, recallAttempts);
    const reviewEvidence = dictionary(progress.reviewEvidence ?? {}, (item, mode) => {
      if (!['forwardChoice', 'reverseChoice', 'forwardMatch', 'reverseMatch', 'listenMatch'].includes(mode)) throw new Error('Invalid review mode');
      object(item);
      const attempts = number(item.attempts ?? 0, 0, 100000);
      const correct = number(item.correct ?? 0, 0, attempts);
      if (item.lastCorrect !== undefined && typeof item.lastCorrect !== 'boolean') throw new Error('Invalid review result');
      return { attempts, correct, lastCorrect: item.lastCorrect ?? false };
    }, 5);
    return {
      introducedAt: number(progress.introducedAt),
      attempts, correct, lastAttemptAt: number(progress.lastAttemptAt ?? 0),
      ...(progress.recallAttempts === undefined && progress.recallCorrect === undefined ? {} : { recallAttempts, recallCorrect }),
      reviewEvidence
    };
  });
  if (value.reviewAssessmentVersion !== undefined) result.reviewAssessmentVersion = number(value.reviewAssessmentVersion, 2, 2);
  for (const key of ['practiceBest', 'storyBest', 'readingDepthBest']) {
    if (value[key] !== undefined) result[key] = dictionary(value[key], score => number(score, 0, 10000));
  }
  if (value.placement !== undefined) result.placement = number(value.placement, 0, 100);
  if (value.placementDone !== undefined) {
    if (typeof value.placementDone !== 'boolean') throw new Error('Invalid placement status');
    result.placementDone = value.placementDone;
  }
  if (value.skills !== undefined) result.skills = dictionary(value.skills, (entry, skill) => {
    if (!['listening', 'writing', 'speaking'].includes(skill)) throw new Error('Invalid skill');
    object(entry);
    return {
      practice: number(entry.practice ?? 0, 0, 100000),
      tests: skillTests(entry.tests ?? {}, maxSavedLevel),
      ...(entry.legacyTests === undefined ? {} : { legacyTests: skillTests(entry.legacyTests, legacyLevelCount) })
    };
  }, 3);
  if (value.activityDays !== undefined) result.activityDays = dictionary(value.activityDays, (entry, date) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error('Invalid activity date');
    object(entry);
    return {
      seconds: number(entry.seconds), sessions: number(entry.sessions),
      // Older saves have no xp and fall back to a flat rate per activity.
      ...(entry.xp === undefined ? {} : { xp: number(entry.xp) }),
      lessons: strings(entry.lessons), recalled: strings(entry.recalled)
    };
  }, 30000);
  if (value.journey !== undefined) {
    const journey = object(value.journey);
    result.journey = {
      level: number(journey.level, 1, maxSavedLevel),
      evidence: dictionary(journey.evidence, strength => number(strength, 1, 2)),
      recent: dictionary(journey.recent, answers => {
        if (!Array.isArray(answers) || answers.length > 6 || answers.some(answer => typeof answer !== 'boolean')) {
          throw new Error('Invalid practice history');
        }
        return answers;
      }, 30),
      lastActivity: journey.lastActivity === null ? null : text(journey.lastActivity)
    };
  }
  return migrateCourseV1ToV2(result);
}

// A tab still running an older release saves without settings it never knew, such as the theme.
// The Worker then keeps the stored choice. A current client sends `theme` once one is chosen,
// "calm" included, so choosing Calm is still a change.
export function keepStoredSettings(state, stored) {
  if (state.theme !== undefined || !themes.includes(stored?.theme)) return state;
  return { ...state, theme: stored.theme };
}

export function validateState(value) {
  object(value);
  if (!codes.includes(value.base) || !codes.includes(value.target) || value.base === value.target) {
    throw new Error('Invalid language pair');
  }
  if (value.transliterate !== undefined && typeof value.transliterate !== 'boolean') throw new Error('Invalid setting');
  if (value.speaker !== undefined && !['m', 'f'].includes(value.speaker)) throw new Error('Invalid setting');
  if (value.onboarded !== undefined && typeof value.onboarded !== 'boolean') throw new Error('Invalid setting');
  if (value.theme !== undefined && !themes.includes(value.theme)) throw new Error('Invalid setting');
  return {
    base: value.base, target: value.target, transliterate: value.transliterate ?? true,
    // Masculine or feminine speaker forms in Russian, Arabic and German phrases (optional).
    ...(value.speaker ? { speaker: value.speaker } : {}),
    // The look chosen in Settings (dist/theme.mjs); without one the Bright default applies.
    ...(value.theme ? { theme: value.theme } : {}),
    // Set once the learner has finished the first-visit onboarding (dist/onboarding.mjs).
    ...(value.onboarded ? { onboarded: true } : {}),
    courses: dictionary(value.courses ?? {}, (entry, pair) => {
      const [base, target, extra] = pair.split('>');
      if (extra !== undefined || !codes.includes(base) || !codes.includes(target) || base === target) {
        throw new Error('Invalid course');
      }
      return course(entry);
    }, 30)
  };
}
