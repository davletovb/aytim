import test from 'node:test';
import assert from 'node:assert/strict';
import { codes, units, phrases } from '../dist/content.mjs';
import { wordGroups, words } from '../dist/words.mjs';
import { stories } from '../dist/stories.mjs';
import { path, journeyFor, journeyStatus, accessibleLevel, lessonUnlocked, checkpointUnlocked, levelComplete, applyPlacement, placementState, placementSettled, nextActivity, checkpointPassMark, recordJourney } from '../dist/journey.mjs';
import { checkpointQuestions, nextPlacementQuestion, placementQuestions, practiceQuestions, mixedQuestions, matchRound } from '../dist/practice.mjs';
import { newCourse, recordPractice, reviewQueue, seededRandom } from '../dist/engine.mjs';
import { vocabularyEntries, vocabularyReviewSummary } from '../dist/vocabulary.mjs';
import { validateState } from '../dist/progress-data.mjs';
import { lesson, vocabulary } from '../dist/catalog.mjs';
import { writingPhrases } from '../dist/word-bank.mjs';

const passLesson = (course, unit) => { course.best[unit.id] = 88; };
const wordCatalog = wordGroups.map(group => ({ ...group, entries: group.words }));
const phraseCatalog = units.map(unit => ({ ...unit, entries: unit.phrases }));
const allEntries = [...words, ...phrases];

test('every content item has one explicit canonical level, with the complete catalog partitioned exactly once', () => {
  assert.equal(path.length, 20);
  assert.equal(units.length, 100);
  assert.equal(phrases.length, 600);
  assert.equal(words.length, 862);
  assert.equal(stories.length, 42);
  assert.ok([...units, ...wordGroups, ...stories, ...allEntries].every(item => Number.isInteger(item.level) && item.level >= 1 && item.level <= 20));
  for (const step of path) {
    assert.equal(step.units.length, 5);
    assert.ok(step.units.every(unit => unit.level === step.level));
    assert.ok(step.wordGroups.every(group => group.level === step.level && group.words.every(word => word.level === step.level)));
    assert.ok(step.stories.every(story => story.level === step.level));
    assert.ok(step.phrases.every(phrase => phrase.level === step.level));
  }
  for (const [catalog, group] of [[units, 'units'], [wordGroups, 'wordGroups'], [stories, 'stories']]) {
    assert.deepEqual(new Set(path.flatMap(step => step[group])), new Set(catalog));
  }
});

test('expanded lesson tones cycle and a relocated word keeps its saved ID', () => {
  assert.equal(lesson('test', 9, {}, {}, []).tone, lesson('test', 1, {}, {}, []).tone);
  assert.equal(lesson('test', 20, {}, {}, []).tone, lesson('test', 4, {}, {}, []).tone);
  const group = vocabulary('new-group', 16, {}, [{ id: 'word-opinions-1' }, {}]);
  assert.deepEqual(group.words.map(({ id, level }) => [id, level]), [
    ['word-opinions-1', 16], ['word-new-group-2', 16]
  ]);
});

test('all twenty levels work on read, practice and placement without demoting saved levels', () => {
  const course = newCourse();
  course.journey = { level: 13, evidence: {}, recent: {}, lastActivity: null };
  assert.equal(accessibleLevel(course), 13);
  assert.equal(journeyFor(course).level, 13);
  assert.equal(journeyStatus(course).current.level, 13);
  assert.equal(nextActivity(course).unit.level, 13);
  const entry = path[12].phrases[0];
  assert.equal(recordJourney(course, [{ id: entry.id, correct: true, skill: 'recall' }], 'practice'), 13);
  assert.equal(course.journey.evidence[entry.id], 2);
  assert.equal(course.journey.lastActivity, 'practice');
  assert.equal(applyPlacement(course, [{ correct: false }, { correct: false }]), 13);
  assert.equal(course.journey.level, 13);
});

test('every saved level 1..20 unlocks checkpoints up to that level', () => {
  for (let saved = 1; saved <= 20; saved++) {
    const course = { ...newCourse(), curriculumVersion: 2 };
    course.journey = { level: saved, evidence: {}, recent: {}, lastActivity: null };
    assert.equal(accessibleLevel(course), saved);
    assert.equal(journeyFor(course).level, saved);
    assert.equal(checkpointUnlocked(course, saved), true);
    assert.equal(checkpointUnlocked(course, saved + 1), false);
    assert.equal(course.journey.level, saved);
  }
});

