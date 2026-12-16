import test from 'node:test';
import assert from 'node:assert/strict';
import { codes, languages, units } from '../dist/content.mjs';
import { newCourse, seededRandom } from '../dist/engine.mjs';
import { accessibleLevel, checkpointPassMark } from '../dist/journey.mjs';
import { skillModes, skillRoundSize, createSkillRound, matchesReference, recordSkillRound, skillSnapshot } from '../dist/skill-lab.mjs';
import { validateState } from '../dist/progress-data.mjs';
import { copy } from '../dist/copy.mjs';
import { tileWords, wordBankMatches, writingPhrases } from '../dist/word-bank.mjs';
import { reviewedWritingPromptIds } from '../dist/word-orders.mjs';

import { lessonExchanges } from '../dist/dialogues.mjs';

const makeCourse = level => {
  const current = newCourse();
  current.journey = { level, evidence: {}, recent: {}, lastActivity: null };
  return current;
};

test('each skill creates five distinct, current-level contexts across all 30 language directions', () => {
  for (let level = 1; level <= 20; level++) {
    const current = makeCourse(level);
    for (const base of codes) for (const target of codes.filter(code => code !== base)) {
      for (const skill of Object.keys(skillModes)) for (const assessment of [false, true]) {
        const round = createSkillRound(skill, current, base, target, assessment, () => 0.423);
        assert.equal(round.skill, skill);
        assert.equal(round.level, level);
        assert.equal(round.assessment, assessment);
        assert.equal(round.tasks.length, skillRoundSize);
        assert.equal(new Set(round.tasks.map(task => task.unitId)).size, skillRoundSize);
        for (const task of round.tasks) {
          assert.equal(task.level, level);
          assert.equal(task.entry.level, level);
          assert.ok(task.entry.text[base]?.trim());
          assert.ok(task.entry.text[target]?.trim());
          if (skill === 'writing' || skill === 'listening') {
            assert.ok(task.wordBank.expected.length > 1,
              skill + ' should never offer single-word ordering: ' + task.unitId + ' ' + target);
          }
        }
      }
    }
  }
});

test('new learners have no access to future-level writing, listening, or speaking tasks', () => {
  const course = newCourse();
  for (const skill of Object.keys(skillModes)) {
    assert.equal(createSkillRound(skill, course, 'uz', 'tr', true).level, 1);
  }
  course.practiceBest = { 'checkpoint-1': checkpointPassMark };
  assert.equal(accessibleLevel(course), 2);
  assert.equal(createSkillRound('listening', course, 'uz', 'tr', true).level, 2);
  assert.equal(createSkillRound('writing', course, 'uz', 'tr', true).level, 2);
  assert.equal(createSkillRound('speaking', course, 'uz', 'tr', true).level, 2);
  assert.equal(createSkillRound('speaking', course, 'uz', 'tr', false).level <= 2, true);
});

test('writing uses word banks at all levels; advanced speaking stays open-ended', () => {
  for (const skill of Object.keys(skillModes)) {
    const beginner = createSkillRound(skill, makeCourse(1), 'uz', 'tr', true);
    assert.ok(beginner.tasks.every(task => !task.openEnded));
    const advanced = createSkillRound(skill, makeCourse(8), 'uz', 'tr', true);
    assert.ok(advanced.tasks.every(task => task.context?.uz?.length > 0));
    if (skill === 'speaking') {
      assert.equal(advanced.tasks.filter(task => task.openEnded).length, 2);
    } else {
      assert.ok(advanced.tasks.every(task => !task.openEnded));
    }
    if (skill === 'writing') {
      assert.ok(beginner.tasks.every(task => task.wordBank?.tray.length >= 1));
      assert.ok(advanced.tasks.every(task => task.wordBank?.tray.length >= 1));
    }
  }
});

