import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { codes, phrases, units } from '../dist/content.mjs';
import { words } from '../dist/words.mjs';
import { stories } from '../dist/stories.mjs';
import { lessonExchanges } from '../dist/dialogues.mjs';
import { newCourse, recordPractice, reviewQueue, searchText, seededRandom, sentencePunctuationClass } from '../dist/engine.mjs';
import { checkpointPassMark, path } from '../dist/journey.mjs';
import { checkpointQuestions } from '../dist/practice.mjs';
import { checkpointTransfer, checkpointTransferEntries } from '../dist/checkpoint-transfer.mjs';
import { buildListeningSceneQuestions, listeningScenes, listeningScenesByLevel } from '../dist/listening-scenes.mjs';
import { createSkillRound, guidedResponseLevel } from '../dist/skill-lab.mjs';
import { extraTileCount, makeWordBank, morphologicalContrastScore, tileWords, wordBankMatches } from '../dist/word-bank.mjs';
import { levelGrammarNotes, pairGrammarNotes, phraseGrammarHints } from '../dist/grammar-hints.mjs';
import { aidWords } from '../dist/reading-aid.mjs';
import { markRussianStress } from '../dist/russian-stress.mjs';
import { feminineForms } from '../dist/speaker-forms.mjs';
import { resolveAudio } from '../src/speech.mjs';

function unstressedRussianTokens(text, id) {
  return [...markRussianStress(text, id).matchAll(/[а-яё\u0301]+(?:-[а-яё\u0301]+)*/giu)]
    .map(([word]) => word)
    .filter(word => (word.match(/[аеёиоуыэюя]/giu) ?? []).length > 1 && !word.includes('\u0301'));
}

test('Stage 6.3: 20 multi-turn listening scenes cover Levels 1-20 with roles, voices, reading aids, stress, and balanced questions', () => {
  assert.equal(listeningScenes.length, 20);
  const levels = listeningScenes.map(scene => scene.level);
  assert.deepEqual(levels, Array.from({ length: 20 }, (_, i) => i + 1));
  const kinds = new Set(listeningScenes.map(scene => scene.kind));
  assert.deepEqual(kinds, new Set(['dialogue', 'announcement', 'voicemail']));
  assert.equal(listeningScenesByLevel(11).length, 1);

  const existingIds = new Set([
    ...phrases.map(e => e.id),
    ...words.map(e => e.id),
    ...stories.flatMap(s => [s.id, ...s.lines.map(l => l.id)]),
    ...checkpointTransferEntries.map(e => e.id)
  ]);
  const sceneIds = new Set();
  const unstressed = [];

  for (const scene of listeningScenes) {
    assert.ok(!existingIds.has(scene.id) && !sceneIds.has(scene.id), scene.id + ' unique');
    sceneIds.add(scene.id);
    for (const code of codes) {
      assert.ok(scene.title[code]?.trim(), scene.id + ' title ' + code);
      assert.ok(scene.description[code]?.trim(), scene.id + ' description ' + code);
    }
    assert.ok(scene.turns.length >= 2 && scene.turns.length <= 4, scene.id + ' turn count');
    for (const turn of scene.turns) {
      assert.ok(!existingIds.has(turn.id) && !sceneIds.has(turn.id), turn.id + ' unique');
      sceneIds.add(turn.id);
      assert.ok(['f', 'm'].includes(turn.voice), turn.id + ' voice');
      for (const code of codes) {
        assert.ok(turn.speaker[code]?.trim(), turn.id + ' speaker ' + code);
        assert.ok(turn.text[code]?.trim(), turn.id + ' text ' + code);
      }
      assert.ok(turn.romanization?.trim(), turn.id + ' romanization');
      assert.equal(aidWords(turn.romanization).length, aidWords(turn.text.ar).length, turn.id + ' Arabic alignment');
      for (const token of unstressedRussianTokens(turn.text.ru, turn.id)) unstressed.push(turn.id + ':' + token);
    }
    assert.equal(scene.questions.length, 2, scene.id + ' questions');
    assert.deepEqual(scene.questions.map(q => q.kind), ['detail', 'inference'], scene.id + ' kinds');
    scene.questions.forEach((question, qi) => {
      assert.equal(question.choices.length, 3, scene.id + ' Q' + qi + ' choices');
      const entries = [
        [scene.id + '-q' + qi + '-prompt', question.prompt],
        ...question.choices.map((choice, ci) => [scene.id + '-q' + qi + '-' + ci, choice])
      ];
      for (const [id, entry] of entries) {
        for (const code of codes) assert.ok(entry.text[code]?.trim(), id + ' ' + code);
        assert.ok(entry.romanization?.trim(), id + ' romanization');
        assert.equal(aidWords(entry.romanization).length, aidWords(entry.text.ar).length, id + ' Arabic alignment');
        for (const token of unstressedRussianTokens(entry.text.ru, id)) unstressed.push(id + ':' + token);
      }
      for (const code of codes) {
        const keys = question.choices.map(choice => searchText(choice.text[code]));
        assert.equal(new Set(keys).size, 3, scene.id + ' Q' + qi + ' distinct ' + code);
      }
    });
  }
  assert.deepEqual(unstressed, [], 'zero unstressed Russian tokens in listening scenes');

  // Option-length balance: no language should have the longest option correct in > 55% of questions.
  for (const code of codes) {
    let longest = 0;
    for (const scene of listeningScenes) for (const q of scene.questions) {
      const lengths = q.choices.map(choice => choice.text[code].length);
      const max = Math.max(...lengths);
      if (lengths[0] === max && lengths.filter(len => len === max).length === 1) longest++;
    }
    assert.ok(longest / 40 <= 0.55, code + ' longest-correct ratio ' + (longest / 40));
  }
});

