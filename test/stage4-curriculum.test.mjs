import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { basename, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { codes, languages } from '../dist/content.mjs';
import { path as publishedPath } from '../dist/journey.mjs';
import { searchText } from '../dist/engine.mjs';
import { aidWords } from '../dist/reading-aid.mjs';
import { markRussianStress } from '../dist/russian-stress.mjs';
import { lessonExchanges } from '../dist/dialogues.mjs';
import { stage4Catalog as catalog, lessonTopics } from '../curriculum/v2/index.mjs';
import { levelPlan, morphology, stepDescriptions } from '../curriculum/v2/levels.mjs';
import { v2ReviewedWritingPrompts, v2WordOrders } from '../curriculum/v2/writing.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const lowerUnits = catalog.path.flatMap(step => step.units);
const lowerStories = catalog.path.flatMap(step => step.stories);
const words = catalog.wordGroups.flatMap(group => group.words);
const registerValues = new Set(['polite', 'casual', 'mixed']);

function translations(text, label) {
  assert.deepEqual(Object.keys(text), codes, label);
  for (const language of codes) assert.ok(text[language]?.trim(), label + ' ' + language);
  assert.doesNotMatch(text.uz, /[OoGg][ʻʼʹ‘’'`]|sh|ch/i, label + ' Uzbek spelling');
  assert.doesNotMatch(text.ar, /\?/u, label + ' Arabic punctuation');
}

function distinct(entries, label) {
  for (const lang of codes) {
    const seen = new Map();
    for (const entry of entries) {
      const key = searchText(entry.text[lang]);
      assert.ok(key && !seen.has(key), label + ' ' + lang + ': ' + entry.id + ' duplicates ' + seen.get(key));
      seen.set(key, entry.id);
    }
  }
}

function readingAid(entry, label, missingStress) {
  const ar = aidWords(entry.text.ar);
  assert.ok(entry.romanization?.trim(), label + ' Arabic reading aid');
  assert.equal(aidWords(entry.romanization).length, ar.length, label + ' Arabic reading aid alignment');
  const unstressed = [...markRussianStress(entry.text.ru, entry.id).matchAll(/[а-яё\u0301]+/giu)]
    .map(([word]) => word)
    .filter(word => (word.match(/[аеёиоуыэюя]/giu) ?? []).length > 1 && !word.includes('\u0301'));
  for (const word of unstressed) missingStress.add(word.toLowerCase());
}

test('Stage 4 supplies the approved first ten levels beside the published catalog', () => {
  assert.equal(publishedPath.length, 8);
  assert.equal(catalog.path.length, 10);
  assert.equal(levelPlan.length, 20);
  assert.equal(stepDescriptions.length, 20);
  assert.equal(morphology.length, 20);
  assert.equal(new Set(levelPlan.flatMap(row => row.lessons)).size, 100);
  assert.equal(new Set(levelPlan.flatMap(row => row.stories)).size, 42);
  assert.equal(lowerUnits.filter(unit => unit.v1Level === undefined).length, 18);
  assert.equal(lowerStories.filter(story => story.v1Level === undefined).length, 7);
  for (const step of catalog.path) {
    const row = levelPlan[step.level - 1];
    assert.deepEqual(step.units.map(unit => unit.id), row.lessons);
    assert.deepEqual(step.stories.map(story => story.id), row.stories);
    assert.equal(step.phrases.length, 30);
    assert.ok(step.wordGroups.length >= 5 && step.wordGroups.length <= 7, 'Level ' + step.level + ' word groups');
    assert.ok(step.stories.length >= 2);
    for (const unit of step.units) {
      assert.equal(unit.level, step.level);
      assert.equal(unit.phrases.length, 6);
      assert.ok(lessonTopics[unit.id].length, unit.id + ' vocabulary');
    }
  }
  for (const [index, description] of stepDescriptions.entries()) translations(description, 'Level ' + (index + 1));
  for (const unit of catalog.units) assert.ok(registerValues.has(unit.register), unit.id);
});

test('legacy IDs and earned-access coordinates survive every catalog move', () => {
  const units = new Map(catalog.units.map(unit => [unit.id, unit]));
  const groups = new Map(catalog.wordGroups.map(group => [group.id, group]));
  const entries = new Map(words.map(word => [word.id, word]));
  const stories = new Map(catalog.stories.map(story => [story.id, story]));
  assert.equal(entries.size, words.length);
  for (const step of publishedPath) {
    for (const [index, unit] of step.units.entries()) {
      const next = units.get(unit.id);
      assert.deepEqual([next.v1Level, next.v1Order], [step.level, index], unit.id);
      assert.deepEqual(next.phrases.map(entry => entry.id), unit.phrases.map(entry => entry.id), unit.id);
      assert.equal(next.icon, unit.icon, unit.id);
      assert.equal(unit.level, step.level);
    }
    for (const group of step.wordGroups) {
      assert.equal(groups.get(group.id).v1Level, step.level, group.id);
      for (const word of group.words) {
        assert.equal(entries.get(word.id).v1Level, step.level, word.id);
        assert.equal(word.level, step.level);
      }
    }
    for (const story of step.stories) {
      const next = stories.get(story.id);
      assert.equal(next.v1Level, step.level, story.id);
      assert.deepEqual(next.lines.map(entry => entry.id), story.lines.map(entry => entry.id), story.id);
    }
  }
  const groupWith = id => catalog.wordGroups.find(group => group.words.some(word => word.id === id)).id;
  const moves = {
    'word-comparison-1': 'counting-and-prices', 'word-comparison-2': 'counting-and-prices',
    'word-comparison-5': 'scheduling', 'word-comparison-7': 'city', 'word-comparison-8': 'city',
    'word-travel-1': 'urban-transport', 'word-travel-2': 'urban-transport', 'word-travel-8': 'urban-transport'
  };
  for (const [word, group] of Object.entries(moves)) assert.equal(groupWith(word), group);
  assert.deepEqual(lessonTopics['days-and-dates'], ['days', 'months']);
  assert.deepEqual(lessonTopics['seasons-and-weather'], ['weather', 'seasons-and-time']);
  assert.deepEqual(lessonTopics.routine, ['plans-and-frequency']);
  assert.equal(groups.get('travel').words.length, 5);
  assert.equal(groups.get('comparison').words.length, 6);
  assert.equal(groups.get('urban-transport').words.length, 8);
  assert.equal(units.get('greetings').phrases[0].text.ru, 'Привет!');
  assert.match(units.get('hosting-meal').phrases[0].text.ar, /^تعالَ/u);
  assert.equal(entries.get('word-pronouns-5').text.de, 'sie (sie sind)');
});

test('Stage 4 vocabulary and phrases remain distinct across all six languages', () => {
  distinct(words, 'vocabulary');
  distinct(catalog.units.flatMap(unit => unit.phrases), 'phrases');
  const firstUse = new Map();
  for (const unit of catalog.units) {
    for (const phrase of unit.phrases) {
      for (const token of phrase.text.en.toLowerCase().match(/[a-z’']+/g) ?? []) {
        firstUse.set(token, Math.min(firstUse.get(token) ?? Infinity, unit.level));
      }
    }
  }
  const late = words.filter(word => word.level > (firstUse.get(word.text.en.toLowerCase()) ?? Infinity) + 4);
  assert.deepEqual(late.map(word => word.id), []);
  assert.equal(words.filter(word => word.v1Level && !word.text.en.includes(' ')).length, 422);
  for (const group of catalog.wordGroups) assert.ok(group.words.length >= 5, group.id);
});

test('new lessons and readings carry localized text and reading aids', () => {
  const missingStress = new Set();
  for (const unit of lowerUnits.filter(unit => unit.v1Level === undefined)) {
    translations(unit.title, unit.id + ' title');
    translations(unit.description, unit.id + ' description');
    for (const entry of [...unit.phrases, ...unit.distractors]) {
      translations(entry.text, entry.id);
      readingAid(entry, entry.id, missingStress);
    }
    const exchanges = lessonExchanges(unit);
    assert.ok(exchanges.length, unit.id + ' dialogue');
    for (const { reply } of exchanges) {
      translations(reply.text, reply.id);
      readingAid(reply, reply.id, missingStress);
    }
  }
  for (const word of words.filter(word => word.v1Level === undefined)) {
    translations(word.text, word.id);
    readingAid(word, word.id, missingStress);
  }
  const freshStories = lowerStories.filter(story => story.v1Level === undefined);
  assert.equal(new Set(freshStories.map(story => story.genre)).size, 7);
  for (const story of freshStories) {
    translations(story.title, story.id + ' title');
    translations(story.description, story.id + ' description');
    for (const line of story.lines) {
      translations(line.text, line.id);
      readingAid(line, line.id, missingStress);
    }
    assert.ok(story.questions.some(question => question.kind !== 'detail'), story.id);
    assert.equal(story.questions.length, 3, story.id);
    const [questionIndex, ...evidence] = story.telegramQuestion;
    assert.deepEqual(evidence, story.questions[questionIndex].evidence);
    for (const [index, question] of story.questions.entries()) {
      assert.equal(question.choices.length, 3, story.id);
      assert.ok(question.evidence.length && question.evidence.every(line =>
        Number.isInteger(line) && line >= 0 && line < story.lines.length), story.id);
      const label = story.id + ' question ' + index;
      const entries = [question.prompt, ...question.choices];
      for (const entry of entries) {
        translations(entry.text ?? entry, label);
        if (story.level >= 8 && index > 0) readingAid(entry, label, missingStress);
      }
      distinct(question.choices.map((choice, index) => ({ id: index, text: choice.text ?? choice })), label);
    }
  }
  assert.deepEqual([...missingStress].sort(), []);
});

test('ambiguous Russian stress is tied to the meaning of the catalog entry', () => {
  for (const [id, word, stressed] of [
    ['countries-and-languages-3', 'дома', 'до́ма'],
    ['counting-and-prices-1', 'стоит', 'сто́ит'],
    ['days-and-dates-4', 'среду', 'сре́ду'],
    ['story-morning-train-time-1', 'поезда', 'по́езда'],
    ['city-transport-2', 'выходите', 'выходи́те'],
    ['story-pharmacy-instructions-3', 'спросите', 'спроси́те'],
    ['doctor-visit-4', 'получите', 'полу́чите']
  ]) {
    assert.equal(markRussianStress(word, id), stressed, id);
    assert.equal(markRussianStress(word), word, 'stress needs context: ' + word);
  }
  assert.equal(markRussianStress('стоит', 'where-things-are-4'), 'стои́т');
});

test('reading answer length is balanced across the staged levels', () => {
  for (const lang of codes) {
    const ranks = [0, 0, 0];
    let questions = 0;
    for (const story of lowerStories) {
      for (const question of story.questions) {
        const [correct, ...wrong] = question.choices.map(choice => (choice.text ?? choice)[lang].length);
        ranks[wrong.every(n => n < correct) ? 0 : wrong.every(n => n > correct) ? 2 : 1]++;
        questions++;
      }
    }
    assert.ok(ranks.every(count => count / questions <= 0.55), lang + ' option-length balance');
  }
});

// Rehearse the authored data with the real exercise engine. Only the catalog
// exports and level descriptions are substituted in this test bundle.
async function rehearseStage4() {
  const exported = (name, value) => 'export const ' + name + ' = ' + JSON.stringify(value) + ';\n';
  const modules = new Map([
    ['content.mjs', "export { text as localized, phrase } from './catalog.mjs';\n" +
      exported('languages', languages) + exported('codes', codes) + exported('units', lowerUnits) +
      'export const phrases = units.flatMap(unit => unit.phrases);\n' +
      'export const lessonExamples = units.flatMap(unit => unit.examples ?? []);\n' +
      'export const lessonDistractors = units.flatMap(unit => unit.distractors ?? []);\n'],
    ['words.mjs', exported('wordGroups', catalog.path.flatMap(step => step.wordGroups)) +
      'export const words = wordGroups.flatMap(group => group.words);\n'],
    ['lesson-words.mjs', exported('lessonTopics', lessonTopics)],
    ['stories.mjs', exported('stories', lowerStories) +
      readFileSync(new URL('../dist/stories.mjs', import.meta.url), 'utf8').split('export const storyLines')[1]
        .replace(/^/u, 'export const storyLines')],
    ['word-orders.mjs', exported('alternativeOrders', v2WordOrders) +
      'export const reviewedWritingPromptIds = new Set(' + JSON.stringify([...v2ReviewedWritingPrompts]) + ');\n']
  ]);
  const descriptions = 'const stepDescriptions = ' + JSON.stringify(stepDescriptions.slice(0, 10)) + ';';
  const { outputFiles: [bundle] } = await build({
    stdin: {
      resolveDir: root,
      contents: [
        "export { path } from './dist/journey.mjs';",
        "export { makeQuestion, newCourse, searchText, sentencePunctuationClass, vocabShape } from './dist/engine.mjs';",
        "export { buildLessonActivities } from './dist/lesson-flow.mjs';",
        "export { checkpointQuestions, gapCandidates, practiceQuestion } from './dist/practice.mjs';",
        "export { createSkillRound } from './dist/skill-lab.mjs';",
        "export { lessonExchanges } from './dist/dialogues.mjs';",
        "export { makeWordBank, reviewedWritingPhrases, tileWords, wordBankMatches } from './dist/word-bank.mjs';"
      ].join('\n')
    },
    bundle: true, format: 'esm', platform: 'node', write: false,
    plugins: [{
      name: 'stage4-catalog',
      setup(builder) {
        builder.onLoad({ filter: /\/dist\/[^/]+\.mjs$/ }, ({ path }) => {
          const name = basename(path);
          if (modules.has(name)) return { contents: modules.get(name), loader: 'js', resolveDir: dirname(path) };
          if (name === 'journey.mjs') {
            const source = readFileSync(path, 'utf8');
            const original = /^const stepDescriptions = \[[^]*?^\];/mu;
            assert.match(source, original);
            return { contents: source.replace(original, descriptions), loader: 'js', resolveDir: dirname(path) };
          }
        });
      }
    }]
  });
  return import('data:text/javascript;base64,' + Buffer.from(bundle.contents).toString('base64'));
}

function randomSource(seed = 21) {
  return () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32);
}

function selectTiles(bank, words, label) {
  const remaining = [...bank.expected];
  assert.equal(words.length, remaining.length, label);
  return words.map(word => {
    const index = remaining.findIndex(tile => tile.text === word);
    assert.ok(index >= 0, label + ' missing tile ' + word);
    return remaining.splice(index, 1)[0].id;
  });
}

test('new writing prompts accept natural alternatives in all six languages', async () => {
  const app = await rehearseStage4();
  const units = app.path.flatMap(step => step.units);
  const entries = new Map(units.flatMap(unit => unit.phrases.map(entry => [entry.id, { unit, entry }])));
  for (const [id, language, natural, unnatural] of [
    ['helping-at-home-5', 'uz', 'Oşxonaga stullarni olib kel.', 'Oşxonaga stullarni kel olib.'],
    ['restaurant-problems-3', 'en', 'Could you warm the dish up?', 'You could warm up the dish.'],
    ['fruits-and-vegetables-6', 'ru', 'Пожалуйста, положите фрукты в отдельный пакет.',
      'Пожалуйста, положите фрукты отдельный в пакет.'],
    ['talking-with-friends-3', 'ar', 'يا لينا، هل أنتِ متفرّغة اليوم؟', 'لينا يا، هل أنتِ متفرّغة اليوم؟'],
    ['doctor-visit-3', 'tr', 'Lütfen doktora hangi ilaçları kullandığınızı söyleyin.',
      'Lütfen doktora kullandığınızı hangi ilaçları söyleyin.'],
    ['days-and-dates-4', 'de', 'Am Mittwoch findet der Unterricht statt.', 'Am Mittwoch der Unterricht findet statt.']
  ]) {
    const { unit, entry } = entries.get(id);
    const label = id + ' ' + language;
    assert.ok(app.reviewedWritingPhrases(unit.phrases, language).includes(entry), label);
    const bank = app.makeWordBank(entry, language, randomSource(), unit.phrases);
    const valid = selectTiles(bank, app.tileWords(natural, language), label);
    const invalid = selectTiles(bank, app.tileWords(unnatural, language), label);
    assert.ok(app.wordBankMatches(bank, valid), natural);
    assert.equal(app.wordBankMatches(bank, valid, { allowAlternatives: false }), false, natural);
    assert.equal(app.wordBankMatches(bank, invalid), false, unnatural);
  }
});

test('the staged catalog runs lessons, five-lesson checkpoints, and writing in every direction', async () => {
  const app = await rehearseStage4();
  const errors = new Set();
  let lessonCount = 0;
  const validChoices = (question, label, level) => {
    if (!question.options) return;
    const { entry, to, options, gap } = question;
    if (options.length !== 4 || new Set(options.map(option => app.searchText(option.text[to]))).size !== 4) {
      errors.add(label + ' distinct options');
    }
    if (!gap && !entry.id.startsWith('word-') &&
        options.some(option => app.sentencePunctuationClass(entry.text[to]) !== app.sentencePunctuationClass(option.text[to]))) {
      errors.add(label + ' punctuation');
    }
    if (entry.id.startsWith('word-') && level > 1 &&
        options.some(option => app.vocabShape(entry) !== app.vocabShape(option))) {
      errors.add(label + ' word shape');
    }
  };
  assert.equal(app.path.length, 10);
  for (const step of app.path) {
    for (const base of codes) for (const target of codes) {
      if (base === target) continue;
      const course = app.newCourse();
      course.journey = { level: step.level };
      const random = randomSource();
      for (const unit of step.units) {
        lessonCount++;
        const label = unit.id + ' ' + base + '>' + target;
        const tasks = app.buildLessonActivities(unit, course, base, target, random);
        assert.ok(tasks.some(task => task.task === 'word-meaning'), label + ' vocabulary');
        for (const question of tasks) validChoices(question, label + ' ' + question.entry.id, step.level);
        for (const entry of unit.phrases) {
          const question = app.makeQuestion(unit.phrases, entry, 1, base, target, random, { course, inLesson: true });
          validChoices(question, label + ' ' + entry.id);
          if (question.options.some(option => option.level > step.level)) errors.add(label + ' future choice');
        }
        for (const { cue, reply } of app.lessonExchanges(unit)) {
          assert.ok(cue.text[base] && reply.text[target], label + ' exchange');
        }
      }
      const checkpoint = app.checkpointQuestions(step.level, base, target, random, course);
      assert.equal(checkpoint.length, 12, 'Level ' + step.level + ' ' + base + '>' + target);
      assert.equal(new Set(checkpoint.map(item => item.studyEntry?.id ?? item.entry.id)).size, 12);
      for (const question of checkpoint) validChoices(question, 'checkpoint ' + question.entry.id + ' ' + base + '>' + target, step.level);
      for (const assessment of [true, false]) {
        const round = app.createSkillRound('writing', course, base, target, assessment, random);
        assert.equal(round.tasks.length, 5, 'Level ' + step.level + ' ' + base + '>' + target);
        for (const task of round.tasks) {
          assert.ok(task.wordBank.expected.length > 1);
          assert.ok(app.wordBankMatches(task.wordBank, task.wordBank.expected.map(tile => tile.id)));
        }
      }
    }
  }
  assert.equal(lessonCount, 1500);
  assert.deepEqual([...errors], []);
  for (const unit of app.path.flatMap(step => step.units).filter(unit => !unit.v1Level)) {
    for (const target of codes) {
      assert.ok(app.reviewedWritingPhrases(unit.phrases, target).length >= 2, unit.id + ' ' + target);
      for (const entry of unit.phrases.filter(entry => v2WordOrders[entry.id]?.[target])) {
        const bank = app.makeWordBank(entry, target, randomSource());
        assert.equal(bank.alternatives.length, v2WordOrders[entry.id][target].length, entry.id + ' ' + target);
        for (const order of bank.alternatives) {
          const ids = selectTiles(bank, order, entry.id + ' ' + target);
          assert.ok(app.wordBankMatches(bank, ids), entry.id);
          assert.equal(app.wordBankMatches(bank, ids, { allowAlternatives: false }), false, entry.id);
        }
      }
    }
  }
});