test('returning v1 learners preserve grandfathered access without leaking unreached future material', () => {
  const migrated = validateState({
    base: 'uz', target: 'en', courses: {
      'uz>en': {
        best: { story: 100, opinions: 100 },
        cards: {},
        journey: { level: 6, evidence: {}, recent: {}, lastActivity: null },
        practiceBest: { 'checkpoint-5': 11 }
      }
    }
  }).courses['uz>en'];
  assert.equal(migrated.curriculumVersion, 2);
  assert.equal(migrated.legacyUnlockedV1Level, 6);
  assert.equal(accessibleLevel(migrated), 13);
  assert.equal(lessonUnlocked(migrated, units.find(u => u.id === 'compare')), true, 'next v1 L6 lesson after story+opinions stays unlocked');
  assert.equal(lessonUnlocked(migrated, units.find(u => u.id === 'learning-strategies')), false, 'unreached v1 L7 lesson stays locked');
  const opinionWord = words.find(w => w.id === 'word-opinion-words-1');
  const lockedWord = words.find(w => w.id === 'word-learning-tools-1');
  migrated.cards[opinionWord.id] = { step: 0, due: 0 };
  migrated.cards[lockedWord.id] = { step: 0, due: 0 };
  assert.deepEqual(reviewQueue(migrated, true).map(entry => entry.id), [opinionWord.id]);
});

test('lessons stay sequential but the level test is immediately accessible', () => {
  const course = newCourse();
  assert.equal(accessibleLevel(course), 1);
  assert.equal(lessonUnlocked(course, path[0].units[0]), true);
  assert.equal(lessonUnlocked(course, path[0].units[1]), false);
  assert.equal(checkpointUnlocked(course, 1), true);
  assert.equal(lessonUnlocked(course, path[1].units[0]), false);
  for (const [index, unit] of path[0].units.entries()) {
    assert.equal(lessonUnlocked(course, unit), true, 'lesson ' + (index + 1));
    passLesson(course, unit);
  }
  assert.equal(checkpointUnlocked(course, 1), true);
  assert.equal(nextActivity(course).type, 'checkpoint');
  assert.equal(accessibleLevel(course), 1);
  course.practiceBest = { 'checkpoint-1': checkpointPassMark - 1 };
  assert.equal(accessibleLevel(course), 1);
  course.practiceBest['checkpoint-1'] = checkpointPassMark;
  assert.equal(levelComplete(course, 1), true);
  assert.equal(accessibleLevel(course), 2);
  assert.equal(lessonUnlocked(course, path[2].units[0]), false);
});

test('a directly passed checkpoint unlocks the next level without fabricating completed lessons', () => {
  const course = newCourse();
  assert.equal(checkpointUnlocked(course, 1), true);
  assert.equal(checkpointUnlocked(course, 2), false);
  course.practiceBest = { 'checkpoint-1': 12 };
  assert.equal(levelComplete(course, 1), true);
  assert.equal(accessibleLevel(course), 2);
  assert.equal(journeyFor(course).level, 2);
  assert.deepEqual(course.best, {}, 'skipped lesson scores remain untouched');
  assert.equal(lessonUnlocked(course, path[0].units[4]), true, 'lower levels can be revisited');
  assert.equal(lessonUnlocked(course, path[1].units[0]), true);
  assert.equal(lessonUnlocked(course, path[1].units[1]), false, 'new-level lessons still unlock sequentially');
  assert.equal(checkpointUnlocked(course, 2), true, 'next level test can also be taken immediately');
  assert.equal(checkpointUnlocked(course, 3), false, 'higher-level test remains locked');
  assert.equal(nextActivity(course).unit?.level, 2);
});

test('a failed direct checkpoint does not grant higher-level access', () => {
  const course = newCourse();
  course.practiceBest = { 'checkpoint-1': checkpointPassMark - 1 };
  assert.equal(accessibleLevel(course), 1);
  assert.equal(levelComplete(course, 1), false);
  assert.equal(checkpointUnlocked(course, 2), false);
  assert.equal(lessonUnlocked(course, path[1].units[0]), false);
  course.practiceBest['checkpoint-1'] = checkpointPassMark;
  assert.equal(accessibleLevel(course), 2);
});

test('checkpoint-only progression works through Level 20 and finishes the path', () => {
  const course = newCourse();
  for (const step of path) {
    assert.equal(accessibleLevel(course), step.level);
    assert.equal(checkpointUnlocked(course, step.level), true);
    course.practiceBest ??= {};
    course.practiceBest['checkpoint-' + step.level] = checkpointPassMark;
    assert.equal(accessibleLevel(course), Math.min(20, step.level + 1));
  }
  assert.equal(journeyFor(course).level, 20);
  assert.equal(journeyStatus(course).complete, true, 'the final passed checkpoint completes the path');
  assert.equal(journeyStatus(course).fill, 1);
  assert.deepEqual(course.best, {}, 'none of the lessons need to be marked as passed');
});


