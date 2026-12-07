import { codes, phrases, units } from './content.mjs';
import { lessonExchanges } from './dialogues.mjs';
import { words, wordGroups } from './words.mjs';
import { lessonTopics } from './lesson-words.mjs';
import { recordVocabularyAttempts } from './vocabulary-progress.mjs';

export const defaultPair = { base: 'uz', target: 'en' };
export const passingScore = 80; // Minimum percentage of correctly answered questions.
const day = 24 * 60 * 60 * 1000;
const reviewDays = [1, 3, 7, 14, 30];
// Dialogue-only responses have stable IDs and must remain available for
// spaced review after a reply exercise (otherwise practice writes orphan cards).
export const dialogueReviewEntries = units.flatMap(unit =>
  lessonExchanges(unit).map(({ reply }) => reply).filter(entry => entry.id.startsWith('dialogue-'))
);
const reviewEntries = [...phrases, ...words, ...dialogueReviewEntries];
const unitByPhraseId = new Map(units.flatMap(unit => unit.phrases.map(entry => [entry.id, unit])));
const teachingUnitByGroup = new Map(Object.entries(lessonTopics).flatMap(([unitId, groupIds]) => {
  const unit = units.find(candidate => candidate.id === unitId);
  return unit ? groupIds.map(groupId => [groupId, unit]) : [];
}));

export function sentencePunctuationClass(text) {
  const trimmed = String(text ?? '').trim();
  if (/[?؟]$/u.test(trimmed)) return 'question';
  if (/!$/u.test(trimmed)) return 'exclamation';
  return 'period';
}

export function vocabShape(entry) {
  if (entry?.pos) return entry.pos;
  const english = String(entry?.text?.en ?? '');
  if (english.startsWith('to ')) return 'verb';
  if (/^(der|die|das)\s/u.test(String(entry?.text?.de ?? ''))) return 'noun';
  return 'modifier';
}

// A first visit opens in the visitor's own language when Aytim has it. Someone
// whose language Aytim also teaches starts out learning English; an English
// speaker starts with Uzbek. Anything else keeps the default pair.
export function preferredPair(tags = []) {
  const base = [tags].flat()
    .map(tag => String(tag ?? '').toLowerCase().split(/[-_]/)[0])
    .find(code => codes.includes(code));
  if (!base) return { ...defaultPair };
  return { base, target: base === defaultPair.target ? defaultPair.base : defaultPair.target };
}

// Changing the language you speak keeps the one you learn; choosing that same language swaps the pair.
export function pairWithBase({ base, target }, next) {
  return { base: next, target: next === target ? base : target };
}

export function validPair(base, target) {
  return codes.includes(base) && codes.includes(target) && base !== target;
}

export function pairKey(base, target) {
  return base + '>' + target;
}

export function newCourse() {
  return { best: {}, cards: {}, reviewAssessmentVersion: 2 };
}

export function completed(unit, course) {
  return Boolean(unit && course?.best && (course.best[unit.id] ?? 0) >= passingScore);
}