test('Stage 6.3: buildListeningSceneQuestions follows Stage 4.3 quiz-language bands and scenes stay excluded from speech.mjs and UI', () => {
  for (const scene of listeningScenes) {
    for (const base of ['uz', 'en']) {
      const target = base === 'uz' ? 'de' : 'ar';
      const questions = buildListeningSceneQuestions(scene, base, target, seededRandom(scene.level));
      assert.equal(questions.length, 2);
      questions.forEach((question, index) => {
        const expectedLang = scene.level >= 13 || (scene.level >= 8 && index >= 1) ? target : base;
        assert.equal(question.task, 'listening-scene');
        assert.equal(question.from, expectedLang, scene.id + ' Q' + index);
        assert.equal(question.to, expectedLang, scene.id + ' Q' + index);
        assert.equal(question.options.length, 3);
        assert.ok(question.options.includes(question.entry));
      });
    }
    // Explicit audio boundary: listening-scenes turns must NOT be exposed in src/speech.mjs.
    for (const turn of scene.turns) {
      assert.throws(() => resolveAudio(turn.id, 'en', turn.voice), { status: 404 });
    }
  }
  const appSource = readFileSync(new URL('../dist/app.mjs', import.meta.url), 'utf8');
  const speechSource = readFileSync(new URL('../src/speech.mjs', import.meta.url), 'utf8');
  assert.doesNotMatch(appSource, /listening-scenes\.mjs/);
  assert.doesNotMatch(speechSource, /listening-scenes\.mjs/);
});

