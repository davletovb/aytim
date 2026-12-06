import { searchText, sentencePunctuationClass, shuffled, vocabShape } from './engine.mjs';
import { objectiveMode, objectiveModes, writtenModes } from './vocabulary-progress.mjs';

// Every review round tests both directions, in both formats, and listening.
// Only due/saved entries are scored; filler pairs supply plausible distractors
// without silently changing their review schedules.
const direction = (mode, base, target) => mode.startsWith('forward')
  ? { from: base, to: target, direction: 'forward' }
  : { from: target, to: base, direction: 'reverse' };
const key = (entry, language) => searchText(entry.text[language]);

function uniqueEntries(entries, from, to, used = new Set()) {
  const seenFrom = new Set(), seenTo = new Set();
  for (const item of used) {
    seenFrom.add(key(item, from));
    seenTo.add(key(item, to));
  }
  const kept = [];
  for (const entry of entries) {
    const first = key(entry, from), second = key(entry, to);
    if (!first || !second || seenFrom.has(first) || seenTo.has(second)) continue;
    kept.push(entry);
    seenFrom.add(first); seenTo.add(second);
  }
  return kept;
}

// A round reviews up to ten due entries. Matching is split into boards of at
// most five pairs, so each board stays readable on a phone.
export const reviewRoundSize = 10;
export const matchBoardSize = 5;

export function reviewBatch(queue, base, target, limit = reviewRoundSize) {
  if (base === target || !base || !target) throw new RangeError('Two distinct languages required');
  return uniqueEntries(queue, base, target).slice(0, limit);
}

function fillers(entries, pool, from, to, count, random, reference = entries[0]) {
  const isWord = reference.id.startsWith('word-');
  const sameKind = entry => entry.id.startsWith('word-') === isWord;
  const sameShape = entry => isWord
    ? vocabShape(entry) === vocabShape(reference)
    : sentencePunctuationClass(entry.text[to]) === sentencePunctuationClass(reference.text[to]);
  const candidates = shuffled(pool.filter(entry => !entries.some(q => q.id === entry.id)), random);
  const ordered = [
    ...candidates.filter(entry => sameKind(entry) && sameShape(entry)),
    ...candidates.filter(entry => sameKind(entry) && !sameShape(entry)),
    ...candidates.filter(entry => !sameKind(entry))
  ];
  return uniqueEntries(ordered, from, to, new Set(entries)).slice(0, count);
}

// Splits entries into the fewest boards of at most `size`, as evenly as
// possible: 10 → 5 + 5, 7 → 4 + 3, 6 → 3 + 3.
function boardGroups(entries, size = matchBoardSize) {
  const count = Math.ceil(entries.length / size);
  const groups = [];
  let start = 0;
  for (let index = 0; index < count; index++) {
    const length = Math.ceil((entries.length - start) / (count - index));
    groups.push(entries.slice(start, start + length));
    start += length;
  }
  return groups;
}

// A returned round has 2 MC questions per selected entry, then the matching
// boards: written forward boards, listening boards, then written reverse boards.
// Every selected entry is on exactly one board of each kind, so it earns five
// independently scored checks. A listening board (format `listen`) plays each
// target-language entry from a speaker card and is matched to its meaning.
// The Telegram bot cannot play sound in its buttons and asks for
// `{ listening: false }`: four checks.
export function createReviewRound(queue, pool, base, target, random = Math.random, { listening = true } = {}) {
  const entries = reviewBatch(queue, base, target);
  if (!entries.length) throw new RangeError('No entries to review');
  const stages = [];
  for (const mode of ['forwardChoice', 'reverseChoice']) {
    const { from, to, direction: reviewDirection } = direction(mode, base, target);
    for (const entry of shuffled(entries, random)) {
      // Do not reveal another assessed entry as a distractor before its turn.
      const choices = fillers(entries, pool, from, to, 3, random, entry);
      if (choices.length < 2) throw new RangeError('Not enough distinct options');
      stages.push({
        kind: 'choice', direction: reviewDirection, format: 'choice',
        entry, from, to, options: shuffled([entry, ...choices], random)
      });
    }
  }
  for (const mode of ['forwardMatch', ...(listening ? ['listenMatch'] : []), 'reverseMatch']) {
    const { from, to, direction: reviewDirection } = direction(mode, base, target);
    // Each kind of board groups the entries afresh, so boards are not memorized pairs.
    for (const group of boardGroups(shuffled(entries, random))) {
      // Fillers never repeat an entry reviewed elsewhere in this round. Four
      // pairs are shown whenever distinct distractors are available.
      const board = [...group, ...fillers(entries, pool, base, target, Math.max(0, 4 - group.length), random, group[0])];
      if (board.length < 2) throw new RangeError('Not enough distinct vocabulary to match');
      stages.push({
        kind: 'matching', direction: reviewDirection, format: mode === 'listenMatch' ? 'listen' : 'match',
        from, to, sources: shuffled(board, random), targets: shuffled(board, random),
        gradedIds: group.map(entry => entry.id)
      });
    }
  }
  return { entries, stages, total: entries.length * (listening ? 5 : 4) };
}

// Each written check is required exactly once. The listening check is required
// too, except in a round without listening (the bot) or on a device that turned
// out to have no voice: then that entry is scored on its four written checks.
export function scoreReviewRound(entries, evaluations) {
  const reviewed = [];
  let total = 0;
  for (const entry of entries) {
    const results = evaluations.filter(item => item.id === entry.id);
    const names = results.map(objectiveMode);
    if (new Set(names).size !== names.length || names.some(name => !objectiveModes.includes(name)) ||
        writtenModes.some(mode => !names.includes(mode))) throw new RangeError('Incomplete review');
    total += results.length;
    reviewed.push({ id: entry.id, correct: results.every(item => item.correct) });
  }
  return {
    correct: evaluations.filter(item => item.correct).length,
    total,
    passed: reviewed.filter(entry => entry.correct).length,
    reviewed
  };
}

// Never inherit progress from the former self-rated flashcards. Preserve
// exposure/test history, but requeue previously advanced cards for objectively
// scored review. New courses have version 2 from creation.
export function ensureObjectiveReview(course, now = Date.now()) {
  if (course.reviewAssessmentVersion === 2) return false;
  course.cards ??= {};
  for (const card of Object.values(course.cards)) {
    if (card.step >= 0) { card.step = -1; card.due = now; }
  }
  course.reviewAssessmentVersion = 2;
  return true;
}