test('writing practice and skill checks sample every reviewed multiword prompt and alternate Level 8+ guided responses', () => {
  const catalogIds = new Set(units.flatMap(unit => unit.phrases.map(entry => entry.id)));
  const unitById = new Map(units.map(unit => [unit.id, unit]));
  for (const id of reviewedWritingPromptIds) assert.ok(catalogIds.has(id), id);
  for (const target of codes) {
    const base = target === 'uz' ? 'en' : 'uz';
    const prompts = new Map(units.map(unit => {
      const reviewed = writingPhrases(unit.phrases, target).filter((entry, index) =>
        index === 0 || reviewedWritingPromptIds.has(entry.id));
      assert.ok(reviewed.length >= 2, target + ': ' + unit.id);
      return [unit.id, reviewed];
    }));
    const expected = new Set([...prompts.values()].flat());
    for (const assessment of [false, true]) {
      const seen = new Set();
      for (let seed = 1; seed <= 60; seed++) {
        for (let level = 1; level <= 20; level++) {
          const round = createSkillRound('writing', makeCourse(level), base, target, assessment, seededRandom(seed));
          assert.equal(round.tasks.length, skillRoundSize);
          for (const task of round.tasks) {
            if (task.task === 'respond') {
              assert.ok(level >= 8, 'respond is Level 8+');
              const exchanges = lessonExchanges(unitById.get(task.unitId));
              assert.ok(exchanges.some(ex => ex.cue.id === task.cue?.id && ex.reply.id === task.entry.id),
                target + ': ' + task.entry.id);
            } else {
              assert.ok(prompts.get(task.unitId).includes(task.entry), target + ': ' + task.entry.id);
              seen.add(task.entry);
            }
            assert.ok(task.wordBank.expected.length > 1, target + ': ' + task.entry.id);
          }
        }
      }
      assert.deepEqual(seen, expected, target);
    }
  }
});

test('writing practice and skill checks accept equivalent orders of the same tiles', () => {
  const examples = [
    ['de', 6, 'cooking-4', 'Geben Sie dazu etwas Salz.'],
    ['de', 13, 'story-1', 'Ich habe den Bus gestern verpasst.'],
    ['en', 18, 'feedback-1', 'The main point clearly comes through.', 'The main clearly point comes through.'],
    ['ru', 13, 'describing-people-2', 'Он человек очень спокойный.'],
    ['ar', 17, 'short-update-5', 'لا يعيقنا شيء.', 'شيء لا يعيقنا.'],
    ['tr', 14, 'maintenance-1', 'Kapalıyken bile musluk damlatıyor.'],
    ['uz', 15, 'learning-strategies-4', 'Ön daqiqa har kuni ajratsam, rejaga rioya qilişim osonroq böladi.',
      'Rejaga rioya qilişim osonroq böladi, har kuni ön daqiqa ajratsam.']
  ];
  for (const [target, level, id, correctOrder, incorrectOrder] of examples) {
    const base = target === 'uz' ? 'en' : 'uz';
    for (const assessment of [false, true]) {
      const label = target + ' ' + id + (assessment ? ' skill check' : ' practice');
      const course = makeCourse(level);
      let bank;
      for (let seed = 1; seed <= 48 && !bank; seed++) {
        const round = createSkillRound('writing', course, base, target, assessment, seededRandom(seed));
        bank = round.tasks.find(task => task.entry.id === id)?.wordBank;
      }
      assert.ok(bank, label + ' should include the prompt');

      const tilesFor = sentence => {
        const remaining = [...bank.tray];
        return tileWords(sentence, target).map(word => {
          const index = remaining.findIndex(tile => tile.text === word);
          assert.ok(index >= 0 && !remaining[index].id.startsWith('x'), label + ' missing tile ' + word);
          return remaining.splice(index, 1)[0].id;
        });
      };
      const answer = tilesFor(correctOrder);
      assert.equal(wordBankMatches(bank, answer), true, label + ' rejected ' + correctOrder);
      assert.equal(wordBankMatches(bank, answer, { allowAlternatives: false }), false, label + ' exact order');
      if (incorrectOrder) {
        assert.equal(wordBankMatches(bank, tilesFor(incorrectOrder)), false, label + ' accepted ' + incorrectOrder);
      }
    }
  }
});