test('all twenty levels unlock in order and the final checkpoint completes the learning path', () => {
  const course = newCourse();
  for (const step of path) {
    assert.equal(accessibleLevel(course), step.level);
    for (const unit of step.units) passLesson(course, unit);
    assert.equal(accessibleLevel(course), step.level);
    course.practiceBest ??= {};
    course.practiceBest['checkpoint-' + step.level] = checkpointPassMark;
    assert.equal(levelComplete(course, step.level), true);
    assert.equal(accessibleLevel(course), Math.min(20, step.level + 1));
  }
  assert.equal(journeyFor(course).level, 20);
});

test('passing the current checkpoint reveals only the next level\'s vocabulary', () => {
  const course = newCourse();
  const before = vocabularyEntries(wordCatalog, course, { base: 'uz', target: 'tr' });
  assert.ok(before.every(({ entry }) => entry.level === 1));
  course.practiceBest = { 'checkpoint-1': checkpointPassMark };
  const after = vocabularyEntries(wordCatalog, course, { base: 'uz', target: 'tr' });
  assert.equal(after.length, words.filter(word => word.level <= 2).length);
  assert.ok(after.some(({ entry }) => entry.level === 2));
  assert.ok(after.every(({ entry }) => entry.level <= 2));
  for (const mode of ['translation', 'words', 'gap', 'listen']) {
    assert.ok(practiceQuestions(mode, course, 'uz', 'tr').every(q => (q.studyEntry ?? q.entry).level <= 2));
  }
});

test('two-stage bracketed placement reaches all 20 levels within 14/15 questions and never demotes', () => {
  const simulate = (trueLevel, slipOnLevel = null) => {
    const used = new Set();
    const answers = [];
    let slipped = false;
    while (!placementSettled(answers)) {
      const q = nextPlacementQuestion(answers, 'uz', 'tr', seededRandom(11 + answers.length), used);
      assert.ok(q);
      let correct = q.level < trueLevel;
      if (!slipped && slipOnLevel === q.level && correct) {
        correct = false;
        slipped = true;
      }
      answers.push({ level: q.level, correct });
    }
    return { answers, state: placementState(answers) };
  };
  for (let level = 1; level <= 20; level++) {
    const clean = simulate(level);
    assert.equal(clean.state.placed, level, 'clean Level ' + level);
    assert.ok(clean.answers.length <= 14, 'clean Level ' + level + ' length ' + clean.answers.length);
  }
  const slipped = simulate(20, 17);
  assert.equal(slipped.state.placed, 20);
  assert.ok(slipped.answers.length <= 15);

  const course = newCourse();
  const run = simulate(4);
  assert.equal(applyPlacement(course, run.answers), 4);
  assert.equal(accessibleLevel(course), 4);
  assert.equal(course.placementDone, true);
  assert.equal(lessonUnlocked(course, path[2].units[4]), true, 'placed learner can revisit lower levels');
  assert.equal(lessonUnlocked(course, path[3].units[1]), false, 'current level stays sequential');
  assert.equal(lessonUnlocked(course, path[4].units[0]), false, 'higher level stays locked');
  const restored = validateState({ base: 'uz', target: 'tr', courses: { 'uz>tr': course } });
  assert.equal(restored.courses['uz>tr'].placementDone, true);
  assert.equal(accessibleLevel(restored.courses['uz>tr']), 4);
  assert.equal(applyPlacement(course, [{ correct: false }, { correct: false }]), 4, 'retaking placement must not demote an existing learner');
});

test('vocabulary and phrasebook only include unlocked material in every language direction', () => {
  for (const base of codes) for (const target of codes.filter(code => code !== base)) {
    const course = newCourse();
    for (const [groups, expected] of [[wordCatalog, words], [phraseCatalog, phrases]]) {
      const visible = vocabularyEntries(groups, course, { base, target });
      assert.equal(visible.length, expected.filter(item => item.level === 1).length);
      assert.ok(visible.every(row => row.entry.level === 1));
    }
    const future = words.find(word => word.level === 8);
    const futurePhrase = phrases.find(phrase => phrase.level === 8);
    course.cards[future.id] = { step: -1, due: 1000 };
    course.cards[futurePhrase.id] = { step: -1, due: 1000 };
    assert.equal(vocabularyEntries(wordCatalog, course, { base, target, filter: 'due' }, 2000).length, 0);
    assert.equal(vocabularyReviewSummary(course, 2000).ready, 0);
    assert.equal(reviewQueue(course, false, 2000).length, 0);
  }
});

