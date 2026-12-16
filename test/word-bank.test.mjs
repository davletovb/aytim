import test from 'node:test';
import assert from 'node:assert/strict';
import { codes, units } from '../dist/content.mjs';
import { newCourse, dialogueReviewEntries } from '../dist/engine.mjs';
import { buildLessonActivities } from '../dist/lesson-flow.mjs';
import { createSkillRound } from '../dist/skill-lab.mjs';
import { makeWordBank, wordBankMatches, wordBankSelection, tileWords, extraTileCount } from '../dist/word-bank.mjs';
import { alternativeOrders } from '../dist/word-orders.mjs';
import { applySpeakerForms, feminineForms, speakerForms } from '../dist/speaker-forms.mjs';
import { phrases } from '../dist/content.mjs';
import { readingAid, aidWords, readingAidText, romanizeRussian } from '../dist/reading-aid.mjs';
import { practiceQuestion, gapCandidates } from '../dist/practice.mjs';
import { markRussianStress } from '../dist/russian-stress.mjs';

function idsFor(bank, sentence, code) {
  const remaining = [...bank.expected];
  return tileWords(sentence, code).map(word => {
    const index = remaining.findIndex(tile => tile.text === word);
    return index < 0 ? undefined : remaining.splice(index, 1)[0].id;
  });
}

test('the Russian reading aid is produced for every phrase, word and tile', () => {
  const samples = [
    ['Здравствуйте!', 'Zdravstvuyte!'],
    ['Как у вас дела?', 'Kak u vas dela?'],
    ['Доброе утро!', 'Dobroye utro!'],
    ['Я учу новый язык.', 'Ya uchu novyy yazyk.'],
    ['Приятно познакомиться.', 'Priyatno poznakomit\u2019sya.'],
    ['Ещё раз, пожалуйста.', 'Yeshcho raz, pozhaluysta.'],
    ['Мой друг живёт неподалёку.', 'Moy drug zhivyot nepodalyoku.'],
    ['Объявление', 'Obyavleniye']
  ];
  for (const [cyrillic, latin] of samples) assert.equal(romanizeRussian(cyrillic), latin);
  assert.equal(romanizeRussian(''), '');
  assert.equal(romanizeRussian(undefined), '');
  assert.equal(readingAidText({ text: { en: 'Hello' } }, 'en'), '', 'only Arabic and Russian need an aid');

  for (const unit of units) for (const entry of unit.phrases) {
    const aid = readingAid(entry, 'ru');
    assert.ok(aid, entry.id + ' has no Russian reading aid');
    assert.equal(aid.length, aidWords(entry.text.ru).length);
    assert.ok(aid.every(word => word.trim() && !/[\u0400-\u04FF]/.test(word)),
      entry.id + ': Cyrillic left in the aid ' + aid.join(' '));
    const bank = makeWordBank(entry, 'ru', () => 0.31, unit.phrases);
    for (const token of bank.tray) assert.ok(token.roman?.trim(), entry.id + ': tile "' + token.text + '" has no aid');
  }
});

test('Russian reading aids distinguish contextual stress and preserve it on tiles', () => {
  const price = phrases.find(entry => entry.id === 'cafe-3');
  const location = phrases.find(entry => entry.id === 'where-things-are-4');
  assert.match(readingAidText(price, 'ru'), /sto\u0301it/u);
  assert.match(readingAidText(location, 'ru'), /stoi\u0301t/u);
  assert.equal(makeWordBank(price, 'ru').expected.find(tile => tile.text === 'стоит').roman, 'sto\u0301it');
  assert.equal(makeWordBank(location, 'ru').expected.find(tile => tile.text === 'стоит').roman, 'stoi\u0301t');
  assert.ok(location.text.ru.includes('стоит'));
});

