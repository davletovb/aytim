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
import { reviewedRespondReplyIds } from '../dist/word-orders.mjs';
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

  const masculineOnly = {
    ru: new Set(['Студент', 'Покупатель', 'Одногруппник', 'Друг', 'Официант', 'Пациент', 'Продавец', 'Садовник']),
    ar: new Set(['الطالب', 'الزبون', 'المذيع', 'الزميل', 'المنسّق', 'الصديق', 'النادل', 'المريض', 'البائع', 'الفنّيّ', 'البستانيّ', 'الزميل أ', 'قائد المشروع', 'الباحث', 'مدير المالية']),
    de: new Set(['Student', 'Kunde', 'Mitschüler', 'Koordinator', 'Freund', 'Kellner', 'Patient', 'Verkäufer', 'Techniker', 'Gärtner', 'Kollege A', 'Projektleiter', 'Forscher', 'Finanzleiter'])
  };
  const feminineOnly = {
    ru: new Set(['Студентка', 'Покупательница', 'Старшая сестра', 'Подруга', 'Гостья', 'Соседка']),
    ar: new Set(['المعلّمة', 'الطالبة', 'المذيعة', 'الأخت الكبرى', 'الصديقة', 'الزبونة', 'الخبّازة', 'الضيفة', 'الصيدلانية', 'موظّفة البوّابة', 'الجارة', 'الزميلة ب', 'المحلّلة', 'المديرة', 'مديرة التشغيل']),
    de: new Set(['Lehrerin', 'Studentin', 'Kundin', 'Ältere Schwester', 'Freundin', 'Bäckerin', 'Apothekerin', 'Gate-Mitarbeiterin', 'Nachbarin', 'Kollegin B', 'Analystin', 'Managerin', 'Betriebsleiterin'])
  };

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
      for (const code of ['ru', 'ar', 'de']) {
        if (turn.voice === 'f') {
          assert.equal(masculineOnly[code].has(turn.speaker[code]), false,
            turn.id + ' female voice uses masculine role ' + turn.speaker[code]);
        } else {
          assert.equal(feminineOnly[code].has(turn.speaker[code]), false,
            turn.id + ' male voice uses feminine role ' + turn.speaker[code]);
        }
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
  assert.match(markRussianStress('круассаны только из печи.', 'scene-bakery-order-t2'), /пе\u0301чи/,
    'genitive singular из пе́чи carries stem stress');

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
  const wordSet = text => new Set(String(text).toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(w => w.length > 1));
  const lessonWordSets = Object.fromEntries(codes.map(code => [code, phrases.map(p => ({ id: p.id, set: wordSet(p.text[code]) }))]));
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
        const entryWords = wordSet(entry.text[code]);
        for (const lesson of lessonWordSets[code]) {
          let overlap = 0;
          for (const token of entryWords) if (lesson.set.has(token)) overlap++;
          const jaccard = overlap / (entryWords.size + lesson.set.size - overlap);
          assert.ok(jaccard < 0.70,
            `${entry.id} (${code}) is too close to ${lesson.id} (Jaccard ${jaccard.toFixed(2)})`);
        }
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

  // Unrelated short-prefix/root coincidences must score 0, never 3.
  assert.equal(morphologicalContrastScore('there', ['the', 'room', 'is', 'quiet'], 'en'), 0);
  assert.equal(morphologicalContrastScore('wir', ['wird', 'morgen', 'offen', 'sein'], 'de'), 0);
  assert.equal(morphologicalContrastScore('gerade', ['ich', 'komme', 'gern'], 'de'), 0);
  assert.equal(morphologicalContrastScore('Gerät', ['ich', 'komme', 'gern'], 'de'), 0);
  assert.equal(morphologicalContrastScore('sich', ['das', 'ist', 'sicher'], 'de'), 0);
  assert.equal(morphologicalContrastScore('Sicht', ['das', 'ist', 'sicher'], 'de'), 0);
  assert.equal(morphologicalContrastScore('почту', ['почти', 'готово'], 'ru'), 0);
  assert.equal(morphologicalContrastScore('другим', ['мой', 'друг', 'пришёл'], 'ru'), 0);
  assert.equal(morphologicalContrastScore('ortak', ['sorun', 'ortaya', 'çıktı'], 'tr'), 0);
  assert.equal(morphologicalContrastScore('sonu', ['bu', 'sonuç', 'net'], 'tr'), 0);
  assert.equal(morphologicalContrastScore('تغيّر', ['المنتج', 'غير', 'متوفّر'], 'ar'), 0);
  assert.equal(morphologicalContrastScore('تقبّل', ['قبل', 'أن', 'نبدأ'], 'ar'), 0);
  assert.equal(morphologicalContrastScore('تأخّر', ['الجانب', 'الآخر'], 'ar'), 0);
  assert.equal(morphologicalContrastScore('واعدة', ['ماذا', 'لو', 'أعدنا', 'تشغيل'], 'ar'), 0);
  assert.equal(morphologicalContrastScore('سأُبقي', ['النسخة', 'السابقة'], 'ar'), 0);
  assert.equal(morphologicalContrastScore('تحدّثني', ['المشكلة', 'تحدث', 'مجدّدًا'], 'ar'), 0);
  assert.equal(morphologicalContrastScore('تحدث', ['هل', 'يمكنك', 'أن', 'تحدّثني'], 'ar'), 0);

  // Interchangeable polite modals, valid substitutes, and Arabic 2sg/2pl or optional prefix pairs must be excluded (-1).
  assert.equal(morphologicalContrastScore('can', ['could', 'I', 'have', 'a', 'room'], 'en'), -1);
  assert.equal(morphologicalContrastScore('may', ['can', 'I', 'leave', 'a', 'message'], 'en'), -1);
  assert.equal(morphologicalContrastScore('agreed', ['I', 'could', 'support', 'that', 'if', 'we', 'agree'], 'en'), -1);
  assert.equal(morphologicalContrastScore('können', ['könnten', 'Sie', 'mir', 'helfen'], 'de'), -1);
  assert.equal(morphologicalContrastScore('можно', ['да', 'можете', 'оплатить', 'картой'], 'ru'), -1);
  assert.equal(morphologicalContrastScore('lazım', ['bunu', 'yapmak', 'gerek'], 'tr'), -1);
  assert.equal(morphologicalContrastScore('olurdu', ['nasıl', 'olur'], 'tr'), -1);
  assert.equal(morphologicalContrastScore('رأيك', ['ما', 'رأيكم', 'أن', 'نبدأ'], 'ar'), -1);
  assert.equal(morphologicalContrastScore('يمكنك', ['هل', 'يمكنكم', 'إلغاء'], 'ar'), -1);
  assert.equal(morphologicalContrastScore('يمكنكم', ['هل', 'يمكنك', 'شرح'], 'ar'), -1);
  assert.equal(morphologicalContrastScore('أطلب', ['إذا', 'لم', 'يكن', 'متاحًا', 'فأطلب', 'استرداد'], 'ar'), -1);
  assert.equal(morphologicalContrastScore('نلتقي', ['إذًا', 'لنلتقِ', 'في', 'الساعة', 'العاشرة'], 'ar'), -1);
  assert.equal(morphologicalContrastScore('يمكننا', ['إذا', 'كانت', 'واعدة', 'فيمكننا', 'توسيعه'], 'ar'), -1);

  // Verify across 50 seeds that Level 8+ banks never offer interchangeable modal or valid-substitution distractors.
  const modalChecks = [
    ['hotel-6', 'en', ['can']],
    ['neighborhood-life-3', 'de', ['können']],
    ['post-office-4', 'de', ['können']],
    ['phone-call-3', 'en', ['could', 'may']],
    ['dialogue-paying-for-things-1', 'ru', ['можно']],
    ['dialogue-library-visit-1', 'ru', ['можно']],
    ['decisions-4', 'en', ['agreed']],
    ['technical-troubleshooting-2', 'tr', ['olurdu']],
    ['decisions-3', 'tr', ['olurdu']],
    ['decisions-3', 'ar', ['رأيك']],
    ['banking-and-bills-4', 'ar', ['يمكنك']],
    ['neighborhood-life-3', 'ar', ['يمكنكم']],
    ['work-3', 'ar', ['يمكنكم']],
    ['formal-requests-4', 'ar', ['أطلب']],
    ['changing-plans-5', 'ar', ['نلتقي']],
    ['decisions-6', 'ar', ['يمكننا']]
  ];
  for (const [id, lang, banned] of modalChecks) {
    let entry, unit;
    for (const u of units) {
      entry = u.phrases.find(p => p.id === id) ?? lessonExchanges(u).map(e => e.reply).find(r => r.id === id);
      if (entry) { unit = u; break; }
    }
    const step = path[unit.level - 1];
    for (let seed = 1; seed <= 50; seed++) {
      const bank = makeWordBank(entry, lang, seededRandom(seed), unit.phrases, { levelPool: step.phrases });
      const extras = bank.tray.filter(t => t.id.startsWith('x')).map(t => t.text.toLowerCase());
      for (const word of banned) {
        assert.equal(extras.includes(word), false, `${id} (${lang}) seed ${seed} offered interchangeable "${word}"`);
      }
    }
  }

  // At Level 8+, makeWordBank with levelPool picks contrasting morphological distractors over unrelated words.
  const l14Step = path[13];
  const rentEntry = l14Step.units[0].phrases[0];
  const bankDe = makeWordBank(rentEntry, 'de', seededRandom(7), l14Step.units[0].phrases, { levelPool: l14Step.phrases });
  const expectedWordsDe = bankDe.expected.map(t => t.text);
  const extrasDe = bankDe.tray.filter(t => t.id.startsWith('x'));
  assert.equal(extrasDe.length, extraTileCount);
  assert.ok(extrasDe.some(tile => morphologicalContrastScore(tile.text, expectedWordsDe, 'de') >= 2),
    'expected Level 8+ German morphological distractor, got: ' + extrasDe.map(t => t.text).join(', '));

  // Guided prompt-response writing (task: 'respond') stays off below Level 8 and alternates reviewed replies at Level 8+.
  assert.equal(guidedResponseLevel, 8);
  for (const unit of units.filter(u => u.level >= guidedResponseLevel)) {
    const reviewedExchanges = lessonExchanges(unit).filter(({ reply }) => reviewedRespondReplyIds.has(reply.id));
    assert.ok(reviewedExchanges.length >= 1, unit.id + ' has at least one reviewed respond exchange');
  }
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
      assert.ok(reviewedRespondReplyIds.has(task.entry.id), task.entry.id + ' is reviewed');
      assert.ok(exchanges.some(ex => ex.cue.id === task.cue.id && ex.reply.id === task.entry.id));
      assert.equal(wordBankMatches(task.wordBank, task.wordBank.expected.map(t => t.id)), true);
      assert.equal(task.wordBank.tray.length, task.wordBank.expected.length + extraTileCount);
    }
  }

  // Reviewed alternative word orders on Level 8+ respond replies are accepted; awkward/ambiguous orders are rejected.
  const allReplyById = new Map(units.flatMap(u => [...u.phrases, ...lessonExchanges(u).map(e => e.reply)]).map(e => [e.id, e]));
  const idsFor = (bank, sentence, lang) => {
    const remaining = [...bank.expected];
    return tileWords(sentence, lang).map(word => remaining.splice(remaining.findIndex(tile => tile.text === word), 1)[0].id);
  };
  const naturalReplyOrders = [
    ['dialogue-directions-1', 'de', 'Nein, es sind zu Fuß ungefähr fünf Minuten.'],
    ['dialogue-library-visit-1', 'de', 'Ja, in zwei Wochen können Sie es zurückgeben.'],
    ['dialogue-library-visit-1', 'ru', 'Да, через две недели можете вернуть.'],
    ['dialogue-airport-help-1', 'de', 'Morgen früh startet der nächste Flug mit freien Plätzen.'],
    ['dialogue-airport-help-1', 'ru', 'Завтра утром вылетает ближайший рейс со свободными местами.'],
    ['dialogue-airport-help-1', 'tr', 'Yarın sabah yer olan ilk uçuş kalkıyor.'],
    ['dialogue-airport-help-1', 'uz', 'Ertaga ertalab böş örinlari bor keyingi reys uçadi.'],
    ['dialogue-travel-1', 'de', 'Das tut mir leid. Um neun fährt der nächste Zug.'],
    ['changing-plans-5', 'en', 'Let us meet at ten then.'],
    ['changing-plans-5', 'de', 'Wir treffen uns dann um zehn.'],
    ['changing-plans-5', 'de', 'Treffen wir uns dann um zehn.'],
    ['invitations-and-replies-2', 'ru', 'Конечно, приду завтра.'],
    ['renting-an-apartment-2', 'ru', 'Вода включена, но отдельно оплачивается электричество.'],
    ['dialogue-shopping-1', 'tr', 'Depoya sizin için bakayım.'],
    ['dialogue-instructions-1', 'ar', 'بالتأكيد، سأشرح ذلك لك خطوةً بخطوة.'],
    ['dialogue-short-update-1', 'ru', 'Конечно, я внесу в повестку дня ваше сообщение.'],
    ['dialogue-short-update-1', 'uz', 'Albatta, kun tartibiga xabaringizni qöşib qöyaman.'],
    ['dialogue-reflection-1', 'ru', 'Ежедневная небольшая практика в этом действительно помогает.'],
    ['doctor-visit-2', 'de', 'Seit drei Tagen fühle ich mich unwohl.'],
    ['doctor-visit-2', 'tr', 'Kendimi üç gündür iyi hissetmiyorum.'],
    ['doctor-visit-2', 'ar', 'منذ ثلاثة أيّام أشعر بالتوعّك.'],
    ['opinions-2', 'de', 'Ich stimme Ihnen da zu.'],
    ['opinions-2', 'ru', 'Я в этом с вами согласен.'],
    ['opinions-2', 'ru', 'В этом я согласен с вами.'],
    ['opinions-2', 'tr', 'Size bu konuda katılıyorum.'],
    ['invitations-and-replies-4', 'ru', 'Спасибо за приглашение, но я работаю в субботу.'],
    ['banking-and-bills-3', 'ru', 'Вчера перевод был проведён, поэтому остаток уже обновился.'],
    ['banking-and-bills-3', 'ar', 'أمس تمّ التحويل، ولذلك جرى تحديث الرصيد بالفعل.'],
    ['meeting-summary-3', 'tr', 'Kontrol ettikten sonra herkese güncellenmiş listeyi göndereceğim.'],
    ['diplomatic-disagreement-4', 'en', 'Rather than ruling out the idea, could we test it on a smaller scale first?'],
    ['diplomatic-disagreement-4', 'en', 'Rather than ruling the idea out, could we first test it on a smaller scale?'],
    ['diplomatic-disagreement-4', 'en', 'Rather than ruling out the idea, could we first test it on a smaller scale?'],
    ['dialogue-formal-requests-1', 'en', 'Currently, the item is out of stock.'],
    ['phone-call-3', 'ru', 'Можно ей оставить сообщение?']
  ];
  for (const [id, lang, alt] of naturalReplyOrders) {
    const reply = allReplyById.get(id);
    const bank = makeWordBank(reply, lang, seededRandom(3));
    const altIds = idsFor(bank, alt, lang);
    assert.equal(wordBankMatches(bank, altIds), true, id + ' (' + lang + ') accepts ' + alt);
    assert.equal(wordBankMatches(bank, altIds, { allowAlternatives: false }), false, id + ' (' + lang + ') differs from canonical');
  }
  const opinionsFem = { ...allReplyById.get('opinions-2'), text: { ...allReplyById.get('opinions-2').text, ru: feminineForms['opinions-2'].ru } };
  const opinionsFemBank = makeWordBank(opinionsFem, 'ru', seededRandom(3));
  for (const alt of ['Я в этом с вами согласна.', 'В этом я согласна с вами.']) {
    assert.equal(wordBankMatches(opinionsFemBank, idsFor(opinionsFemBank, alt, 'ru')), true, 'opinions-2 (ru fem) accepts ' + alt);
  }
  const phoneBankRu = makeWordBank(allReplyById.get('phone-call-3'), 'ru', seededRandom(3));
  assert.equal(
    wordBankMatches(phoneBankRu, idsFor(phoneBankRu, 'Ей можно оставить сообщение?', 'ru')),
    false,
    'phone-call-3 (ru) rejects ambiguous "Ей можно оставить сообщение?"'
  );
  const compareBank = makeWordBank(allReplyById.get('dialogue-compare-1'), 'ar', seededRandom(3));
  assert.equal(
    wordBankMatches(compareBank, idsFor(compareBank, 'لاخترت الحافلة لأنّها أرخص لو كان لديّ وقت أطول.', 'ar')),
    false,
    'dialogue-compare-1 (ar) rejects awkward postposed لو clause'
  );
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