test('practice, mixed quizzes, matching and checkpoints stay within unlocked levels', () => {
  for (const level of [1, 3, 8, 15, 20]) {
    const course = newCourse();
    course.journey = { level, evidence: {}, recent: {}, lastActivity: null };
    for (const base of codes) for (const target of codes.filter(code => code !== base)) {
      for (const mode of ['translation', 'words', 'gap', 'listen']) {
        const questions = practiceQuestions(mode, course, base, target, () => 0.39);
        assert.equal(questions.length, 6);
        assert.ok(questions.every(q => (q.studyEntry ?? q.entry).level <= level), mode + ' future-level leak');
      }
      assert.ok(mixedQuestions(course, base, target, () => 0.39).every(q => (q.studyEntry ?? q.entry).level <= level));
      assert.ok(matchRound(course, () => 0.39).baseCards.every(card => card.level <= level));
      assert.equal(checkpointQuestions(level, base, target, () => 0.39).length, 12);
    }
  }
});

test('the level test needs 80% like a lesson and includes sentence building', () => {
  assert.equal(checkpointPassMark, 10);
  const course = newCourse();
  course.practiceBest = { 'checkpoint-1': 9 };
  assert.equal(levelComplete(course, 1), false);
  course.practiceBest['checkpoint-1'] = 10;
  assert.equal(levelComplete(course, 1), true);
  for (const step of path) {
    const questions = checkpointQuestions(step.level, 'uz', 'de', () => 0.42);
    const writing = questions.filter(question => question.task === 'write');
    assert.equal(writing.length, 2, 'Level ' + step.level);
    for (const question of writing) {
      assert.deepEqual([question.from, question.to], ['uz', 'de']);
      assert.ok(question.wordBank.expected.length > 1);
    }
    const ids = questions.map(question => (question.studyEntry ?? question.entry).id);
    assert.equal(new Set(ids).size, ids.length, 'no phrase is tested twice');
  }
});

test('five-lesson checkpoints reserve established writing prompts and use translation when needed', () => {
  const original = path[0];
  const check = units => {
    path[0] = { ...original, units, phrases: units.flatMap(unit => unit.phrases) };
    const questions = checkpointQuestions(1, 'uz', 'en', seededRandom(12));
    const ids = questions.map(question => (question.studyEntry ?? question.entry).id);
    assert.equal(questions.length, 12);
    assert.equal(new Set(ids).size, questions.length);
    return questions;
  };
  try {
    const units = original.units.slice(0, 5);
    const questions = check(units);
    const writing = questions.filter(question => question.task === 'write');
    assert.equal(writing.length, 2);
    const established = new Set(units.map(unit => writingPhrases(unit.phrases, 'en')[0]));
    assert.ok(writing.every(question => established.has(question.entry) && question.wordBank.expected.length >= 2));
    const gaps = questions.filter(question => question.task === 'gap');
    assert.equal(gaps.length, 2);
    assert.ok(gaps.every(question => question.studyEntry.text.en.trim().split(/\s+/u).length >= 2));
    const singleWordUnits = units.map(unit => ({ ...unit, phrases: unit.phrases.map(entry =>
      ({ ...entry, text: { ...entry.text, en: entry.text.en.split(' ')[0] } })) }));
    assert.ok(check(singleWordUnits).every(question => question.task !== 'write'));
    const onePrompt = check([units[0], ...singleWordUnits.slice(1)]).filter(question => question.task === 'write');
    assert.deepEqual(onePrompt.map(question => question.entry), [writingPhrases(units[0].phrases, 'en')[0]]);
  } finally {
    path[0] = original;
  }
});

test('placement samples every lesson of a level and applies the one-slip tie-breaker', () => {
  const seen = new Set();
  let seed = 1;
  const random = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 2 ** 32; };
  for (let round = 0; round < 60; round++) {
    for (const question of placementQuestions('uz', 'en', random)) seen.add(question.entry.id.replace(/-\d+$/, ''));
  }
  for (const step of path) assert.ok(step.units.every(unit => seen.has(unit.id)), 'Level ' + step.level + ' lessons are all sampled');
  const answers = pattern => [...pattern].map(mark => ({ correct: mark === '1' }));
  // All anchors [1,5,9,13,17] pass + binary search 18, 19 pass = 14 questions -> Level 20.
  assert.equal(applyPlacement(newCourse(), answers('11111111111111')), 20);
  // 1-slip tie-breaker on L1: 1/2 asks a 3rd L1 question; 2/3 passes L1, then fails L5 in 1 wrong answer -> searches 3, 2.
  assert.equal(placementState(answers('10')).nextLevel, 1);
  assert.equal(placementState(answers('10')).settled, false);
  assert.equal(placementState(answers('100')).settled, true);
  assert.equal(applyPlacement(newCourse(), answers('100')), 1);
  // After 1/2 + 3rd-question pass on L1 (slipForgiven = true), a single miss at L5 fails L5 immediately -> nextLevel = 3.
  assert.equal(placementState(answers('1010')).nextLevel, 3);
  // Passing L1 (11), failing L5 (00), failing L3 (00), failing L2 (00) -> Level 2 in 8 questions.
  assert.equal(applyPlacement(newCourse(), answers('11000000')), 2);
});
