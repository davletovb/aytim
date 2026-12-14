import { units } from './content.mjs';
import { wordGroups } from './words.mjs';
import { lessonTopics } from './lesson-words.mjs';
import { stories, storyPassed } from './stories.mjs';
import { completed, reviewQueue } from './engine.mjs';
import { reviewRoundSize } from './vocabulary-review.mjs';
import { checkpointKey, usesLegacyAssessments } from './curriculum-version.mjs';
import { levelPlan, morphology, stepDescriptions } from './v2-levels.mjs';

// A level test unlocks the next level at 80% (rounded up), the same standard as a lesson.
export const checkpointQuestionCount = 12;
export const checkpointPassMark = Math.ceil(checkpointQuestionCount * 0.8);
export const placementAnchors = [1, 5, 9, 13, 17];

const unitById = new Map(units.map(unit => [unit.id, unit]));
const groupById = new Map(wordGroups.map(group => [group.id, group]));
const storyById = new Map(stories.map(story => [story.id, story]));

const v1UnitsByLevel = new Map();
for (const unit of units) {
  if (!unit.v1Level) continue;
  const list = v1UnitsByLevel.get(unit.v1Level) ?? [];
  list.push(unit);
  v1UnitsByLevel.set(unit.v1Level, list);
}
for (const list of v1UnitsByLevel.values()) list.sort((first, second) => first.v1Order - second.v1Order);

export const path = levelPlan.map(({ level, lessons, stories: storyIds }) => {
  const stepUnits = lessons.map(id => unitById.get(id));
  const stepGroups = lessons.flatMap(id =>
    (lessonTopics[id] ?? []).map(groupId => groupById.get(groupId)).filter(Boolean));
  const stepStories = storyIds.map(id => storyById.get(id));
  return {
    level,
    description: stepDescriptions[level - 1],
    morphology: morphology[level - 1],
    units: stepUnits,
    wordGroups: stepGroups,
    stories: stepStories,
    phrases: stepUnits.flatMap(unit => unit.phrases),
    support: stepGroups.flatMap(group => group.words.map(word => word.id))
      .concat(stepStories.map(story => 'reading:' + story.id))
  };
});

export const orderedUnits = path.flatMap(step => step.units);
const entryLevels = new Map(path.flatMap(step => [
  ...step.phrases.map(entry => [entry.id, step.level]),
  ...step.wordGroups.flatMap(group => group.words.map(entry => [entry.id, step.level])),
  ...step.stories.map(story => ['reading:' + story.id, step.level])
]));
const maxLevel = path.length;

// A passed checkpoint unlocks the next level, even when lessons remain unfinished.
// Lessons still unlock sequentially within the active level; placement is another
// way for experienced learners to begin above Level 1.
export function journeyFor(course) {
  const journey = course.journey ??= { level: 1, evidence: {}, recent: {}, lastActivity: null };
  journey.level ??= 1;
  journey.evidence ??= {};
  journey.recent ??= {};
  journey.lastActivity ??= null;
  const level = accessibleLevel(course);
  // A rollback view can use another curriculum's progress without changing its level.
  if (level > journey.level && !usesLegacyAssessments(course)) journey.level = level;
  return level === journey.level ? journey : { ...journey, level };
}

export function lessonUnlocked(course, unit) {
  if (!Number.isInteger(unit?.level)) return false;
  const step = path[unit.level - 1];
  const index = step?.units.findIndex(item => item.id === unit.id) ?? -1;
  if (index < 0) return false;
  const level = journeyFor(course).level;
  if (completed(unit, course)) return true;
  const legacyLevel = course?.legacyUnlockedV1Level ?? 0;
  if (unit.v1Level && legacyLevel) {
    if (unit.v1Level < legacyLevel) return true;
    if (unit.v1Level === legacyLevel) {
      const prior = v1UnitsByLevel.get(unit.v1Level)?.slice(0, unit.v1Order) ?? [];
      if (prior.every(previous => completed(previous, course))) return true;
    }
  }
  if (unit.level > level) return false;
  if (unit.level < level) return true;
  return index === 0 || step.units.slice(0, index).every(previous => completed(previous, course));
}

export function levelComplete(course, level) {
  const step = path[level - 1];
  return Boolean(step && (course.practiceBest?.[checkpointKey(course, level)] ?? 0) >= checkpointPassMark);
}

