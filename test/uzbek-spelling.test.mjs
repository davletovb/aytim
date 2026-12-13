import test from 'node:test';
import assert from 'node:assert/strict';
import { uzbekSpelling, earlierUzbekSpelling } from '../dist/uzbek-spelling.mjs';
import { audioTextVersion, speechText } from '../dist/browser-speech.mjs';
import * as content from '../dist/content.mjs';
import { words } from '../dist/words.mjs';
import { stories } from '../dist/stories.mjs';
import { dialogueReviewEntries } from '../dist/engine.mjs';
import { copy } from '../dist/copy.mjs';
import { path } from '../dist/journey.mjs';
import { alternativeOrders } from '../dist/word-orders.mjs';
import { languageNotes } from '../dist/language-notes.mjs';
import { levelGrammarNotes, pairGrammarNotes, phraseGrammarHints } from '../dist/grammar-hints.mjs';
import { vocabularyEntries } from '../dist/vocabulary.mjs';
import { resolveAudio } from '../src/speech.mjs';
import { chatLanguage } from '../src/telegram-navigation.mjs';
import { stepDescriptions } from '../dist/v2-levels.mjs';

// Every string written in Uzbek: the innermost language key on its path is uz.
function uzbekTexts(value, trail = [], found = [], seen = new Set()) {
  if (typeof value === 'string') {
    if (trail.findLast(part => content.codes.includes(part)) === 'uz') found.push({ path: trail.join('.'), text: value });
    return found;
  }
  if (!value || typeof value !== 'object' || seen.has(value)) return found;
  seen.add(value);
  for (const [key, child] of Object.entries(value)) uzbekTexts(child, [...trail, key], found, seen);
  return found;
}

// A note can quote words in the language being taught. Match whole words across
// translations, allowing different capitalization and punctuation.
function withoutQuotedWords(text, examples) {
  const normalize = word => word.replace(/[.,:;?!…«»()]/gu, '').toLowerCase();
  const quotedWords = new Set(examples.split(/\s+/u).map(normalize));
  return text.split(/\s+/u).filter(word => !quotedWords.has(normalize(word))).join(' ');
}

test('the earlier Uzbek spelling becomes the 2026 alphabet, whatever apostrophe was typed', () => {
  for (const typed of ["O'zbekiston", 'Oʻzbekiston', 'O‘zbekiston', 'O’zbekiston', 'O`zbekiston', 'Özbekiston', 'Özbekiston'])
    assert.equal(uzbekSpelling(typed), 'Özbekiston', typed);
  assert.equal(uzbekSpelling("o'g'il"), 'öğil');
  assert.equal(uzbekSpelling('Shahar, shahar, SHAHAR'), 'Şahar, şahar, ŞAHAR');
  assert.equal(uzbekSpelling('Choy, choy, CHOY'), 'Çoy, çoy, ÇOY');
  assert.equal(uzbekSpelling('Is’hoq san’at va e’lon haqida gapirdi.'), 'Is’hoq san’at va e’lon haqida gapirdi.', 'the apostrophe stays, and s’h is two sounds');
  assert.equal(uzbekSpelling('Tong yangi.'), 'Tong yangi.', 'ng is still two letters');
  assert.equal(uzbekSpelling('Özbekça öçiring'), 'Özbekça öçiring');
});

test('speech engines get the earlier spelling their Uzbek voices know', () => {
  assert.equal(earlierUzbekSpelling('Özbekça, ğişt, şahar, ŞAHAR, çoy, Ç'), 'O‘zbekcha, g‘isht, shahar, SHAHAR, choy, Ch');
  assert.equal(speechText('Men şu yerda yaşayman.', 'uz'), 'Men shu yerda yashayman.');
  assert.equal(speechText('Şehir çok güzel.', 'tr'), 'Şehir çok güzel.', 'Turkish keeps its letters');
  // The same words in either alphabet are one recording, so cached audio stays valid.
  assert.equal(audioTextVersion('Men şu yerda yaşayman.', 'uz'), audioTextVersion('Men shu yerda yashayman.', 'uz'));
  const greeting = content.phrases.find(entry => entry.text.uz === 'Yaxşiman, rahmat.');
  assert.ok(greeting);
  assert.equal(resolveAudio(greeting.id, 'uz', 'f').spoken, 'Yaxshiman, rahmat.');
});

