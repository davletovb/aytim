import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { codes, phrases, units } from '../dist/content.mjs';
import { words } from '../dist/words.mjs';
import { stories } from '../dist/stories.mjs';
import { lessonExchanges } from '../dist/dialogues.mjs';
import { newCourse, recordPractice, reviewQueue, searchText, seededRandom, sentencePunctuationClass } from '../dist/engine.mjs';
import { checkpointPassMark, lessonUnlocked, nextActivity, path } from '../dist/journey.mjs';
import { checkpointQuestions, mixedQuestions } from '../dist/practice.mjs';
import { validateState } from '../dist/progress-data.mjs';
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

  // Transfer items use taught words and connectives up to each item's level in all 6 languages
  // (allowing grammatical inflection only; zero connectives skipped).
  const normLang = (text, lang) => {
    let t = String(text).normalize('NFC');
    t = lang === 'tr' ? t.toLocaleLowerCase('tr') : t.toLowerCase();
    if (lang === 'ar') t = t.replace(/[\u0640\u064B-\u065F\u0670]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي');
    if (lang === 'ru') t = t.replace(/\u0301/g, '').replace(/ё/g, 'е');
    return t;
  };
  const langTokens = (text, lang) => {
    const n = normLang(text, lang);
    if (lang === 'uz' || lang === 'tr') {
      return [...n.matchAll(/[\p{L}]+(?:[’ʻʼ'][\p{L}]+)*/gu)].map(m => m[0].replace(/[ʻʼ']/g, '’'));
    }
    return [...n.replace(/[’ʻʼ']/g, ' ').matchAll(/[\p{L}]+/gu)].map(m => m[0]);
  };
  const irregInflections = {
    en: {
      going: 'go', got: 'get', gotten: 'get', paid: 'pay', sent: 'send', broke: 'break', broken: 'break',
      bought: 'buy', left: 'leave', made: 'make', took: 'take', taken: 'take', came: 'come', went: 'go',
      gone: 'go', knew: 'know', known: 'know', kept: 'keep', met: 'meet', wrote: 'write', written: 'write',
      brought: 'bring', felt: 'feel', told: 'tell', found: 'find', heard: 'hear', began: 'begin',
      begun: 'begin', spoke: 'speak', spoken: 'speak', ran: 'run', sat: 'sit', stood: 'stand', held: 'hold',
      gave: 'give', given: 'give', saw: 'see', seen: 'see', ate: 'eat', eaten: 'eat', drank: 'drink',
      drunk: 'drink', grew: 'grow', grown: 'grow', lost: 'lose', chose: 'choose', chosen: 'choose',
      spent: 'spend', said: 'say', better: 'good', best: 'good', worse: 'bad', worst: 'bad',
      more: 'much', most: 'much', less: 'little', least: 'little', children: 'child', people: 'person',
      earlier: 'early', easier: 'easy', busier: 'busy', friendlier: 'friendly', sunnier: 'sunny',
      quieter: 'quiet', healthier: 'healthy', happier: 'happy', heavier: 'heavy', cheaper: 'cheap',
      faster: 'fast', slower: 'slow', smaller: 'small', larger: 'large', closer: 'close', safer: 'safe',
      fresher: 'fresh', simpler: 'simple', clearer: 'clear', warmer: 'warm', cooler: 'cool', shorter: 'short',
      longer: 'long', higher: 'high', lower: 'low', older: 'old', newer: 'new', stronger: 'strong',
      later: 'late', sooner: 'soon', fell: 'fall', fallen: 'fall', built: 'build', caught: 'catch',
      taught: 'teach', thought: 'think', understood: 'understand', forgot: 'forget', forgotten: 'forget',
      wore: 'wear', worn: 'wear', drove: 'drive', driven: 'drive', slept: 'sleep', won: 'win', meant: 'mean',
      led: 'lead', drew: 'draw', drawn: 'draw', proven: 'prove', proved: 'prove', shown: 'show',
      been: 'be', was: 'be', were: 'be', am: 'be', is: 'be', are: 'be', has: 'have', had: 'have', does: 'do', did: 'do',
      freely: 'free', quickly: 'quick', slowly: 'slow', clearly: 'clear', quietly: 'quiet',
      separately: 'separate', directly: 'direct', monthly: 'month', daily: 'day', weekly: 'week',
      isn: 'is', aren: 'are', wasn: 'was', weren: 'were', don: 'do', doesn: 'does', didn: 'did', won: 'will',
      wouldn: 'would', couldn: 'could', shouldn: 'should', haven: 'have', hasn: 'has', ll: 'will', ve: 'have', re: 'are', m: 'am', d: 'would', s: 'is', t: 'not'
    },
    de: {
      bin: 'sein', bist: 'sein', ist: 'sein', sind: 'sein', seid: 'sein', war: 'sein', waren: 'sein', gewesen: 'sein',
      habe: 'haben', hast: 'haben', hat: 'haben', hatten: 'haben', hatte: 'haben', wird: 'werden', werden: 'werden', wurde: 'werden', wurden: 'werden',
      kann: 'können', kannst: 'können', können: 'können', könnte: 'können', könnten: 'können', muss: 'müssen', musst: 'müssen', müssen: 'müssen', musste: 'müssen',
      will: 'wollen', soll: 'sollen', sollte: 'sollen', sollten: 'sollen', darf: 'dürfen', möchte: 'mögen', mag: 'mögen',
      gehe: 'gehen', geht: 'gehen', ging: 'gehen', gegangen: 'gehen', komme: 'kommen', kommt: 'kommen', kam: 'kommen', kamen: 'kommen', gekommen: 'kommen',
      nehme: 'nehmen', nimmt: 'nehmen', nahmen: 'nehmen', genommen: 'nehmen', gebe: 'geben', gibt: 'geben', gab: 'geben', gegeben: 'geben',
      sehe: 'sehen', sieht: 'sehen', sah: 'sehen', gesehen: 'sehen', lese: 'lesen', liest: 'lesen', las: 'lesen', gelesen: 'lesen',
      esse: 'essen', isst: 'essen', aß: 'essen', gegessen: 'essen', trinke: 'trinken', trinkt: 'trinken', trank: 'trinken', getrunken: 'trinken',
      fahre: 'fahren', fährt: 'fahren', fuhren: 'fahren', fuhr: 'fahren', gefahren: 'fahren', bleibe: 'bleiben', bleibt: 'bleiben', blieb: 'bleiben', blieben: 'bleiben', geblieben: 'bleiben',
      spreche: 'sprechen', spricht: 'sprechen', sprach: 'sprechen', gesprochen: 'sprechen', helfe: 'helfen', hilft: 'helfen', half: 'helfen', geholfen: 'helfen',
      finde: 'finden', findet: 'finden', fand: 'finden', gefunden: 'finden', stehe: 'stehen', steht: 'stehen', stand: 'stehen', gestanden: 'stehen',
      liege: 'liegen', liegt: 'liegen', lag: 'liegen', schlafe: 'schlafen', schläft: 'schlafen', rufe: 'rufen', rief: 'rufen', riefen: 'rufen',
      trage: 'tragen', trägt: 'tragen', bringe: 'bringen', bringt: 'bringen', brachte: 'bringen', weiß: 'wissen', wissen: 'wissen',
      fing: 'fangen', wuchsen: 'wachsen', ließ: 'lassen', lässt: 'lassen', zog: 'ziehen', gezogen: 'ziehen',
      gewaschen: 'waschen', gestellt: 'stellen', gewechselt: 'wechseln', geschickt: 'schicken', aufgeschrieben: 'aufschreiben',
      unterschrieben: 'unterschreiben', gebucht: 'buchen', umgebucht: 'umbuchen', verschobenen: 'verschieben',
      bieten: 'anbieten', angeboten: 'anbieten',
      einem: 'ein', einen: 'ein', einer: 'ein', eines: 'ein', eine: 'ein', dem: 'der', den: 'der', des: 'der', die: 'der', das: 'der',
      im: 'in', am: 'an', zum: 'zu', zur: 'zu', vom: 'von', beim: 'bei', ins: 'in', ans: 'an',
      mir: 'ich', mich: 'ich', dir: 'du', dich: 'du', ihm: 'er', ihn: 'er', ihr: 'sie', ihnen: 'sie', uns: 'wir', euch: 'ihr',
      mein: 'mein', meine: 'mein', meinem: 'mein', meinen: 'mein', meiner: 'mein', meines: 'mein',
      dein: 'dein', seine: 'sein', seinem: 'sein', seinen: 'sein', seiner: 'sein', unser: 'unser', unsere: 'unser', unserem: 'unser', unseren: 'unser',
      ihrem: 'ihr', ihren: 'ihr', ihrer: 'ihr', ihre: 'ihr', dieses: 'dieser', diese: 'dieser', diesem: 'dieser', diesen: 'dieser',
      neues: 'neu', größer: 'groß', länger: 'lang', kürzer: 'kurz', jünger: 'jung', älter: 'alt', näher: 'nah', höher: 'hoch', besser: 'gut', lieber: 'gern', mehr: 'viel', öfter: 'oft'
    },
    ru: {
      меня: 'я', мне: 'я', мной: 'я', тебя: 'ты', тебе: 'ты', его: 'он', ему: 'он', ее: 'она', ей: 'она', нас: 'мы', нам: 'мы', вас: 'вы', вам: 'вы', их: 'они', им: 'они',
      моя: 'мой', мое: 'мой', мои: 'мой', моего: 'мой', моей: 'мой', моем: 'мой', моим: 'мой',
      ваша: 'ваш', ваше: 'ваш', ваши: 'ваш', вашей: 'ваш', вашего: 'ваш', вашем: 'ваш', нашим: 'наш', наша: 'наш', наше: 'наш', наши: 'наш',
      этой: 'этот', этого: 'этот', этому: 'этот', этим: 'этот', эта: 'этот', это: 'этот', эти: 'этот', этих: 'этот',
      обоих: 'оба', обеих: 'оба', была: 'быть', было: 'быть', были: 'быть', будет: 'быть', будут: 'быть', есть: 'быть',
      учу: 'учить', учит: 'учить', учим: 'учить', учат: 'учить',
      иду: 'идти', идет: 'идти', идем: 'идти', пойдет: 'пойти', пойдем: 'пойти', пошел: 'пойти',
      пью: 'пить', выпью: 'пить', ем: 'есть', беру: 'брать', возьмем: 'взять', взял: 'взять', взяла: 'взять', взяли: 'взять',
      приду: 'прийти', придут: 'прийти', придет: 'прийти', пришел: 'прийти', приеду: 'приехать', приехали: 'приехать',
      найду: 'найти', даст: 'дать', дает: 'дать', дадим: 'дать', смогу: 'мочь', сможем: 'мочь', можем: 'мочь', может: 'мочь',
      устал: 'устать', устала: 'устать', отдохну: 'отдохнуть', оставались: 'оставаться', стал: 'стать', стала: 'стать',
      казался: 'казаться', кажется: 'казаться',
      добавьте: 'добавить', добавили: 'добавить', поставьте: 'поставить', поставили: 'поставить', поставив: 'поставить',
      заплачу: 'заплатить', заплатил: 'заплатить', заплатила: 'заплатить',
      отправлю: 'отправить', отправил: 'отправить', отправила: 'отправить', пришлю: 'прислать', пришлет: 'прислать',
      оплатил: 'оплатить', оплатила: 'оплатить', записал: 'записать', записала: 'записать', запишусь: 'записаться',
      оставил: 'оставить', оставила: 'оставить', оставили: 'оставить', прошу: 'просить',
      заказал: 'заказать', заказала: 'заказать', разменял: 'разменять', разменяла: 'разменять',
      обменял: 'обменять', обменяла: 'обменять', проверил: 'проверить', проверю: 'проверить', проверим: 'проверить',
      проведем: 'провести', проведен: 'провести', убирают: 'убирать', убрали: 'убрать', ждали: 'ждать', принимайте: 'принимать',
      двух: 'два', две: 'два', трех: 'три', трем: 'три', четырех: 'четыре', пяти: 'пять', шести: 'шесть', семи: 'семь',
      дня: 'день', дней: 'день', днем: 'день', люди: 'человек', людей: 'человек', детям: 'ребенок', детьми: 'ребенок', чаем: 'чай',
      лучше: 'хороший', лучший: 'хороший', быстрее: 'быстрый', проще: 'простой', дешевле: 'дешевый', дороже: 'дорогой', длиннее: 'длинный', спокойнее: 'спокойный', удобнее: 'удобный', тише: 'тихий', чаще: 'часто', меньше: 'мало', больше: 'много'
    },
    uz: {
      menga: 'men', meni: 'men', mening: 'men', sizga: 'siz', sizni: 'siz', sizning: 'siz', bizga: 'biz', bizni: 'biz', bizning: 'biz',
      unga: 'u', uni: 'u', uning: 'u', ularga: 'ular', ularni: 'ular', bunga: 'bu', buni: 'bu', buning: 'bu',
      ikkala: 'ikki', ikkita: 'ikki', ikkinçi: 'ikki', uçinçi: 'uç', uçdagi: 'uç', birinçi: 'bir', beşinçi: 'beş',
      qilyapman: 'qil', qilaman: 'qil', qiladi: 'qil', qildim: 'qil', qildik: 'qil', qiliş: 'qil', qiling: 'qil', qilsak: 'qil', qilardim: 'qil',
      böladimi: 'böl', böladi: 'böl', böldi: 'böl', bölsa: 'böl', bölgani: 'böl',
      boraman: 'bor', boradi: 'bor', borar: 'bor', bordik: 'bor', kelaman: 'kel', keladi: 'kel', kela: 'kel', keldik: 'kel', ketaman: 'ket', ketdi: 'ket',
      olaman: 'ol', oladi: 'ol', oldim: 'ol', olaylik: 'ol', olardik: 'ol', olganimda: 'ol', olganingizda: 'ol',
      beraman: 'ber', beradi: 'ber', bering: 'ber', berişingiz: 'ber',
      içaman: 'iç', içib: 'iç', içing: 'iç', yeyman: 'ye', yeb: 'ye', yemoq: 'ye', yuvib: 'yuv', yuryapman: 'yur', yuraman: 'yur',
      oçaman: 'oç', oçing: 'oç', oçmoq: 'oç', oçiq: 'oç',
      yubordim: 'yubor', yuboraman: 'yubor', yuboradi: 'yubor', yuboring: 'yubor',
      qoldirdim: 'qoldir', qoldirildi: 'qoldir', qöyaman: 'qöy', qöydim: 'qöy', qöydik: 'qöy', qöygaç: 'qöy',
      yozib: 'yoz', yozilaman: 'yoz', öqib: 'öqi', öqiyman: 'öqi', kördim: 'kör', körsak: 'kör', körsatadiki: 'körsat',
      töladim: 'töla', tölanadi: 'töla', tekşiraman: 'tekşir', tekşiramiz: 'tekşir', topaman: 'top', bildim: 'bil',
      tuşib: 'tuş', çiqdi: 'çiq', çiqqandan: 'çiq', çiqişimiz: 'çiq', yoğib: 'yoğ', yoğsa: 'yoğ', qaytamiz: 'qayt',
      sotib: 'sot', uxlayapman: 'uxla', turib: 'tur', tugaydi: 'tuga', tugadi: 'tuga',
      boşlanadi: 'boşla', boşlandi: 'boşla', yetib: 'yet', almaştirdim: 'almaştir', almaşişni: 'almaş',
      tozalab: 'tozala', tozalandi: 'tozala', köçganimdan: 'köç', keçikkani: 'keçik', yötalayapman: 'yötal'
    },
    tr: {
      bana: 'ben', beni: 'ben', benim: 'ben', sana: 'sen', seni: 'sen', bize: 'biz', bizi: 'biz', bizim: 'biz',
      size: 'siz', sizi: 'siz', sizin: 'siz', ona: 'o', onu: 'o', onun: 'o', buna: 'bu', bunu: 'bu', üçteki: 'üç',
      aldım: 'al', alacağım: 'al', alacağımızı: 'al', alalım: 'al', alın: 'al',
      giderim: 'git', gideceğim: 'git', gider: 'git', gitti: 'git', gidiyorum: 'git',
      gelirim: 'gel', gelecek: 'gel', gelemeyeceğim: 'gel', gelebilirim: 'gel', geliyor: 'gel',
      içerim: 'iç', içip: 'iç', içiyorum: 'iç', yerim: 'ye', yer: 'ye',
      yazdım: 'yaz', yazıyor: 'yaz', okuyun: 'oku', okuyorum: 'oku', okurken: 'oku',
      gördüm: 'gör', gösteriyor: 'göster', koydum: 'koy', koyduk: 'koy', koyun: 'koy',
      ödedim: 'öde', ödeyebilirsiniz: 'öde', verdim: 'ver', vereceğim: 'ver', veriyor: 'ver', vermeden: 'ver',
      ettim: 'et', eder: 'et', edersek: 'et', edip: 'et', edildiği: 'et', ediyorum: 'et', ediyor: 'et',
      olsa: 'ol', oluyor: 'ol', olursa: 'ol', oldu: 'ol', olduğu: 'ol', olduğunda: 'ol', olur: 'ol',
      bitiyor: 'bit', bitti: 'bit', bitmek: 'bit', başladı: 'başla', başlıyor: 'başla',
      bıraktım: 'bırak', bıraktı: 'bırak', asıldı: 'as', asıyor: 'as',
      yıkayıp: 'yıka', yıkıyoruz: 'yıka', kalkıp: 'kalk', kalkarım: 'kalk', yürüyorum: 'yürü',
      uyuyorum: 'uyu', döneriz: 'dön', açıp: 'aç', açtı: 'aç', açılacak: 'aç', açtığımda: 'aç', açıyorum: 'aç', açın: 'aç', açmak: 'aç',
      ekledik: 'ekle', ekledim: 'ekle', eklersek: 'ekle', ekleyin: 'ekle', bulacağım: 'bul',
      gönderdim: 'gönder', göndereceğim: 'gönder', gönderecek: 'gönder',
      kuracağım: 'kur', kurulayacak: 'kurula', bozdurdum: 'boz',
      dinlenirdik: 'dinlen', dinleneceğim: 'dinlen', kalırdık: 'kal', kalsa: 'kal',
      temizleyip: 'temizle', temizlendi: 'temizle', yapıp: 'yap', yapıyor: 'yap',
      imzaladıktan: 'imzala', uzatmamızı: 'uzat', çıkınca: 'çık', çıkıyor: 'çık', çıkarsa: 'çık', çıkarım: 'çık',
      uzatabilirsiniz: 'uzat', tutuyor: 'tut', sakinleşti: 'sakin', onaylanmadı: 'onay', ertelemeden: 'ertele',
      ulaşmadığı: 'ulaş', bindik: 'bin', bindim: 'bin'
    },
    ar: {
      السوداء: 'اسود', البيضاء: 'ابيض', الحمراء: 'احمر', الزرقاء: 'ازرق', الخضراء: 'اخضر', الصفراء: 'اصفر',
      ايام: 'يوم', ضيوف: 'ضيف', اطباق: 'طبق', اكواب: 'كوب', كتب: 'كتاب', جمل: 'جملة', فروع: 'فرع',
      اشهر: 'شهر', اسابيع: 'اسبوع', دقائق: 'دقيقة', ساعات: 'ساعة', رسائل: 'رسالة', نتائج: 'نتيجة',
      ارقام: 'رقم', خطوات: 'خطوة', اوقات: 'وقت', اسعار: 'سعر', اسباب: 'سبب', اراء: 'راي', قواميس: 'قاموس',
      ضع: 'وضع', وضعنا: 'وضع', اترك: 'ترك', تركت: 'ترك', ردا: 'رد', رد: 'رد',
      لانها: 'لان', لانني: 'لان', لانه: 'لان', لاننا: 'لان', لانك: 'لان'
    }
  };
  const langStems = (w, lang) => {
    const out = new Set([w]);
    if (irregInflections[lang]?.[w]) out.add(irregInflections[lang][w]);
    if (lang === 'en') {
      if (w.endsWith('ies') && w.length > 4) out.add(w.slice(0, -3) + 'y');
      if (w.endsWith('ied') && w.length > 4) out.add(w.slice(0, -3) + 'y');
      if (w.endsWith('ing') && w.length > 4) {
        const b = w.slice(0, -3);
        out.add(b); out.add(b + 'e');
        if (b.length > 2 && b[b.length - 1] === b[b.length - 2]) out.add(b.slice(0, -1));
      }
      if (w.endsWith('ed') && w.length > 3) {
        const b = w.slice(0, -2);
        out.add(b); out.add(b + 'e');
        if (b.length > 2 && b[b.length - 1] === b[b.length - 2]) out.add(b.slice(0, -1));
      }
      if (w.endsWith('es') && w.length > 3) { out.add(w.slice(0, -2)); out.add(w.slice(0, -1)); }
      if (w.endsWith('s') && w.length > 3) out.add(w.slice(0, -1));
    } else if (lang === 'de') {
      if (w.startsWith('ge') && w.length >= 6) {
        const ng = w.slice(2).replace(/(?:ten|tet|en|et|t)$/u, '');
        if (ng.length >= 3) out.add(ng);
      }
      if (w.length >= 4) {
        for (const re of [
          /(?:test|tet|ten|est|end|ern|eln|ere|eren|erem|eres|ste|sten|ster|stes)$/u,
          /(?:en|er|es|em|et|te|st)$/u,
          /(?:e|n|s|t)$/u
        ]) {
          const b = w.replace(re, '');
          if (b.length >= 3) out.add(b);
        }
      }
    } else if (lang === 'ru') {
      if (w.length >= 4) {
        for (const re of [
          /(?:аться|иться|еться|овать|евать|ивать|ывать|ешься|ишься|ется|ится|ются|ятся|аешь|яешь|ает|яет|аем|яем|аете|яете|ают|яют|ами|ями|ого|его|ому|ему|ыми|ими)$/u,
          /(?:ить|ать|еть|уть|ять|ешь|ишь|ете|ите|али|или|ели|ала|ила|ела|ало|ило|ело|аю|яю|ый|ий|ой|ей|ом|ем|ов|ев|ам|ям|ах|ях|ым|им|ых|их|ую|юю|ая|яя|ое|ее|ые|ие)$/u,
          /(?:ет|ит|ут|ют|ат|ят|ал|ил|ел|ул|ла|ло|ли|ся|сь|ть|а|я|у|ю|е|и|ы|о|й|м|в|х|ь)$/u
        ]) {
          const b = w.replace(re, '');
          if (b.length >= 3) out.add(b);
        }
      }
    } else if (lang === 'uz') {
      const queue = [w];
      const seen = new Set([w]);
      const patterns = [
        /(?:laringiz|larimiz|laridan|lariga|larini|larda|lardan|larga|larni|lari|lar|niki|ingiz|imiz|dagi|tagi|ning|dan|tan|da|ta|ga|ka|qa|ni|si|miz|ngiz)$/u,
        /(?:yapman|yapsan|yapti|yapmiz|yapsiz|ardim|arding|ardi|ardik|aman|asan|adi|amiz|asiz|adilar|yman|ysan|ydi|ymiz|ysiz|dim|ding|di|dik|dingiz|dilar|ganim|ganing|gani|gan|moqda|moq|sangiz|sam|sang|sak|sa|maydi|mayman|masa|mas|işi|işni|işda|işga|iş|roq|lik|li|ib|im|ing|ng|m|b|i|u|a)$/u,
        /(?:m|ng|i|u|a)$/u
      ];
      for (let depth = 0; depth < 3; depth++) {
        for (const cur of [...queue]) {
          if (cur.length < 4) continue;
          for (const re of patterns) {
            const next = cur.replace(re, '');
            if (next !== cur && next.length >= 3 && !seen.has(next)) {
              seen.add(next); out.add(next); queue.push(next);
            }
          }
        }
      }
    } else if (lang === 'tr') {
      const clean = w.includes('’') ? w.split('’')[0] : w;
      if (clean !== w && clean.length >= 2) { out.add(clean); if (irregInflections.tr[clean]) out.add(irregInflections.tr[clean]); }
      const queue = [clean];
      const seen = new Set([clean]);
      const patterns = [
        /(?:larından|lerinden|larına|lerine|larını|lerini|larda|lerde|lardan|lerden|lara|lere|ları|leri|lar|ler|ebiliriz|abiliriz|ebilir|abilir|eceğiz|acağız|eceğim|acağım|ecek|acak|dığımız|diğimiz|duğumuz|düğümüz|yorum|yorsun|yoruz|yorsunuz|ıyor|iyor|uyor|üyor|ırdım|irdim|urdum|ürdüm|ırsak|irsek|ursak|ürsek|dım|dim|dum|düm|tım|tim|tum|tüm|dık|dik|duk|dük|tık|tik|tuk|tük|mış|miş|muş|müş|dı|di|du|dü|tı|ti|tu|tü|ndan|nden|nda|nde|dan|den|tan|ten|daki|deki|taki|teki|da|de|ta|te|yla|yle|la|le|nın|nin|nun|nün|mız|miz|muz|müz|nız|niz|nuz|nüz|ımız|imiz|umuz|ümüz|ınız|iniz|unuz|ünüz|ım|im|um|üm|ın|in|un|ün|ız|iz|uz|üz|sı|si|su|sü|ya|ye|yı|yi|yu|yü|na|ne|nı|ni|nu|nü|mak|mek|ma|me|ar|er|ır|ir|ur|ür|sak|sek|sa|se|malı|meli|maz|mez|ıp|ip|up|üp|lı|li|lu|lü|sız|siz|suz|süz|lık|lik|luk|lük|ki)$/u,
        /(?:a|e|ı|i|u|ü|m|n)$/u
      ];
      const soften = { b: 'p', c: 'ç', d: 't', ğ: 'k' };
      for (let depth = 0; depth < 3; depth++) {
        for (const cur of [...queue]) {
          if (cur.length < 4) continue;
          for (const re of patterns) {
            const next = cur.replace(re, '');
            if (next !== cur && next.length >= 3 && !seen.has(next)) {
              seen.add(next); out.add(next); queue.push(next);
              const hard = soften[next[next.length - 1]] ? next.slice(0, -1) + soften[next[next.length - 1]] : null;
              if (hard && !seen.has(hard)) { seen.add(hard); out.add(hard); }
            }
          }
        }
      }
    } else if (lang === 'ar') {
      const variants = new Set([w]);
      const base = w.replace(/^(?:وس|فس|وال|فال|بال|كال|لل|ال|و|ف|ب|ل|ك|س)/u, '');
      if (base.length >= 2) variants.add(base);
      const stripped = base.replace(/^(?:ال|ل)/u, '');
      if (stripped.length >= 2) variants.add(stripped);
      for (const v of [...variants]) {
        out.add(v);
        if (irregInflections.ar[v]) out.add(irregInflections.ar[v]);
        const s2 = v.replace(/(?:ون|ين|ات|ها|هم|كم|نا|ني|ت|ك|ه|ة|ي|ا)$/u, '');
        if (s2.length >= 3) {
          out.add(s2);
          if (irregInflections.ar[s2]) out.add(irregInflections.ar[s2]);
          if (s2.endsWith('ت')) out.add(s2.slice(0, -1) + 'ة');
        }
        const tm = v.replace(/ت(?:ها|هم|كم|نا|ني|ك|ه|ي)$/u, 'ة');
        if (tm !== v && tm.length >= 3) { out.add(tm); out.add(tm.slice(0, -1)); }
        const m = /^[اتين](.{3,})$/u.exec(v);
        if (m) {
          const vs = m[1].replace(/(?:ون|ين|ني|ها|هم|كم|نا|ك|ه)$/u, '');
          if (vs.length >= 3) out.add(vs);
        }
      }
    }
    return [...out];
  };
  const firstLevelByLang = Object.fromEntries(codes.map(lang => [lang, new Map()]));
  for (let level = 1; level <= 20; level++) {
    for (const lang of codes) {
      const firstLevel = firstLevelByLang[lang];
      const addTaught = text => {
        for (const w of langTokens(text, lang)) {
          for (const f of langStems(w, lang)) {
            if (!firstLevel.has(f)) firstLevel.set(f, level);
          }
        }
      };
      for (const u of units.filter(u => u.level === level)) {
        for (const p of u.phrases) addTaught(p.text[lang]);
        for (const ex of lessonExchanges(u)) { addTaught(ex.cue.text[lang]); addTaught(ex.reply.text[lang]); }
      }
      for (const w of words.filter(w => w.level === level)) addTaught(w.text[lang]);
    }
  }
  const untaughtTransfer = [];
  for (let level = 1; level <= 20; level++) {
    for (const entry of checkpointTransfer[level]) {
      for (const lang of codes) {
        const firstLevel = firstLevelByLang[lang];
        for (const w of langTokens(entry.text[lang], lang)) {
          if (w.length <= 1) continue;
          if (!langStems(w, lang).some(f => (firstLevel.get(f) ?? 99) <= level)) {
            untaughtTransfer.push(`${entry.id}:${lang}:${w}`);
          }
        }
      }
    }
  }
  assert.deepEqual(untaughtTransfer, [], 'checkpoint transfer items use only taught vocabulary and connectives in all 6 languages');
  // Guardrail: untaught connectives and non-lesson synonyms would be caught by the 6-language check.
  for (const [lvl, lang, word] of [
    [1, 'en', 'and'], [1, 'de', 'und'], [1, 'uz', 'va'], [1, 'tr', 've'],
    [5, 'en', 'so'], [5, 'de', 'deshalb'], [5, 'ru', 'поэтому'], [5, 'uz', 'şuning'],
    [10, 'de', 'vorliegen'], [12, 'en', 'although'], [12, 'de', 'obwohl'],
    [12, 'de', 'inbegriffen'], [14, 'ru', 'смету'], [16, 'ru', 'однако'],
    [16, 'de', 'doch'], [19, 'de', 'Notfallplan']
  ]) {
    const caught = langTokens(word, lang).some(w => !langStems(w, lang).some(f => (firstLevelByLang[lang].get(f) ?? 99) <= lvl));
    assert.equal(caught, true, `6-language check should flag untaught L${lvl} ${lang}:${word}`);
  }

  // Checkpoint retries prefer untested transfer IDs until the level's 4-item pool is exhausted.
  for (let level = 1; level <= 20; level++) {
    const retryCourse = newCourse();
    retryCourse.journey = { level, evidence: {}, recent: {}, lastActivity: null };
    const first = checkpointQuestions(level, 'uz', 'en', seededRandom(level), retryCourse);
    const firstIds = first.filter(q => q.transfer).map(q => q.entry.id);
    recordPractice(retryCourse, first.map(q => ({ id: q.entry.id, correct: true })), 1000);
    const retry = checkpointQuestions(level, 'uz', 'en', seededRandom(level + 100), retryCourse);
    const retryIds = retry.filter(q => q.transfer).map(q => q.entry.id);
    assert.deepEqual(retryIds.filter(id => firstIds.includes(id)), [],
      `Level ${level} retry repeated tested transfer IDs: ${firstIds} vs ${retryIds}`);
  }

  // Save -> reload -> Continue after passing Level 20 with one missed transfer card must never crash
  // and must never leak unencountered checkpoint transfer items into mixed-practice distractors.
  const transferIds = new Set(checkpointTransferEntries.map(e => e.id));
  const now = 10_000_000;
  const doneCourse = newCourse();
  doneCourse.journey = { level: 20, evidence: {}, recent: {}, lastActivity: null };
  for (const unit of units) doneCourse.best[unit.id] = 100;
  doneCourse.storyBest = Object.fromEntries(stories.map(story => [story.id, 100]));
  doneCourse.practiceBest = Object.fromEntries(
    Array.from({ length: 20 }, (_, i) => ['checkpoint-' + (i + 1), i === 19 ? 11 : 12])
  );
  recordPractice(doneCourse, [{ id: 'transfer-20-1', correct: false }], now - 1000);
  const reloadedState = validateState(JSON.parse(JSON.stringify({
    base: 'uz', target: 'en', courses: { 'uz>en': doneCourse }
  })));
  const reloadedCourse = reloadedState.courses['uz>en'];
  assert.equal(nextActivity(reloadedCourse, now).type, 'mixed');
  for (const base of codes) {
    for (const target of codes.filter(c => c !== base)) {
      const qs = mixedQuestions(reloadedCourse, base, target, seededRandom(7), now);
      assert.equal(qs.length, 6, `${base}->${target} mixed practice returns 6 questions`);
      const transferQ = qs.find(q => q.entry.id === 'transfer-20-1');
      assert.ok(transferQ, `${base}->${target} includes due transfer-20-1`);
      for (const q of qs) {
        const leaked = (q.options ?? []).filter(opt => opt.id !== 'transfer-20-1' && transferIds.has(opt.id));
        assert.deepEqual(leaked, [], `${base}->${target} leaked unencountered transfer items into mixed practice`);
      }
    }
  }
  // Due dialogue-only replies from guided writing also work cleanly in mixed practice.
  const dlgCourse = newCourse();
  dlgCourse.journey = { level: 8, evidence: {}, recent: {}, lastActivity: null };
  recordPractice(dlgCourse, [{ id: 'dialogue-directions-1', correct: false }], now - 1000);
  assert.equal(mixedQuestions(dlgCourse, 'uz', 'en', seededRandom(3), now).length, 6);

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
  assert.equal(morphologicalContrastScore('عن', ['هل', 'لديك', 'أيّ', 'أسئلة', 'حول', 'كيفية', 'تعاون', 'فريقنا'], 'ar'), -1);
  assert.equal(morphologicalContrastScore('حول', ['هل', 'يمكنك', 'أن', 'تحدّثني', 'عن', 'مشروع'], 'ar'), -1);
  assert.equal(morphologicalContrastScore('to', ['that', 'wording', 'sounds', 'abrupt', 'for', 'an', 'external', 'partner'], 'en', 'register-switching-4'), -1);

  // Verify across 60 seeds that Level 8+ lesson banks and levelPool banks never offer interchangeable modal or valid-substitution distractors.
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
    ['decisions-6', 'ar', ['يمكننا']],
    ['appointment-1', 'en', ['for']],
    ['synthesizing-viewpoints-1', 'en', ['about']],
    ['at-the-pharmacy-3', 'en', ['for']],
    ['returns-and-exchanges-1', 'de', ['in']],
    ['dialogue-formal-requests-1', 'de', ['im']],
    ['interviews-and-experience-1', 'ar', ['حول']],
    ['interviews-and-experience-2', 'de', ['bei']],
    ['interviews-and-experience-6', 'en', ['on']],
    ['interviews-and-experience-6', 'ar', ['عن']],
    ['trends-and-data-3', 'ru', ['за']],
    ['trends-and-data-3', 'ar', ['خلال']],
    ['register-switching-4', 'en', ['to']],
    ['diplomatic-disagreement-4', 'ar', ['في']],
    ['synthesizing-viewpoints-3', 'en', ['of']]
  ];
  for (const [id, lang, banned] of modalChecks) {
    let entry, unit;
    for (const u of units) {
      entry = u.phrases.find(p => p.id === id) ?? lessonExchanges(u).map(e => e.reply).find(r => r.id === id);
      if (entry) { unit = u; break; }
    }
    const step = path[unit.level - 1];
    for (let seed = 1; seed <= 60; seed++) {
      for (const [label, opts] of [['lesson', undefined], ['levelPool', { levelPool: step.phrases }]]) {
        const bank = makeWordBank(entry, lang, seededRandom(seed), unit.phrases, opts);
        const extras = bank.tray.filter(t => t.id.startsWith('x')).map(t => t.text.toLowerCase());
        for (const word of banned) {
          assert.equal(extras.includes(word), false, `${id} (${lang}, ${label}) seed ${seed} offered interchangeable "${word}"`);
        }
      }
    }
  }
  // Verify generated checkpoint writing banks never offer competing prepositions on L9 appointment-1 or L20 synthesizing-viewpoints-1.
  for (const [level, id, banned] of [[9, 'appointment-1', 'for'], [20, 'synthesizing-viewpoints-1', 'about']]) {
    for (let seed = 1; seed <= 60; seed++) {
      const qs = checkpointQuestions(level, 'uz', 'en', seededRandom(seed));
      const writeQ = qs.find(q => q.task === 'write' && q.entry.id === id);
      if (!writeQ) continue;
      const extras = writeQ.wordBank.tray.filter(t => t.id.startsWith('x')).map(t => t.text.toLowerCase());
      assert.equal(extras.includes(banned), false, `L${level} checkpoint ${id} seed ${seed} offered "${banned}"`);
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

  // Guided prompt-response writing (task: 'respond') stays off below Level 8, never draws from locked lessons,
  // and alternates reviewed replies when lessons are unlocked at Level 8+.
  assert.equal(guidedResponseLevel, 8);
  for (const unit of units.filter(u => u.level >= guidedResponseLevel)) {
    const reviewedExchanges = lessonExchanges(unit).filter(({ reply }) => reviewedRespondReplyIds.has(reply.id));
    assert.ok(reviewedExchanges.length >= 1, unit.id + ' has at least one reviewed respond exchange');
  }
  const c7 = newCourse();
  c7.journey = { level: 7, evidence: {}, recent: {}, lastActivity: null };
  const r7 = createSkillRound('writing', c7, 'uz', 'en', true, seededRandom(5));
  assert.equal(r7.tasks.filter(t => t.task === 'respond').length, 0);

  // Across all 30 directions and Levels 8-20 with current level untouched, zero respond tasks come from locked lessons.
  for (let level = 8; level <= 20; level++) {
    const untouched = newCourse();
    untouched.journey = { level, evidence: {}, recent: {}, lastActivity: null };
    for (const u of units.filter(u => u.level < level)) untouched.best[u.id] = 100;
    for (const base of codes) {
      for (const target of codes.filter(c => c !== base)) {
        const round = createSkillRound('writing', untouched, base, target, false, seededRandom(level));
        assert.equal(round.tasks.length, 5);
        for (const task of round.tasks.filter(t => t.task === 'respond')) {
          const unit = units.find(u => u.id === task.unitId);
          assert.equal(lessonUnlocked(untouched, unit), true,
            `L${level} ${base}->${target} drew locked respond unit ${task.unitId}`);
        }
      }
    }
  }

  // With the current level's lessons unlocked, Level 8+ writing rounds alternate 2 respond + 3 write tasks.
  for (const level of [8, 12, 16, 20]) {
    const course = newCourse();
    course.journey = { level, evidence: {}, recent: {}, lastActivity: null };
    for (const u of path[level - 1].units) course.best[u.id] = 100;
    const round = createSkillRound('writing', course, 'uz', 'de', true, seededRandom(level));
    assert.equal(round.tasks.length, 5);
    const responds = round.tasks.filter(t => t.task === 'respond');
    const writes = round.tasks.filter(t => t.task === 'write');
    assert.equal(responds.length, 2, 'Level ' + level + ' has 2 respond tasks');
    assert.equal(writes.length, 3, 'Level ' + level + ' has 3 write tasks');
    for (const task of responds) {
      const unit = units.find(u => u.id === task.unitId);
      const exchanges = lessonExchanges(unit);
      assert.equal(lessonUnlocked(course, unit), true);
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
    ['dialogue-internet-and-devices-2', 'uz', 'Albatta, hoziroq elektron poçtangizga veb-manzilni yuboraman.'],
    ['dialogue-internet-and-devices-2', 'uz', 'Albatta, veb-manzilni elektron poçtangizga hoziroq yuboraman.'],
    ['dialogue-internet-and-devices-2', 'tr', 'Elbette, hemen e-postanıza web adresini gönderiyorum.'],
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