test('Stage 6.1: checkpoint transfer pool provides 80 unseen level-aligned items and integrates cleanly into Daraja testi', () => {
  assert.equal(checkpointTransferEntries.length, 80);
  const lessonKeys = Object.fromEntries(codes.map(code => [code, new Set(phrases.map(p => searchText(p.text[code])))]));
  const unstressed = [];

  for (let level = 1; level <= 20; level++) {
    const pool = checkpointTransfer[level];
    assert.equal(pool.length, 4, 'Level ' + level + ' transfer pool size');
    for (const entry of pool) {
      assert.equal(entry.level, level);
      assert.equal(entry.transfer, true);
      assert.ok(entry.romanization?.trim(), entry.id + ' romanization');
      assert.equal(aidWords(entry.romanization).length, aidWords(entry.text.ar).length, entry.id + ' Arabic alignment');
      for (const code of codes) {
        assert.ok(entry.text[code]?.trim(), entry.id + ' ' + code);
        assert.equal(sentencePunctuationClass(entry.text[code]), 'period', entry.id + ' ' + code);
        assert.equal(lessonKeys[code].has(searchText(entry.text[code])), false, entry.id + ' unseen in lessons ' + code);
        assert.equal(resolveAudio(entry.id, code, 'm').text, entry.text[code]);
        assert.equal(resolveAudio(entry.id, code, 'f').text, feminineForms[entry.id]?.[code] ?? entry.text[code]);
      }
      for (const token of unstressedRussianTokens(entry.text.ru, entry.id)) unstressed.push(entry.id + ':' + token);
      if (feminineForms[entry.id]?.ru) {
        for (const token of unstressedRussianTokens(feminineForms[entry.id].ru, entry.id)) {
          unstressed.push(entry.id + ':f:' + token);
        }
      }
      if (feminineForms[entry.id]?.ar) {
        assert.equal(aidWords(feminineForms[entry.id].ar).length, aidWords(feminineForms[entry.id].romanization).length,
          entry.id + ' feminine Arabic aid alignment');
      }
    }

    const questions = checkpointQuestions(level, 'uz', 'en', seededRandom(level + 100));
    assert.equal(questions.length, 12);
    assert.equal(checkpointPassMark, 10);
    const transferQuestions = questions.filter(q => q.transfer);
    assert.equal(transferQuestions.length, 2, 'Level ' + level + ' has 2 unseen transfer items');
    assert.deepEqual(new Set(transferQuestions.map(q => q.from)), new Set(['uz', 'en']));
    for (const q of transferQuestions) {
      assert.equal(q.options.length, 4);
      assert.ok(q.options.every(opt => pool.includes(opt)), 'transfer distractors come strictly from same-level transfer pool');
    }
  }
  assert.deepEqual(unstressed, [], 'zero unstressed Russian tokens in checkpoint transfer entries');

  // Missed transfer item enters spaced repetition cleanly and browser audioEntries includes transfer items.
  const course = newCourse();
  course.journey = { level: 11, evidence: {}, recent: {}, lastActivity: null };
  recordPractice(course, [{ id: 'transfer-11-1', correct: false }], 1000);
  assert.equal(reviewQueue(course, false, 1001)[0]?.id, 'transfer-11-1');
  const appSource = readFileSync(new URL('../dist/app.mjs', import.meta.url), 'utf8');
  assert.match(appSource, /audioEntries\s*=\s*new Map\(\[\.\.\.reviewable,\s*\.\.\.checkpointTransferEntries/);
});

test('Stage 6.2: Level 8+ word banks prioritize morphological minimal-pair distractors and writing alternates guided task: respond', () => {
  // Morphological contrast scorer ranks shared-stem inflections and function-word pairs above unrelated nouns.
  assert.equal(morphologicalContrastScore('kitobda', ['kitobni', 'öqiyman'], 'uz'), 3);
  assert.equal(morphologicalContrastScore('kitap', ['kitabı', 'okuyorum'], 'tr'), 3);
  assert.equal(morphologicalContrastScore('перевода', ['перевод', 'готов'], 'ru'), 3);
  assert.equal(morphologicalContrastScore('den', ['der', 'Tisch', 'ist', 'neu'], 'de'), 2);
  assert.equal(morphologicalContrastScore('from', ['go', 'to', 'the', 'station'], 'en'), 2);
  assert.equal(morphologicalContrastScore('على', ['في', 'الطابق', 'الثاني'], 'ar'), 2);
  assert.equal(morphologicalContrastScore('banan', ['kitobni', 'öqiyman'], 'uz'), 0);

  // At Level 8+, makeWordBank with levelPool picks contrasting morphological distractors over unrelated words.
  const l14Step = path[13];
  const rentEntry = l14Step.units[0].phrases[0];
  const bankDe = makeWordBank(rentEntry, 'de', seededRandom(7), l14Step.units[0].phrases, { levelPool: l14Step.phrases });
  const expectedWordsDe = bankDe.expected.map(t => t.text);
  const extrasDe = bankDe.tray.filter(t => t.id.startsWith('x'));
  assert.equal(extrasDe.length, extraTileCount);
  assert.ok(extrasDe.some(tile => morphologicalContrastScore(tile.text, expectedWordsDe, 'de') >= 2),
    'expected Level 8+ German morphological distractor, got: ' + extrasDe.map(t => t.text).join(', '));

  // Guided prompt-response writing (task: 'respond') stays off below Level 8 and alternates at Level 8+.
  assert.equal(guidedResponseLevel, 8);
  const c7 = newCourse();
  c7.journey = { level: 7, evidence: {}, recent: {}, lastActivity: null };
  const r7 = createSkillRound('writing', c7, 'uz', 'en', true, seededRandom(5));
  assert.equal(r7.tasks.filter(t => t.task === 'respond').length, 0);

  for (const level of [8, 12, 16, 20]) {
    const course = newCourse();
    course.journey = { level, evidence: {}, recent: {}, lastActivity: null };
    const round = createSkillRound('writing', course, 'uz', 'de', true, seededRandom(level));
    assert.equal(round.tasks.length, 5);
    const responds = round.tasks.filter(t => t.task === 'respond');
    const writes = round.tasks.filter(t => t.task === 'write');
    assert.equal(responds.length, 2, 'Level ' + level + ' has 2 respond tasks');
    assert.equal(writes.length, 3, 'Level ' + level + ' has 3 write tasks');
    for (const task of responds) {
      const unit = units.find(u => u.id === task.unitId);
      const exchanges = lessonExchanges(unit);
      assert.ok(exchanges.some(ex => ex.cue.id === task.cue.id && ex.reply.id === task.entry.id));
      assert.equal(wordBankMatches(task.wordBank, task.wordBank.expected.map(t => t.id)), true);
      assert.equal(task.wordBank.tray.length, task.wordBank.expected.length + extraTileCount);
    }
  }

  // Reviewed alternative word order on a dialogue-* reply works cleanly.
  const dirUnit = units.find(u => u.id === 'directions');
  const dirReply = lessonExchanges(dirUnit)[0].reply;
  const replyBank = makeWordBank(dirReply, 'de', seededRandom(3), dirUnit.phrases);
  const remaining = [...replyBank.expected];
  const altIds = tileWords('Nein, es sind zu Fuß ungefähr fünf Minuten.', 'de')
    .map(word => remaining.splice(remaining.findIndex(tile => tile.text === word), 1)[0].id);
  assert.equal(wordBankMatches(replyBank, altIds), true);
  assert.equal(wordBankMatches(replyBank, altIds, { allowAlternatives: false }), false);
});

test('Stage 6.4: hidden grammar hints cover all 20 levels (including phrase hints) and 30 pairs while staying hidden in UI', () => {
  assert.equal(Object.keys(pairGrammarNotes).length, 30);
  for (const code of codes) assert.equal(Object.keys(levelGrammarNotes[code]).length, 20);
  const byPhraseId = new Map(phrases.map(p => [p.id, p]));
  const coveredLevels = new Set(Object.keys(phraseGrammarHints).map(id => byPhraseId.get(id)?.level));
  assert.equal(coveredLevels.size, 20, 'phraseGrammarHints covers all 20 levels');
  const appSource = readFileSync(new URL('../dist/app.mjs', import.meta.url), 'utf8');
  assert.doesNotMatch(appSource, /grammar-hints\.mjs/);
});