test('every Arabic word tile and gap option carries its own reading aid', () => {
  for (const base of codes.filter(code => code !== 'ar')) {
    for (const unit of units) {
      for (const entry of unit.phrases) {
        const aid = readingAid(entry, 'ar');
        assert.ok(aid, entry.id + ' has no aligned reading aid');
        assert.equal(aid.length, aidWords(entry.text.ar).length);
        const bank = makeWordBank(entry, 'ar', () => 0.41, unit.phrases);
        for (const token of bank.tray) {
          assert.ok(token.roman?.trim(), entry.id + ': tile "' + token.text + '" has no reading aid');
        }
      }
      const gap = practiceQuestion('gap', gapCandidates(unit.phrases, 'ar')[0], 0, base, 'ar', () => 0.23);
      for (const choice of gap.options) {
        assert.ok(choice.romanization?.trim(), unit.id + ': gap option "' + choice.text.ar + '" has no reading aid');
      }
    }
  }
  // An entry whose aid cannot be matched word for word shows none at all.
  assert.equal(readingAid({ text: { ar: 'كلمة واحدة' }, romanization: 'kalima' }, 'ar'), null);
  assert.equal(readingAid({ text: { en: 'two words' }, romanization: 'x y' }, 'en'), null);
});

test('a three-word sentence uses individual tappable tiles instead of typed input', () => {
  const bank = makeWordBank({ text: { tr: 'Benim adım Ali.' } }, 'tr', () => 0.39);
  // The first word is shown in lower case so its capital letter does not give the order away.
  assert.deepEqual(bank.expected.map(tile => tile.text), ['benim', 'adım', 'Ali']);
  assert.equal(new Set(bank.tray.map(tile => tile.id)).size, 3);
  assert.notDeepEqual(bank.tray.map(tile => tile.id), bank.expected.map(tile => tile.id));
  assert.equal(wordBankMatches(bank, ['0','1','2']), true);
  assert.equal(wordBankMatches(bank, ['1','0','2']), false);
  assert.equal(wordBankMatches(bank, ['0','1']), false);
  assert.deepEqual(wordBankSelection(bank, ['2','0']).map(tile => tile.text), ['Ali', 'benim']);
});

test('identical repeated words retain unique tile IDs but interchangeable wording', () => {
  const bank = makeWordBank({ text: { en: 'no no yes' } }, 'en', () => 0.19);
  assert.deepEqual(bank.expected.map(tile => tile.text), ['no','no','yes']);
  assert.deepEqual(bank.expected.map(tile => tile.id), ['0','1','2']);
  assert.equal(wordBankMatches(bank, ['1','0','2']), true);
  assert.equal(wordBankMatches(bank, ['1','2','0']), false);
  assert.equal(wordBankMatches(bank, ['0','0','2']), false);
  assert.equal(wordBankMatches(bank, ['0','1','unknown']), false);
});

test('Arabic and punctuation remain legible while the original source stays intact', () => {
  const arabic = { text: { ar: 'اسمي علي.' } };
  const bank = makeWordBank(arabic, 'ar', () => 0.5);
  assert.equal(arabic.text.ar, 'اسمي علي.');
  assert.deepEqual(bank.expected.map(tile => tile.text), ['اسمي', 'علي']);
  assert.equal(wordBankMatches(bank, ['0','1']), true);
  assert.throws(() => makeWordBank({ text: { de: '' } }, 'de'));
});

test('all 100 lessons and all 30 directions offer complete ordered writing tiles', () => {
  for (const base of codes) for (const target of codes.filter(lang => lang !== base)) {
    for (const unit of units) {
      const round = buildLessonActivities(unit, newCourse(), base, target, () => 0.37);
      const writing = round.filter(task => task.task === 'write');
      assert.equal(writing.length, 1);
      for (const task of writing) {
        assert.equal(task.openEnded, false);
        assert.ok(task.wordBank);
        const expectedIds = task.wordBank.expected.map(tile => tile.id);
        assert.equal(wordBankMatches(task.wordBank, expectedIds), true, unit.id + ' ' + target);
        const trayIds = task.wordBank.tray.map(tile => tile.id);
        assert.equal(new Set(trayIds).size, trayIds.length);
        assert.ok(expectedIds.every(id => trayIds.includes(id)));
        assert.equal(trayIds.length, expectedIds.length + extraTileCount, unit.id + ' ' + target + ' extra tiles');
      }
    }
  }
});