export function checkpointUnlocked(course, level) {
  const step = path[level - 1];
  return Boolean(step && level <= journeyFor(course).level);
}

export function accessibleLevel(course) {
  // Read-only access checks must not mutate a saved course (e.g., while browsing
  // vocabulary). Persist advancement when the journey is explicitly accessed.
  const savedLevel = course.journey?.level ?? 1;
  const legacyLevel = usesLegacyAssessments(course) ? course.legacyUnlockedV1Level ?? 1 : 1;
  let level = Math.min(maxLevel, Math.max(1, savedLevel, legacyLevel));
  while (level < maxLevel && levelComplete(course, level)) level++;
  return level;
}

export function journeyStatus(course) {
  const journey = journeyFor(course);
  const current = path[journey.level - 1];
  const done = current.units.filter(unit => completed(unit, course)).length;
  const testPassed = levelComplete(course, current.level);
  const fill = testPassed ? 1 : done / (current.units.length + 1);
  return { current, fill, next: path[journey.level], complete: journey.level === maxLevel && fill === 1 };
}

// The word groups a lesson teaches, by topic (lessonTopics). Every group of a
// level belongs to exactly one of its lessons, so the words its level test asks
// about are all taught along the way.
export function lessonVocabularyGroups(unit) {
  const step = path[(unit?.level ?? 0) - 1];
  if (!step?.units.includes(unit)) return [];
  return (lessonTopics[unit.id] ?? [])
    .map(id => step.wordGroups.find(group => group.id === id))
    .filter(Boolean);
}

export function lessonVocabulary(unit) {
  return lessonVocabularyGroups(unit).flatMap(group => group.words);
}

// The lesson that teaches each word (by topic) and each phrase of the path.
let teachingLesson;
function lessonTeaching(id) {
  teachingLesson ??= new Map(path.flatMap(step => step.units.flatMap(unit =>
    [...lessonVocabulary(unit), ...unit.phrases].map(entry => [entry.id, unit]))));
  const direct = teachingLesson.get(id);
  if (direct) return direct;
  if (typeof id === 'string' && id.startsWith('dialogue-')) {
    return unitById.get(id.slice('dialogue-'.length).replace(/-\d+$/, ''));
  }
  return undefined;
}

// Luğat reveals a level lesson by lesson. Earlier levels show everything; on the
// learner's level, a lesson's words and phrases appear once the lesson is finished,
// and anything already met stays visible. Returning v1 learners also keep access
// to words/phrases they earned or completed before reindexing moved them upward.
export function entryRevealed(course, entry, level = accessibleLevel(course)) {
  if (!entry?.level) return false;
  if (entry.level < level) return true;
  const unit = lessonTeaching(entry.id);
  if (unit && completed(unit, course)) return true;
  if (entry.level === level) {
    return Boolean(course.cards?.[entry.id] || course.vocabProgress?.[entry.id]?.introducedAt);
  }
  const legacyLevel = course?.legacyUnlockedV1Level ?? 0;
  if (!legacyLevel) return false;
  return Boolean((entry.v1Level && entry.v1Level < legacyLevel) || course.vocabProgress?.[entry.id]?.introducedAt);
}

export function reviewEntryPermitted(course, entry) {
  if (!entry?.id || !entry?.level || !course?.cards?.[entry.id]) return false;
  const level = accessibleLevel(course);
  return entry.level <= level || entryRevealed(course, entry, level);
}

export function storyUnlocked(course, story) {
  if (!story?.level) return false;
  if (story.level <= accessibleLevel(course)) return true;
  if (storyPassed(story, course?.storyBest?.[story.id], course)) return true;
  return Boolean(story.v1Level && story.v1Level <= (course?.legacyUnlockedV1Level ?? 0));
}

export function needsSupport(course, skill) {
  const recent = journeyFor(course).recent[skill] ?? [];
  return recent.length >= 4 && recent.filter(Boolean).length * 2 < recent.length;
}

export function workingLevel(course, skill) {
  return Math.max(1, journeyFor(course).level - Number(needsSupport(course, skill)));
}