test('open speaking begins at the directions lesson level', () => {
  const level = units.find(unit => unit.id === 'directions').level;
  const before = createSkillRound('speaking', makeCourse(level - 1), 'uz', 'en', true);
  const at = createSkillRound('speaking', makeCourse(level), 'uz', 'en', true);
  assert.ok(before.tasks.every(task => !task.openEnded));
  assert.equal(at.tasks.filter(task => task.openEnded).length, 2);
});

test('higher-level checks cannot be recorded before their level is unlocked', () => {
  const course = newCourse();
  const future = createSkillRound('writing', makeCourse(4), 'uz', 'tr', true);
  assert.throws(() => recordSkillRound(course, future, future.tasks.map(() => ({
    attempted: true, scorable: false, referenceMatch: false
  }))));
  assert.equal(course.skills, undefined);
});

test('reference comparison ignores punctuation but does not silently reject Turkish I or Arabic short vowels', () => {
  assert.equal(matchesReference(' Merhaba, dünya! ', 'merhaba dünya', 'tr'), true);
  assert.equal(matchesReference('İSTANBUL', 'istanbul', 'tr'), true);
  assert.equal(matchesReference('مَرْحَبًا!', 'مرحبا', 'ar'), true);
  assert.equal(matchesReference('Good evening', 'Good morning', 'en'), false);
  assert.equal(matchesReference(' ', 'Hello', 'en'), false);
});

test('reference comparison normalizes Russian yo/ye, Arabic orthography and digits, both Uzbek spellings, and numerals', () => {
  assert.equal(matchesReference('Все хорошо', 'Всё хорошо.', 'ru'), true);
  assert.equal(matchesReference('إلى مدرسة ٣', 'الى مدرسه 3', 'ar'), true);
  assert.equal(matchesReference('مـرحـبـاً', 'مرحبا', 'ar'), true);
  // Aytim's Uzbek is in the 2026 alphabet; learners and recognizers may still use the
  // earlier spelling, with any apostrophe glyph.
  assert.equal(matchesReference("O'zbekiston san'ati", 'Özbekiston san’ati', 'uz'), true);
  assert.equal(matchesReference('Oʻzbekiston sanʼati', 'Özbekiston san’ati', 'uz'), true);
  assert.equal(matchesReference('özbekiston san’ati', 'Özbekiston san’ati', 'uz'), true);
  assert.equal(matchesReference("Yo'lak daraxtlar orasidan o'tadi.", 'Yölak daraxtlar orasidan ötadi.', 'uz'), true);
  assert.equal(matchesReference('Yoʻlak daraxtlar orasidan oʻtadi.', 'Yölak daraxtlar orasidan ötadi.', 'uz'), true);
  assert.equal(matchesReference('Yölak daraxtlar orasidan otadi.', 'Yölak daraxtlar orasidan ötadi.', 'uz'), false);
  assert.equal(matchesReference("To'g'riga yuring.", 'Töğriga yuring.', 'uz'), true);
  assert.equal(matchesReference('To‘griga yuring.', 'Töğriga yuring.', 'uz'), false);
  assert.equal(matchesReference('Men shu yerda yashayman', 'Men şu yerda yaşayman.', 'uz'), true);
  assert.equal(matchesReference('CHIROQNI OʻCHIRING', 'Çiroqni öçiring.', 'uz'), true);
  assert.equal(matchesReference('Men su yerda yasayman', 'Men şu yerda yaşayman.', 'uz'), false);
  assert.equal(matchesReference('Isʼhoq keldi', 'Is’hoq keldi.', 'uz'), true);
  assert.equal(matchesReference('sanat', 'san’at', 'uz'), false);
  assert.equal(matchesReference('4 ta olma', 'tört ta olma', 'uz'), true);
  assert.equal(matchesReference("to'rt ta olma", 'tört ta olma', 'uz'), true);
  assert.equal(matchesReference('besh', '5', 'uz'), true);
  assert.equal(matchesReference('4', 'tort', 'uz'), false);
  assert.equal(matchesReference('ön ikki daqiqa', '12 daqiqa', 'uz'), true);
  assert.equal(matchesReference("o'n besh", '15', 'uz'), true);
  assert.equal(matchesReference('qirq va töqson', '40 va 90', 'uz'), true);
  assert.equal(matchesReference('bir ming', '1,000', 'uz'), true);
  assert.equal(matchesReference('on iki dakika', '12 dakika', 'tr'), true);
  assert.equal(matchesReference('on beş ve kırk', '15 ve 40', 'tr'), true);
  assert.equal(matchesReference('yüz ve bin', '100 ve 1.000', 'tr'), true);
  assert.equal(matchesReference('اثنا عشر دقيقة', '12 دقيقة', 'ar'), true);
  assert.equal(matchesReference('خمسة عشر وأربعون', '15 و 40', 'ar'), true);
  assert.equal(matchesReference('مئة وألف', '100 و 1,000', 'ar'), true);
  assert.equal(matchesReference('3 apples', 'three apples', 'en'), true);
  assert.equal(matchesReference('one thousand', '1,000', 'en'), true);
  assert.equal(matchesReference('в 2 часа', 'в два часа', 'ru'), true);
  assert.equal(matchesReference('сорок и тысяча', '40 и 1000', 'ru'), true);
  assert.equal(matchesReference('vierzig und tausend', '40 und 1.000', 'de'), true);
});