test('all mixed-lesson listening dictations are word-bank tasks across languages', () => {
  for (const base of codes) for (const target of codes.filter(lang => lang !== base)) {
    for (const unit of units) {
      const tasks = buildLessonActivities(unit, newCourse(), base, target, () => 0.37);
      const dictation = tasks.find(task => task.task === 'dictation');
      assert.ok(dictation?.wordBank, unit.id + ' ' + target);
      const tiles = dictation.wordBank.expected;
      assert.equal(wordBankMatches(dictation.wordBank, tiles.map(tile => tile.id)), true);
      assert.equal(dictation.wordBank.tray.length, tiles.length + extraTileCount);
      assert.equal(new Set(dictation.wordBank.tray.map(tile => tile.id)).size, tiles.length + extraTileCount);
      assert.equal(dictation.core, true, 'listening dictation counts toward the lesson score');
    }
  }
});

test('standalone listening practice and checks use word banks at all unlocked levels', () => {
  for (let level = 1; level <= 20; level++) {
    const current = newCourse();
    current.journey = { level, evidence: {}, recent: {}, lastActivity: null };
    for (const base of codes) for (const target of codes.filter(lang => lang !== base)) {
      for (const assessment of [false, true]) {
        const round = createSkillRound('listening', current, base, target, assessment, () => 0.49);
        assert.equal(round.tasks.length, 5);
        for (const task of round.tasks) {
          assert.ok(task.wordBank);
          assert.equal(wordBankMatches(task.wordBank, task.wordBank.expected.map(tile => tile.id)), true);
          assert.equal(task.wordBank.tray.length, task.wordBank.expected.length + extraTileCount);
        }
      }
    }
  }
});

test('standalone writing practice and tests use word banks at every unlocked level', () => {
  for (let level = 1; level <= 20; level++) {
    const current = newCourse();
    current.journey = { level, evidence: {}, recent: {}, lastActivity: null };
    for (const base of codes) for (const target of codes.filter(lang => lang !== base)) {
      for (const assessment of [false, true]) {
        const round = createSkillRound('writing', current, base, target, assessment, () => 0.49);
        assert.equal(round.tasks.length, 5);
        assert.ok(round.tasks.every(task => !task.openEnded && task.wordBank?.expected.length >= 1));
        for (const task of round.tasks) {
          assert.equal(wordBankMatches(task.wordBank, task.wordBank.expected.map(tile => tile.id)), true);
        }
      }
    }
  }
});

test('extra tiles must be left out, and the answer length is not given away', () => {
  const unit = units.find(item => item.id === 'routine');
  const bank = makeWordBank(unit.phrases[4], 'en', () => 0.3, unit.phrases);
  const expected = bank.expected.map(tile => tile.id);
  const extras = bank.tray.filter(tile => !expected.includes(tile.id));
  assert.equal(extras.length, extraTileCount);
  const needed = new Set(bank.expected.map(tile => tile.text.toLowerCase()));
  assert.ok(extras.every(tile => !needed.has(tile.text.toLowerCase())), 'extra tiles never repeat a needed word');
  assert.equal(wordBankMatches(bank, expected), true);
  assert.equal(wordBankMatches(bank, [...expected, extras[0].id]), false);
  assert.equal(wordBankMatches(bank, [extras[0].id, ...expected.slice(1)]), false);
});