export function recordJourney(course, answers, activity, now = Date.now()) {
  const { level } = journeyFor(course);
  const journey = course.journey;
  for (const { id, correct, skill } of answers) {
    if (skill) journey.recent[skill] = [...(journey.recent[skill] ?? []), correct].slice(-6);
    if (!correct || !entryLevels.has(id)) continue;
    const card = course.cards[id];
    const delayed = card?.step >= 0 && card.due <= now;
    if (activity === 'review' && (!delayed || !journey.evidence[id])) continue;
    journey.evidence[id] = Math.max(journey.evidence[id] ?? 0, skill === 'recall' || delayed ? 2 : 1);
  }
  journey.lastActivity = activity;
  return level;
}

// Two-stage bracketed placement across 20 levels:
// 1) Coarse anchors [1, 5, 9, 13, 17] (2 questions per anchor, stopping at first fail).
// 2) Binary search on [low + 1, Math.min(19, high - 1)] (at most 2 probes).
// The first 1/2 slip anywhere asks 1 immediate confirmation question at the same level
// (2/3 passes, 1/3 fails); afterward a wrong first answer fails immediately in 1 question.
export function placementState(answers = []) {
  let cursor = 0;
  let slipForgiven = false;

  const probe = level => {
    const first = answers[cursor];
    if (!first) return { pending: true, level };
    cursor++;
    if (!first.correct && slipForgiven) return { pending: false, passed: false };
    const second = answers[cursor];
    if (!second) return { pending: true, level };
    cursor++;
    const right = Number(first.correct) + Number(second.correct);
    if (right === 2) return { pending: false, passed: true };
    if (right === 0) return { pending: false, passed: false };
    if (slipForgiven) return { pending: false, passed: false };
    const third = answers[cursor];
    if (!third) return { pending: true, level, tieBreak: true };
    cursor++;
    slipForgiven = true;
    return { pending: false, passed: Boolean(third.correct) };
  };

  let low = 0;
  let high = maxLevel;
  for (const anchor of placementAnchors) {
    const result = probe(anchor);
    if (result.pending) {
      return {
        settled: false,
        placed: Math.min(maxLevel, low + 1),
        nextLevel: result.level,
        low, high, slipForgiven,
        maxQuestions: slipForgiven || result.tieBreak ? 15 : 14
      };
    }
    if (result.passed) {
      low = anchor;
    } else {
      high = anchor;
      break;
    }
  }

  if (high === 1) {
    return { settled: true, placed: 1, nextLevel: null, low, high, slipForgiven, maxQuestions: answers.length };
  }

  let lo = low + 1;
  let hi = Math.min(maxLevel - 1, high - 1);
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    const result = probe(mid);
    if (result.pending) {
      return {
        settled: false,
        placed: Math.min(maxLevel, low + 1),
        nextLevel: result.level,
        low, high, slipForgiven,
        maxQuestions: slipForgiven || result.tieBreak ? 15 : 14
      };
    }
    if (result.passed) {
      low = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }

  return {
    settled: true,
    placed: Math.min(maxLevel, low + 1),
    nextLevel: null,
    low, high, slipForgiven,
    maxQuestions: answers.length
  };
}

export function applyPlacement(course, answers) {
  const { level: current } = journeyFor(course);
  const { placed } = placementState(answers);
  if (usesLegacyAssessments(course)) {
    course.legacyUnlockedV1Level = Math.max(course.legacyUnlockedV1Level ?? 1, placed);
  } else {
    course.journey.level = Math.max(course.journey.level, placed);
  }
  course.placementDone = true;
  return Math.max(current, placed);
}

// Whether more placement answers could still change the result of applyPlacement.
export function placementSettled(answers) {
  return placementState(answers).settled;
}

export function dueForLevel(course, now = Date.now()) {
  return reviewQueue(course, false, now);
}

export function nextActivity(course, now = Date.now()) {
  const journey = journeyFor(course);
  const due = dueForLevel(course, now);
  if (due.length >= 3 && journey.lastActivity !== 'review') return { type: 'review', queue: due.slice(0, reviewRoundSize) };
  const step = path[journey.level - 1];
  const unit = step.units.find(item => !completed(item, course));
  if (unit) return { type: 'lesson', unit };
  if (checkpointUnlocked(course, step.level) && !levelComplete(course, step.level)) {
    return { type: 'checkpoint', level: step.level };
  }
  const story = path[workingLevel(course, 'reading') - 1].stories
    .find(item => !storyPassed(item, course.storyBest?.[item.id], course));
  if (story && journey.lastActivity !== 'reading') return { type: 'story', story };
  return { type: 'mixed' };
}