test('all of Aytim’s Uzbek is written in the 2026 alphabet', () => {
  assert.equal(content.languages.uz.name, 'Özbekça');
  assert.equal(chatLanguage('uz', 'uz'), 'Özbekça');
  assert.equal(chatLanguage('ru', 'uz'), 'Rusça');
  const texts = uzbekTexts({
    content, words, stories, dialogueReviewEntries, copy, path, alternativeOrders, stepDescriptions
  });
  assert.ok(texts.length > 2500, 'the walk reaches the 20-level catalog');
  const alphabetNote = languageNotes.uz.find(note => note.en.includes('alphabet reform'));
  assert.ok(alphabetNote?.uz.includes('Ö, ğ, ş va ç'), 'the notes on Uzbek explain the new letters');
  const earlier = /[OoGg][ʻʼʹ‘’'`]|sh|ch/i;
  const wording = texts.map(({ path, text }) => ({ path, text: text.replace(/\{[^{}]*\}/g, '') }));
  for (const { path, text } of wording) {
    assert.doesNotMatch(text, earlier, path);
    assert.doesNotMatch(text, /[ıü]/u, path + ' Turkish letter');
  }
  for (const [source, groups] of Object.entries({ languageNotes, levelGrammarNotes, phraseGrammarHints })) {
    for (const [group, notes] of Object.entries(groups)) {
      for (const [key, note] of Object.entries(notes)) {
        if (note === alphabetNote) continue;
        const target = source === 'phraseGrammarHints' ? key : group;
        const text = target === 'uz' ? note.uz : withoutQuotedWords(note.uz, note.en);
        assert.doesNotMatch(text, earlier, `${source}.${group}.${key}`);
      }
    }
  }
  for (const [pair, notes] of Object.entries(pairGrammarNotes)) {
    if (!pair.startsWith('uz>')) continue;
    // Pair notes have no English translation. These German examples use ch.
    for (const [index, note] of notes.entries()) {
      const text = pair === 'uz>de' ? withoutQuotedWords(note, 'ich Tisch') : note;
      assert.doesNotMatch(text, earlier, `pairGrammarNotes.${pair}.${index}`);
    }
  }
  // Nothing is lost when a voice is given the earlier spelling.
  for (const { path, text } of wording) assert.equal(uzbekSpelling(earlierUzbekSpelling(text)), text, path);
});

test('new v2 Uzbek words have no unintended single-letter confusables against legacy vocabulary', () => {
  const tokens = text => text.toLowerCase().match(/\p{L}+/gu) ?? [];
  const legacy = uzbekTexts({
    units: content.units.filter(u => u.v1Level),
    words: words.filter(w => w.v1Level),
    stories: stories.filter(s => s.v1Level)
  });
  const known = new Set(legacy.flatMap(({ text }) => tokens(text)));
  const confusable = { o: 'ö', ö: 'o', g: 'ğ', ğ: 'gv', v: 'ğ', s: 'ş', ş: 's', c: 'ç', ç: 'c' };
  // Genuine distinct Uzbek lexical pairs differing by a single reformed letter.
  const distinctPairs = new Set([
    'böl:bol', 'bölsa:bolsa', 'çiqiş:çiqis', 'çöziş:çoziş', 'oç:öç', 'oğir:ogir',
    'ol:öl', 'or:ör', 'oş:öş', 'ot:öt', 'oz:öz', 'qol:qöl', 'qöy:qoy', 'soğ:sog',
    'sol:söl', 'sor:sör', 'toğ:tog', 'tol:töl', 'töliq:toliq', 'tor:tör', 'toz:töz',
    'tur:tür', 'yöl:yol', 'yöq:yoq', 'boğ:bog', 'böş:boş', 'köp:kop', 'kör:kor',
    'köz:koz', 'mö’jiza:mo’jiza', 'öq:oq', 'örin:orin', 'öt:ot', 'öz:oz', 'söz:soz',
    'töğri:toğri', 'töla:tola', 'tölov:tolov', 'tört:tort', 'üşa:usa', 'yöqot:yoqot',
    'çoğ:çog', 'şoş:sos', 'boşqa:bosqa', 'köça:koça', 'öçir:oçir', 'öğil:ogil',
    'öqituvçi:oqituvçi', 'öşa:osa', 'söramoq:soramoq', 'töxtat:toxtat', 'yöriqnoma:yoriqnoma',
    'birinçi:birinci', 'ikkinçi:ikkinci', 'uçinçi:uçinci', 'törtinçi:törtinci', 'beşinçi:beşinci'
  ]);
  const fresh = uzbekTexts({
    units: content.units.filter(u => !u.v1Level),
    words: words.filter(w => !w.v1Level),
    stories: stories.filter(s => !s.v1Level),
    stepDescriptions
  });
  for (const { path: label, text } of fresh) {
    for (const word of tokens(text)) {
      if (known.has(word)) continue;
      for (const match of word.matchAll(/[oögğvsşcç]/gu)) {
        for (const letter of confusable[match[0]]) {
          const neighbor = word.slice(0, match.index) + letter + word.slice(match.index + 1);
          if (distinctPairs.has(word + ':' + neighbor) || distinctPairs.has(neighbor + ':' + word)) continue;
          assert.ok(!known.has(neighbor), label + ' Uzbek spelling: check ' + word + ' against ' + neighbor);
        }
      }
    }
  }
});

test('Luğat search finds Uzbek words typed in either spelling', () => {
  const groups = [{ id: 'city', level: 1, entries: [
    { id: 'city', text: { uz: 'şahar', tr: 'şehir', en: 'city' } },
    { id: 'reading', text: { uz: 'öqiş', tr: 'okuma', en: 'reading' } }
  ] }];
  const found = (query, base, target) => vocabularyEntries(groups, { cards: {}, journey: {} }, { query, base, target })
    .map(({ entry }) => entry.id);
  for (const query of ['shahar', 'şahar', 'SHAHAR']) assert.deepEqual(found(query, 'uz', 'en'), ['city'], query);
  for (const query of ["o'qish", 'o‘qish', 'öqiş', 'oqish']) assert.deepEqual(found(query, 'en', 'uz'), ['reading'], query);
  for (const query of ['şehir', 'sehir']) assert.deepEqual(found(query, 'uz', 'tr'), ['city'], query);
});