test('tiles carry no punctuation or sentence-initial capital that reveals the order', () => {
  const allowed = { en: /^(I|I[’']\p{L}+|Wednesday)$/u, de: /^(Sie|Entschuldigung|Mittwoch|Hilfe|Wasser|Kritiker)$/u, uz: /^Mira$/u, tr: /^Mira$/u };
  for (const entry of phrases) for (const code of codes) {
    const words = tileWords(entry.text[code], code);
    assert.ok(words.every(word => !/[.,!?;:،؟…—]$/u.test(word) && /[\p{L}\p{N}]/u.test(word)), entry.id + ' ' + code + ': ' + words);
    if (/^\p{Lu}/u.test(words[0])) assert.match(words[0], allowed[code] ?? /^$/, entry.id + ' ' + code);
  }
});

test('valid alternative word orders are accepted for lesson sentences', () => {
  const byId = new Map([...phrases, ...dialogueReviewEntries].map(entry => [entry.id, entry]));
  let count = 0;
  for (const [id, languages] of Object.entries(alternativeOrders)) {
    const entry = byId.get(id);
    assert.ok(entry, id + ' is not a lesson phrase or dialogue reply');
    for (const [code, orders] of Object.entries(languages)) {
      assert.ok(codes.includes(code), id + ' ' + code);
      // Gender-specific alternatives apply to the matching speaker form only.
      const accepted = [];
      for (const form of speakerForms) {
        applySpeakerForms(form);
        const bank = makeWordBank(entry, code, () => 0.4);
        for (const order of bank.alternatives) {
          assert.notDeepEqual(order, bank.expected.map(tile => tile.text), id + ' ' + code + ' repeats the reference');
          // Rebuild the alternative from tile IDs, using each tile once.
          const remaining = [...bank.expected];
          const ids = order.map(text => remaining.splice(remaining.findIndex(tile => tile.text === text), 1)[0].id);
          assert.equal(wordBankMatches(bank, ids), true, id + ' ' + code);
          accepted.push(order.join(' '));
          count++;
        }
      }
      applySpeakerForms('m');
      if (feminineForms[id]?.[code]) {
        applySpeakerForms('m');
        const mCount = makeWordBank(entry, code, () => 0.4).alternatives.length;
        applySpeakerForms('f');
        const fCount = makeWordBank(entry, code, () => 0.4).alternatives.length;
        applySpeakerForms('m');
        assert.equal(fCount, mCount, id + ' ' + code + ' speaker-form alternative count mismatch');
      }
      for (const order of orders) assert.ok(accepted.includes(tileWords(order, code).join(' ')), id + ' ' + code + ': ' + order + ' uses different words');
    }
  }
  assert.ok(count >= 700);
  const german = makeWordBank(byId.get('family-6'), 'de', () => 0.4);
  assert.equal(wordBankMatches(german, ['0', '1', '4', '2', '3']), true, 'Ich besuche oft meine Eltern');
  assert.equal(wordBankMatches(german, ['1', '0', '2', '3', '4']), false, 'a wrong order is still marked wrong');
  const shortUpdateDe = makeWordBank(byId.get('short-update-1'), 'de', () => 0.4);
  assert.equal(wordBankMatches(shortUpdateDe, ['0', '1', '3', '2', '4', '5']), true, 'Kurz gesagt liegen wir im Zeitplan');
  const phoneDe = makeWordBank(byId.get('phone-call-2'), 'de', () => 0.4);
  assert.equal(wordBankMatches(phoneDe, ['2', '1', '0', '3', '4', '5', '6']), true, 'Gerade ist sie nicht an ihrem Platz');
  const arabicVso = makeWordBank(byId.get('free-time-3'), 'ar', () => 0.4);
  assert.equal(wordBankMatches(arabicVso, ['2', '0', '1', '3', '4']), true, 'Arabic VSO alternative');
  for (const [id, code, sentence] of [
    ['routine-6', 'de', 'Ich gehe heute früher ins Bett.'],
    ['routine-6', 'en', 'Today I’ll go to bed earlier.'],
    ['numbers-6', 'ru', 'Пожалуйста, запишите его.'],
    ['numbers-6', 'uz', 'Uni yozib qöying, iltimos.'],
    ['cafe-5', 'de', 'Bitte die Rechnung.'],
    ['phone-call-5', 'en', 'I can now hear you clearly.'],
    ['phone-call-5', 'ar', 'أسمعك الآن بوضوح.'],
    ['cooking-4', 'de', 'Geben Sie dazu etwas Salz.'],
    ['library-visit-1', 'ru', 'Где словари можно найти?'],
    ['news-reports-2', 'tr', 'İnşaat habere göre gelecek ay bitecek.'],
    ['paying-for-things-5', 'uz', 'Çekni menga bering, iltimos.']
  ]) {
    const bank = makeWordBank(byId.get(id), code, () => 0.4);
    assert.equal(wordBankMatches(bank, idsFor(bank, sentence, code)), true, id + ' ' + code);
  }
  const phoneEn = makeWordBank(byId.get('phone-call-5'), 'en', () => 0.4);
  assert.equal(wordBankMatches(phoneEn, idsFor(phoneEn, 'I can hear clearly you now.', 'en')), false);
  const meetingTr = makeWordBank(byId.get('meeting-summary-5'), 'tr', () => 0.4);
  assert.equal(wordBankMatches(meetingTr, idsFor(meetingTr,
    'Kimin her görevden sorumlu olduğunu ve görevin ne zamana kadar bitmesi gerektiğini yazın.', 'tr')), false);
  const decisionsUz = makeWordBank(byId.get('decisions-4'), 'uz', () => 0.4);
  assert.equal(wordBankMatches(decisionsUz, idsFor(decisionsUz,
    'Kim har bir qadam uçun mas’ul ekanini kelişib olsak, taklifni qöllab-quvvatlayman.', 'uz')), false);
  const decisionsTr = makeWordBank(byId.get('decisions-4'), 'tr', () => 0.4);
  assert.equal(wordBankMatches(decisionsTr, idsFor(decisionsTr,
    'Kimin her adımdan sorumlu olacağı konusunda anlaşırsak bu öneriyi destekleyebilirim.', 'tr')), false);
  // "U odam" reads as "that person", so this order describes someone else.
  const describingUz = makeWordBank(byId.get('describing-people-2'), 'uz', () => 0.4);
  assert.equal(wordBankMatches(describingUz, idsFor(describingUz, 'U odam juda xotirjam.', 'uz')), false);
});

test('unnatural word orders are marked wrong', () => {
  const byId = new Map(phrases.map(entry => [entry.id, entry]));
  const unnatural = [
    // Echo questions and questions that keep the question word in place.
    ['colors-1', 'en', 'This cup is what color?'],
    ['colors-1', 'de', 'Diese Tasse hat welche Farbe?'],
    ['classroom-phrases-6', 'de', 'Dieses Wort bedeutet was?'],
    ['classroom-phrases-6', 'ru', 'Это слово означает что?'],
    ['city-services-2', 'ar', 'يغلق هذا المكان في أيّ ساعة؟'],
    ['introductions-3', 'ar', 'أنت من أين؟'],
    // Orders that only sound right with emphasis or a contrast.
    ['dietary-needs-2', 'en', 'Meat, I do not eat.'],
    ['bakery-1', 'en', 'Today, was this bread baked?'],
    ['where-things-are-2', 'en', 'Under the table is the bag.'],
    ['belongings-3', 'en', 'On the table is the book.'],
    ['wellbeing-5', 'de', 'Kopfschmerzen habe ich.'],
    ['travel-1', 'de', 'Ausgefallen ist mein Zug.'],
    ['family-2', 'de', 'Zur Schule geht meine jüngere Schwester.'],
    ['plans-5', 'ru', 'Вам я позвоню позже.'],
    ['telling-time-5', 'ar', 'إلى قليل من الوقت أحتاج.'],
    ['hotel-2', 'ar', 'في السعر، هل الفطور مشمول؟'],
    ['belongings-1', 'ar', 'حقيبتي هذه.'],
    ['family-1', 'ar', 'أخي الأكبر هذا.'],
    ['dietary-needs-2', 'uz', 'Göşt men yemayman.'],
    ['travel-options-3', 'tr', 'Ek ücret bagaj için var mı?'],
    // Orders that turn "the" into "a".
    ['where-things-are-2', 'ru', 'Под столом сумка.'],
    ['belongings-3', 'ru', 'На столе книга.'],
    ['apartment-4', 'tr', 'İki sandalye pencerenin yanında var.'],
    ['apartment-4', 'uz', 'Ikkita stul deraza yonida bor.'],
    // "It" before the words it stands for.
    ['meeting-summary-6', 'en', 'Put it on the agenda for the next meeting if any issue is still unresolved.'],
    // Turkish and Uzbek orders that continue after the verb.
    ['wellbeing-5', 'tr', 'Ağrıyor başım.'],
    ['free-time-4', 'tr', 'Ne yaparsınız boş zamanınızda?'],
    ['messages-6', 'tr', 'Teşekkür ederim haber verdiğiniz için.'],
    ['cooking-4', 'uz', 'Soling ozgina tuz.'],
    ['learning-strategies-4', 'uz', 'Rejaga rioya qilişim osonroq böladi, har kuni ön daqiqa ajratsam.'],
    ['hotel-6', 'tr', 'Daha sessiz bir oda alabilir miyim, varsa?'],
    ['news-reports-2', 'uz', 'Quriliş kelasi oy tugaydi, xabarga köra.'],
    // A future or question clause after a condition needs فـ once the condition comes first.
    ['changing-plans-6', 'ar', 'إذا تغيّر شيء، سأخبرك.'],
    ['hotel-6', 'ar', 'إن توفّرت، هل يمكنني الحصول على غرفة أهدأ؟']
  ];
  const natural = [
    // A courtesy word or a tag such as "I think" may move.
    ['problems-1', 'tr', 'Bir hata olmuş sanırım.'],
    ['numbers-6', 'uz', 'Uni yozib qöying, iltimos.'],
    ['directions-6', 'en', 'Please stop here.'],
    // A time phrase may set the scene, and German may start with another part of the sentence.
    ['routine-4', 'uz', 'Soat ön ikkida tuşlik tanaffusim boşlanadi.'],
    ['routine-4', 'tr', 'Saat on ikide öğle aram başlıyor.'],
    ['routine-4', 'ru', 'В полдень начинается мой обеденный перерыв.'],
    ['learning-strategies-4', 'uz', 'Ön daqiqa har kuni ajratsam, rejaga rioya qilişim osonroq böladi.'],
    ['describing-change-2', 'de', 'Ein paar Wochen hat es gedauert, bis ich mich an den neuen Alltag gewöhnt hatte.'],
    ['colors-3', 'de', 'Mir gehört das rote Buch.'],
    // English may start with where a room or an entrance is.
    ['apartment-2', 'en', 'Next to the living room is the kitchen.'],
    ['apartment-5', 'en', 'Upstairs is the bathroom.'],
    ['city-services-5', 'en', 'At the back of the building is the entrance.'],
    ['inside-a-building-5', 'en', 'At the end of the corridor is the door.'],
    // The same words moved back in front of the verb.
    ['hotel-6', 'tr', 'Daha sessiz bir oda varsa alabilir miyim?'],
    ['news-reports-2', 'uz', 'Quriliş, xabarga köra, kelasi oy tugaydi.']
  ];
  for (const [id, code, answer] of unnatural) {
    const label = id + ' ' + code + ': ' + answer;
    assert.ok(!(alternativeOrders[id]?.[code] ?? []).includes(answer), label + ' is not listed');
    let fitted = false;
    for (const form of speakerForms) {
      applySpeakerForms(form);
      const bank = makeWordBank(byId.get(id), code, () => 0.4);
      assert.equal(wordBankMatches(bank, bank.expected.map(tile => tile.id)), true, label + ' reference');
      const ids = idsFor(bank, answer, code);
      if (ids.includes(undefined)) continue;
      fitted = true;
      assert.equal(wordBankMatches(bank, ids), false, label + ' (' + form + ')');
    }
    applySpeakerForms('m');
    assert.ok(fitted, label + ' uses the given tiles');
  }
  for (const [id, code, answer] of natural) {
    const bank = makeWordBank(byId.get(id), code, () => 0.4);
    assert.equal(wordBankMatches(bank, idsFor(bank, answer, code)), true, id + ' ' + code + ': ' + answer);
  }
});

test('Turkish and Uzbek answers do not continue after the verb', () => {
  // Words after the verb are a spoken style, so those orders are marked wrong. Moving only
  // "please", "thanks", a vocative name, or a tag such as "I think" is fine, as is swapping
  // two symmetric verb-final clauses joined by "ve" / "va".
  const tails = [['lütfen'], ['teşekkürler'], ['teşekkür', 'ederim'], ['iltimos'], ['rahmat'],
    ['sanırım'], ['bence'], ['umarım'], ['neyse', 'ki'], ['menimça'], ['tek', 'başına', 'değil'], ['alohida', 'emas'],
    ['Kerim']];
  const lastWord = words => {
    let end = words.length;
    const tail = () => tails.find(tail => tail.length < end &&
      tail.every((word, index) => words[end - tail.length + index] === word));
    for (let found = tail(); found; found = tail()) end -= found.length;
    return words[end - 1];
  };
  const symmetricClauseSwap = (order, reference, code) => {
    const conj = code === 'tr' ? 've' : 'va';
    const refIdx = reference.indexOf(conj);
    const ordIdx = order.indexOf(conj);
    if (refIdx <= 0 || ordIdx <= 0) return false;
    const refLeft = reference.slice(0, refIdx), refRight = reference.slice(refIdx + 1);
    const ordLeft = order.slice(0, ordIdx), ordRight = order.slice(ordIdx + 1);
    return JSON.stringify(ordLeft) === JSON.stringify(refRight) && JSON.stringify(ordRight) === JSON.stringify(refLeft);
  };
  // "Teşekkür ederim" can also be the verb itself, so the plain last words are compared first.
  const sameEnd = (order, reference, code) =>
    order.at(-1) === reference.at(-1) || lastWord(order) === lastWord(reference) || symmetricClauseSwap(order, reference, code);
  const byId = new Map([...phrases, ...dialogueReviewEntries].map(entry => [entry.id, entry]));
  let checked = 0;
  for (const code of ['tr', 'uz']) {
    for (const [id, languages] of Object.entries(alternativeOrders)) {
      const references = [byId.get(id).text[code], feminineForms[id]?.[code]].filter(Boolean)
        .map(text => tileWords(text, code));
      for (const order of languages[code] ?? []) {
        checked++;
        const words = tileWords(order, code);
        assert.ok(references.some(reference => sameEnd(words, reference, code)), id + ' ' + code + ': ' + order);
      }
    }
  }
  assert.ok(checked >= 200, 'the check covers the Turkish and Uzbek orders');
});

test('meaning-based dictation accepts reviewed word orders for both Russian speaker forms', () => {
  const unit = units.find(item => item.id === 'wellbeing');
  try {
    for (const [form, verb] of [['m', 'хотел'], ['f', 'хотела']]) {
      applySpeakerForms(form);
      const tasks = buildLessonActivities(unit, newCourse(), 'uz', 'ru', () => 0.3);
      const { entry, wordBank } = tasks.find(task => task.task === 'dictation');
      assert.equal(entry.id, 'wellbeing-6');
      const order = ['я', 'бы', verb, 'немного', 'отдохнуть'];
      const answer = order.map(word => wordBank.expected.find(tile => tile.text === word).id);
      assert.equal(wordBankMatches(wordBank, answer), true);
      assert.equal(wordBankMatches(wordBank, answer, { allowAlternatives: false }), false);
    }
  } finally {
    applySpeakerForms('m');
  }
});

test('Russian stress covers corrected words, hyphenated forms, and contextual homographs', () => {
  assert.equal(markRussianStress('Пока я ждал, начался дождь.', 'story-2'), 'Пока́ я ждал, начался́ дождь.');
  assert.equal(markRussianStress('Малика и Малики', 'story-leaking-tap-1'), 'Мали́ка и Мали́ки');
  assert.equal(markRussianStress('Они добрались домой раньше, чем ожидали.', 'story-route-home-5'), 'Они́ добрали́сь домо́й ра́ньше, чем ожида́ли.');
  assert.equal(markRussianStress('например', 'word-connectors-2'), 'наприме́р');
  assert.equal(markRussianStress('По-моему, из-за дождя кто-то или что-то кому-либо.'), 'По-мо́ему, и́з-за дождя́ кто́-то и́ли что́-то кому́-либо.');
  assert.equal(markRussianStress('Не могли бы вы проверить мою бронь?', 'problems-3'), 'Не могли́ бы вы прове́рить мою́ бронь?');
  assert.equal(markRussianStress('Я мою посуду каждый день.', 'home-chores-1'), 'Я мо́ю посу́ду ка́ждый день.');
  assert.equal(markRussianStress('До которого часа нужно освободить номер?', 'hotel-3'), 'До кото́рого ча́са ну́жно освободи́ть но́мер?');
  assert.equal(markRussianStress('Сейчас три часа.', 'telling-time-1'), 'Сейча́с три часа́.');
  assert.equal(markRussianStress('Для меня надёжность важнее цены.', 'compare-3'), 'Для меня́ надё́жность важне́е цены́.');
  assert.equal(markRussianStress('Посидим немного в тени?', 'outdoors-4'), 'Посиди́м немно́го в тени́?');
  assert.equal(markRussianStress('Управление провело опрос для экспресс-маршрута между семью и восемью утра.', 'story-survey-decision-4'),
    'Управле́ние провело́ опро́с для экспре́сс-маршру́та ме́жду семью́ и восемью́ утра́.');
  assert.equal(markRussianStress('Они живут в другом городе.', 'dialogue-family-1'),
    'Они́ живу́т в друго́м го́роде.');
  assert.equal(markRussianStress('Здорово! Где вы занимаетесь?', 'dialogue-free-time-1'),
    'Здо́рово! Где вы занима́етесь?');
  assert.equal(markRussianStress('Да, но когда вы узнаете его получше, он раскрывается.', 'dialogue-describing-people-1'),
    'Да, но когда́ вы узна́ете его́ полу́чше, он раскрыва́ется.');
  assert.equal(
    markRussianStress('Будь у меня больше времени, лучше было бы поехать на автобусе: он дешевле.', 'dialogue-compare-1'),
    'Будь у меня́ бо́льше вре́мени, лу́чше бы́ло бы пое́хать на авто́бусе: он деше́вле.'
  );
});

test('German word-bank tiles lowercase third-person Sie at sentence start while keeping formal Sie capitalized', () => {
  assert.equal(tileWords('Sie ist gerade nicht an ihrem Platz.', 'de')[0], 'sie');
  assert.equal(tileWords('Sie hilft immer anderen.', 'de')[0], 'sie');
  assert.equal(tileWords('Sie können mit Karte bezahlen.', 'de')[0], 'Sie');
  assert.equal(tileWords('Sie sind bereit.', 'de')[0], 'Sie');
});