test('practice and skill checks do not change level access or lesson completion', () => {
  const course = makeCourse(3);
  const originalBest = structuredClone(course.best);
  const skill = createSkillRound('writing', course, 'uz', 'tr', true, () => 0.29);
  const outcomes = skill.tasks.map((_, i) => ({
    attempted: true, scorable: true, referenceMatch: i < 3
  }));
  const result = recordSkillRound(course, skill, outcomes);
  assert.deepEqual(result, { completed: 5, matched: 3, scored: 5, total: 5 });
  assert.deepEqual(course.best, originalBest);
  assert.equal(accessibleLevel(course), 3);
  const snapshot = skillSnapshot(course, 'writing', 3);
  assert.equal(snapshot.attempts, 1);
  assert.equal(snapshot.best, 3);
  assert.equal(snapshot.scored, 5);
  assert.equal(snapshot.completed, 5);
  assert.equal(snapshot.practice, 0);
  const repeat = recordSkillRound(course, skill, skill.tasks.map(() => ({ attempted: true, scorable: true, referenceMatch: false })));
  assert.equal(repeat.matched, 0);
  assert.equal(skillSnapshot(course, 'writing', 3).best, 3);
  assert.equal(skillSnapshot(course, 'writing', 3).attempts, 2);
  recordSkillRound(course, { ...skill, assessment: false }, outcomes);
  assert.equal(skillSnapshot(course, 'writing', 3).practice, 1);
  assert.equal(accessibleLevel(course), 3);
});

test('skill practice tracks comparable best scores without grading speaking or revealed tasks', () => {
  const course = makeCourse(2);
  const writing = createSkillRound('writing', course, 'uz', 'en', false, () => 0.35);
  const answers = score => writing.tasks.map((_, index) => ({
    attempted: true, scorable: true, referenceMatch: index < score
  }));
  recordSkillRound(course, writing, answers(3));
  assert.equal(course.practiceBest['skill-writing'], 3);
  assert.equal(skillSnapshot(course, 'writing', 2).practiceBest, 3);
  recordSkillRound(course, writing, answers(1));
  assert.equal(course.practiceBest['skill-writing'], 3, 'best does not decrease');
  const unscored = answers(5);
  unscored[0] = { attempted: true, scorable: false, referenceMatch: false };
  recordSkillRound(course, writing, unscored);
  assert.equal(course.practiceBest['skill-writing'], 3, 'revealed answers cannot improve a best score');
  assert.equal(skillSnapshot(course, 'writing', 2).practice, 3);

  const listening = createSkillRound('listening', course, 'uz', 'en', false, () => 0.35);
  recordSkillRound(course, listening, listening.tasks.map(() => ({
    attempted: true, scorable: true, referenceMatch: false
  })));
  assert.equal(skillSnapshot(course, 'listening', 2).practiceBest, 0, 'fully scored zero is a real result');

  const speaking = createSkillRound('speaking', course, 'uz', 'en', false, () => 0.35);
  recordSkillRound(course, speaking, speaking.tasks.map(() => ({
    attempted: true, scorable: false, referenceMatch: false
  })));
  assert.equal(skillSnapshot(course, 'speaking', 2).practice, 1);
  assert.equal(skillSnapshot(course, 'speaking', 2).practiceBest, undefined);

  const saved = validateState({ base: 'uz', target: 'en', courses: { 'uz>en': course } });
  assert.deepEqual(saved.courses['uz>en'].practiceBest, course.practiceBest);
});