// A repeatable source of randomness. A lesson is built from one of these, so
// the identical lesson can be rebuilt from its seed after a reload.
export function seededRandom(seed) {
  let state = (Math.trunc(seed) >>> 0) || 1;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffled(items, random = Math.random) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

// In lessons and checkpoints, a second taught sentence prevents familiarity
// alone from identifying the correct option.
function phraseWithLessonDistractor(entries, entry, language, random, askedPhrases) {
  const key = phrase => language + ':' + phrase.id;
  const hasPeer = phrase => entries.some(other =>
    other.id !== phrase.id &&
    sentencePunctuationClass(other.text[language]) === sentencePunctuationClass(phrase.text[language]) &&
    searchText(other.text[language]) !== searchText(phrase.text[language])
  );
  const eligible = entries.filter(hasPeer);
  const fresh = eligible.filter(phrase => !askedPhrases.has(key(phrase)));
  const available = fresh.length ? fresh : eligible;
  if (available.length && !available.some(phrase => phrase.id === entry.id)) {
    entry = available[Math.floor(random() * available.length)];
  }
  askedPhrases.add(key(entry));
  return entry;
}

export function makeQuestion(entries, entry, index, base, target, random = Math.random, {
  course = null, inLesson = false, askedPhrases
} = {}) {
  const from = index % 2 === 0 ? target : base;
  const to = from === target ? base : target;
  if (askedPhrases && !entry.id?.startsWith('word-')) {
    entry = phraseWithLessonDistractor(entries, entry, to, random, askedPhrases);
  }
  const pickDistinct = tiers => {
    const seen = new Set([searchText(entry.text[to])]);
    const picked = [];
    for (const tier of tiers) {
      if (!tier.length) continue;
      for (const candidate of shuffled(tier, random)) {
        if (candidate.id === entry.id || !candidate.text?.[to]) continue;
        const key = searchText(candidate.text[to]);
        if (!key || seen.has(key)) continue;
        seen.add(key);
        picked.push(candidate);
        if (picked.length === 3) return picked;
      }
    }
    return picked;
  };
  const level = entry.level ?? 1;
  let tiers;
  if (entry.id?.startsWith('word-')) {
    const shape = vocabShape(entry);
    const sameLevelUnlocked = wordGroups.filter(group =>
      group.level === level && group.words !== entries &&
      (course ? completed(teachingUnitByGroup.get(group.id), course) : !inLesson)
    ).flatMap(group => group.words).filter(word => vocabShape(word) === shape);
    const earlierLevels = [];
    for (let earlier = level - 1; earlier >= 1; earlier--) {
      earlierLevels.push(wordGroups.filter(group => group.level === earlier)
        .flatMap(group => group.words).filter(word => vocabShape(word) === shape));
    }
    tiers = [
      entries.filter(word => vocabShape(word) === shape),
      sameLevelUnlocked,
      ...earlierLevels,
      entries
    ];
  } else {
    const punct = sentencePunctuationClass(entry.text[to]);
    const unit = unitByPhraseId.get(entry.id);
    const sameLevelUnlocked = units.filter(other =>
      other.level === level && other.id !== unit?.id &&
      (course ? completed(other, course) : !inLesson)
    ).flatMap(other => other.phrases).filter(phrase => sentencePunctuationClass(phrase.text[to]) === punct);
    const earlierLevels = [];
    for (let earlier = level - 1; earlier >= 1; earlier--) {
      earlierLevels.push(units.filter(other => other.level === earlier)
        .flatMap(other => other.phrases).filter(phrase => sentencePunctuationClass(phrase.text[to]) === punct));
    }
    tiers = [
      entries.filter(phrase => sentencePunctuationClass(phrase.text[to]) === punct),
      (unit?.distractors ?? []).filter(phrase => sentencePunctuationClass(phrase.text[to]) === punct),
      sameLevelUnlocked,
      ...earlierLevels,
      entries
    ];
  }
  const distractors = pickDistinct(tiers);
  const options = shuffled([entry, ...distractors], random);
  return { entry, from, to, options };
}

export function lessonQuestions(unit, base, target, random = Math.random, course = null) {
  const context = { course, inLesson: true, askedPhrases: new Set() };
  return shuffled(unit.phrases, random).map((entry, index) =>
    makeQuestion(unit.phrases, entry, index, base, target, random, context));
}

export function saveLesson(course, unit, answers, now = Date.now()) {
  if (!answers.length) throw new RangeError('Lesson requires answers');
  const score = recordPractice(course, answers, now);
  const percentage = Math.round(score * 100 / answers.length);
  course.best[unit.id] = Math.max(course.best[unit.id] ?? 0, percentage);
  return score;
}

export function recordPractice(course, answers, now = Date.now()) {
  // One session can test the same phrase more than once. Any miss in the
  // session schedules it for review, whatever the order of the answers.
  const missed = new Set(answers.filter(answer => !answer.correct).map(answer => answer.id));
  const seen = new Set();
  for (const answer of answers) {
    if (seen.has(answer.id)) continue;
    seen.add(answer.id);
    recordVocabularyAttempts(course, [answer], now);
    if (missed.has(answer.id)) {
      course.cards[answer.id] = { step: -1, due: now };
    } else if (!course.cards[answer.id]) {
      course.cards[answer.id] = { step: 0, due: now + day };
    }
    // Ordinary practice answers never advance spaced-review mastery.
    // Only a completed bidirectional choice + matching round can do that.
  }
  return answers.filter(answer => answer.correct).length;
}

export function reviewQueue(course, all = false, now = Date.now()) {
  return reviewEntries
    .filter(phrase => phrase.level && phrase.level <= (course.journey?.level ?? 1) && course.cards[phrase.id] && (all || course.cards[phrase.id].due <= now))
    .sort((first, second) => course.cards[first.id].due - course.cards[second.id].due);
}

export function saveReview(course, id, known, now = Date.now()) {
  const card = course.cards[id];
  if (known && card.due > now) return;
  const step = known ? Math.min(card.step + 1, reviewDays.length - 1) : -1;
  const due = known ? now + reviewDays[step] * day : Math.min(now + 10 * 60 * 1000, card.due > now ? card.due : Infinity);
  course.cards[id] = { step, due };
}

export function reviewStatus(course, id) {
  const card = course.cards[id];
  if (!card) return 'new';
  // Step 3 is earned by recalling the card after its seven-day interval.
  if (card.step >= 3) return 'recalled';
  if (card.step >= 0 || course.journey?.evidence?.[id]) return 'practiced';
  return 'queued';
}

export function reviewStats(course, entries) {
  const counts = { new: 0, queued: 0, practiced: 0, recalled: 0 };
  for (const entry of entries) counts[reviewStatus(course, entry.id)]++;
  return {
    saved: entries.length - counts.new,
    practiced: counts.practiced + counts.recalled,
    recalled: counts.recalled
  };
}

export function searchText(value) {
  return value.toLowerCase()
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/ß/g, 'ss')
    .replace(/ı/g, 'i')
    .replace(/[‘’'ʻʼ`]/g, '')
    .replace(/[\p{P}\p{S}]+/gu, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}