test('listening fallback is unscored and speaking stores participation, never a pronunciation score', () => {
  const course = newCourse();
  for (const kind of ['listening', 'speaking']) {
    const round = createSkillRound(kind, course, 'uz', 'de', true);
    const outcomes = round.tasks.map(() => ({ attempted: true, scorable: false, referenceMatch: false }));
    const result = recordSkillRound(course, round, outcomes);
    assert.equal(result.completed, 5);
    assert.equal(result.scored, 0);
    assert.equal(result.matched, 0);
    const snapshot = skillSnapshot(course, kind, 1);
    assert.equal(snapshot.completed, 5);
    assert.equal(snapshot.scored, 0);
  }
  assert.equal(course.practiceBest, undefined);
  assert.equal(accessibleLevel(course), 1);
});

test('skill results round trip through the Worker-compatible validated progress schema', () => {
  const current = makeCourse(4);
  const round = createSkillRound('listening', current, 'uz', 'en', true);
  recordSkillRound(current, round, round.tasks.map((_, index) => ({
    attempted: true, scorable: index < 4, referenceMatch: index < 2
  })));
  recordSkillRound(current, { ...round, skill: 'speaking', assessment: false },
    round.tasks.map(() => ({ attempted: true, scorable: false, referenceMatch: false })));
  const state = { base: 'uz', target: 'en', courses: { 'uz>en': current, 'uz>tr': newCourse() } };
  const restored = validateState(JSON.parse(JSON.stringify(state)));
  assert.deepEqual(restored.courses['uz>en'].skills, current.skills);
  assert.equal(restored.courses['uz>tr'].skills, undefined);
  assert.equal(skillSnapshot(restored.courses['uz>en'], 'listening', 4).best, 2);
  assert.equal(skillSnapshot(restored.courses['uz>en'], 'speaking', 4).practice, 1);
});

test('save validation rejects malformed or oversized skill results', () => {
  const state = skills => ({ base: 'uz', target: 'en', courses: { 'uz>en': { ...newCourse(), skills } } });
  assert.throws(() => validateState(state({ listening: { practice: -1, tests: {} } })));
  assert.throws(() => validateState(state({ unknown: { practice: 1, tests: {} } })));
  assert.throws(() => validateState(state({ writing: { practice: 1, tests: { 21: { attempts: 1, best: 0, total: 0, completed: 0 } } } })));
  assert.throws(() => validateState(state({ writing: { legacyTests: { 9: {} } } })));
  assert.throws(() => validateState(state({ writing: { tests: { '01': {} } } })));
  assert.throws(() => validateState(state({ speaking: { practice: 0, tests: { 1: { attempts: 1, best: 5, total: 0, completed: 5 } } } })));
});

test('every added skill control has a translation in all six interface languages', () => {
  assert.deepEqual(Object.keys(skillModes).sort(), ['listening', 'speaking', 'writing']);
  for (const code of codes) {
    for (const key of ['skillListening','skillWriting','skillSpeaking',
      'skillPracticeAction','skillTestAction','skillTasksCount','skillListenInstruction','skillWriteInstruction',
      'skillSpeakInstruction','skillNoAudio','skillPrivacy',
      'skillMicProblem','skillReference','skillNotExact','skillSummary','skillAgain']) {
      assert.ok(copy[code][key]?.trim(), code + ': ' + key);
    }
    assert.ok(languages[code].locale);
  }
});
