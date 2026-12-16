import { completed, makeQuestion, newCourse, searchText, shuffled } from './engine.mjs';
import { checkpointQuestionCount, dueForLevel, journeyFor, path, placementState, workingLevel } from './journey.mjs';
import { makeWordBank, tileWords, writingPhrases } from './word-bank.mjs';
import { readingAid, wordAid } from './reading-aid.mjs';
import { lessonExchanges } from './dialogues.mjs';
import { checkpointTransfer } from './checkpoint-transfer.mjs';

export const modes = {
  translation: { icon: 'swap', tone: 'lilac' },
  words: { icon: 'vocabulary', tone: 'mint' },
  gap: { icon: 'gap', tone: 'sand' },
  listen: { icon: 'volume', tone: 'peach' },
  match: { icon: 'match', tone: 'lilac' },
  reply: { icon: 'chat', tone: 'sky' }
};

// One shared sequence for all practice cards. Special skills and standard
// exercise modes deliberately share one grid rather than separate sections.
export const practiceCardOrder = [
  ['mode', 'translation'], ['mode', 'words'], ['skill', 'listening'],
  ['mode', 'gap'], ['skill', 'writing'], ['mode', 'listen'],
  ['skill', 'speaking'], ['mode', 'match'], ['mode', 'reply'], ['checkpoint', 'checkpoint']
];

const size = 6;

function randomItem(entries, random) {
  return entries[Math.floor(random() * entries.length)];
}

function wordTokens(text) {
  return [...text.matchAll(/[\p{L}\p{M}]+(?:[’‘'-][\p{L}\p{M}]+)*/gu)];
}

// Multiword phrases, so a gap still leaves some of the sentence as context.
export function gapCandidates(entries, target) {
  const multiword = entries.filter(entry => wordTokens(entry.text[target]).length > 1);
  return multiword.length ? multiword : entries;
}

const unitByPhrase = new Map(path.flatMap(step => step.units.flatMap(unit =>
  unit.phrases.map(entry => [entry.id, unit])
)));

const englishObjectPronouns = new Set(['it', 'this', 'that']);

function gapChoiceKey(word, target) {
  const key = searchText(word);
  // These can express the same referent in a translation. Avoid offering two
  // of them as if their difference always determines the correct answer.
  return target === 'en' && englishObjectPronouns.has(key) ? 'it' : key;
}

function gapQuestion(entry, group, index, base, target, random = Math.random, context = {}) {
  const phrase = entry.text[target];
  const tokens = wordTokens(phrase);
  if (!tokens.length) return { ...makeQuestion(group, entry, index, base, target, random, context), task: 'translation' };
  const capitalized = word => /^\p{Lu}/u.test(word);
  // tileWords lower-cases a word that is only capitalized because it opens its
  // own sentence, so no option stands out by its case alone.
  // Each candidate keeps the reading aid for its own word, so an option in a
  // script the learner is still learning is not a bare shape.
  const aidFor = new Map();
  const collectWords = items => items.filter(item => item.id !== entry.id && item.text?.[target]).flatMap(item => {
    const itemWords = tileWords(item.text[target], target);
    const itemAid = readingAid(item, target);
    itemWords.forEach((word, wordIndex) => {
      const roman = wordAid(word, target, itemAid, wordIndex);
      if (roman && !aidFor.has(word)) aidFor.set(word, roman);
    });
    return itemWords;
  }).filter(word => word.length > 1 && (target !== 'ar' || aidFor.has(word)));

  const unit = unitByPhrase.get(entry.id);
  const localWords = collectWords([...(group ?? []), ...(unit?.distractors ?? [])]);
  const level = entry.level ?? unit?.level ?? 1;
  const { course = null, inLesson = false } = context;
  let unlockedCache = null;
  const unlockedWords = () => {
    if (unlockedCache) return unlockedCache;
    const sameLevel = path[level - 1]?.units.filter(other =>
      other.id !== unit?.id && (course ? completed(other, course) : !inLesson)
    ).flatMap(other => other.phrases) ?? [];
    const earlier = [];
    for (let prior = level - 1; prior >= 1; prior--) {
      earlier.push(...(path[prior - 1]?.phrases ?? []));
    }
    unlockedCache = collectWords([...sameLevel, ...earlier]);
    return unlockedCache;
  };

  const adaptInitial = word => {
    const adapted = word[0].toLocaleUpperCase(target) + word.slice(1);
    const roman = aidFor.get(word);
    if (roman && !aidFor.has(adapted)) aidFor.set(adapted, roman[0].toUpperCase() + roman.slice(1));
    return adapted;
  };

  const tiersFor = (token, curatedChoices = [], adaptCase = false) => {
    const word = token[0];
    const wantCap = capitalized(word);
    const minLen = Math.max(2, Math.floor(word.length * 0.5));
    const maxLen = Math.ceil(word.length * 1.8);
    const inBand = candidate => candidate.length >= minLen && candidate.length <= maxLen;
    const sameCase = candidate => capitalized(candidate) === wantCap;
    const tiers = [
      curatedChoices.filter(choice => choice.length > 1 && (target !== 'ar' || aidFor.has(choice))),
      localWords.filter(candidate => sameCase(candidate) && inBand(candidate)),
      localWords.filter(sameCase),
      () => unlockedWords().filter(candidate => sameCase(candidate) && inBand(candidate)),
      () => unlockedWords().filter(sameCase)
    ];
    if (adaptCase && wantCap) {
      tiers.push(() => [...localWords, ...unlockedWords()]
        .filter(candidate => !capitalized(candidate)).map(adaptInitial));
    }
    return tiers;
  };

  const hasThreeDistractors = (token, curatedChoices = [], adaptCase = false) => {
    const seen = new Set([gapChoiceKey(token[0], target)]);
    for (const rawTier of tiersFor(token, curatedChoices, adaptCase)) {
      const tier = typeof rawTier === 'function' ? rawTier() : rawTier;
      for (const candidate of tier) {
        const key = gapChoiceKey(candidate, target);
        if (!key || seen.has(key)) continue;
        seen.add(key);
        if (seen.size >= 4) return true;
      }
    }
    return false;
  };

  let chosen = null;
  let chosenChoices = [];
  let chosenAdapt = false;

  // 1. Curated grammar/collocation pivots on entry.gaps?.[target].
  const curatedSpecs = Array.isArray(entry.gaps?.[target]) ? entry.gaps[target] : [];
  if (curatedSpecs.length) {
    const validCurated = curatedSpecs.flatMap(spec => {
      const word = typeof spec === 'string' ? spec : spec?.word;
      const choices = Array.isArray(spec?.choices) ? spec.choices : [];
      return tokens.filter((token, idx) => (tokens.length === 1 || idx > 0) && token[0] === word &&
        hasThreeDistractors(token, choices, tokens.length === 1))
        .map(token => ({ token, choices, adapt: tokens.length === 1 }));
    });
    if (validCurated.length) {
      const picked = randomItem(validCurated, random);
      chosen = picked.token;
      chosenChoices = picked.choices;
      chosenAdapt = picked.adapt;
    }
  }

  // 2. Content-length non-initial tokens weighted toward >= 4-letter content words.
  if (!chosen && tokens.length > 1) {
    const minContent = target === 'ar' ? 2 : 3;
    const contentValid = tokens.slice(1)
      .filter(token => token[0].length >= minContent && hasThreeDistractors(token));
    if (contentValid.length) {
      const weighted = contentValid.flatMap(token => token[0].length >= 4 ? [token, token, token] : [token]);
      chosen = randomItem(weighted, random);
    }
  }

  // 3. Short-phrase non-initial fallback, then initial/single-word fallback.
  if (!chosen && tokens.length > 1) {
    const shortValid = tokens.slice(1).filter(token => hasThreeDistractors(token));
    if (shortValid.length) chosen = randomItem(shortValid, random);
  }
  if (!chosen && tokens.length === 1 && hasThreeDistractors(tokens[0], [], true)) {
    chosen = tokens[0];
    chosenAdapt = true;
  }

  // 4. Hard fallback to a standard 4-choice translation MCQ if < 3 distractors exist.
  if (!chosen) {
    return { ...makeQuestion(group, entry, index, base, target, random, context), task: 'translation' };
  }

  const entryAid = readingAid(entry, target);
  const option = (id, text, roman) => ({ id, text: { [target]: text },
    ...(roman ? { [target === 'ru' ? 'russianAid' : 'romanization']: roman } : {}) });
  const correct = option('gap-correct', chosen[0], wordAid(chosen[0], target, entryAid, tokens.indexOf(chosen)));
  const seen = new Set([gapChoiceKey(chosen[0], target)]);
  const choices = [correct];
  for (const rawTier of tiersFor(chosen, chosenChoices, chosenAdapt)) {
    const tier = typeof rawTier === 'function' ? rawTier() : rawTier;
    if (!tier.length) continue;
    for (const candidate of shuffled(tier, random)) {
      const key = gapChoiceKey(candidate, target);
      if (!key || seen.has(key)) continue;
      seen.add(key);
      choices.push(option('gap-' + choices.length, candidate, aidFor.get(candidate)));
      if (choices.length === 4) break;
    }
    if (choices.length === 4) break;
  }
  if (choices.length < 4) {
    return { ...makeQuestion(group, entry, index, base, target, random, context), task: 'translation' };
  }
  return {
    task: 'gap', entry: correct, studyEntry: entry, to: target, from: target,
    gap: { before: phrase.slice(0, chosen.index), after: phrase.slice(chosen.index + chosen[0].length) },
    options: shuffled(choices, random)
  };
}

// Map every reviewable entry ID to its eligible distractor pool.
// Checkpoint transfer entries use their level's ordinary lesson phrases so
// unencountered checkpoint sentences never leak into mixed practice distractors.
const questionGroups = new Map(path.flatMap(step => [
  ...step.units.flatMap(unit => unit.phrases.map(entry => [entry.id, unit.phrases])),
  ...step.units.flatMap(unit => lessonExchanges(unit)
    .map(({ reply }) => reply)
    .filter(entry => entry.id.startsWith('dialogue-'))
    .map(entry => [entry.id, unit.phrases])),
  ...step.wordGroups.flatMap(group => group.words.map(entry => [entry.id, group.words])),
  ...(checkpointTransfer[step.level] ?? []).map(entry => [entry.id, step.phrases])
]));

export function practiceSkill(mode) {
  if (mode === 'listen') return 'listening';
  return 'recognition';
}

export function practiceQuestion(mode, entry, index, base, target, random, group = questionGroups.get(entry.id) ?? path[(entry?.level ?? 1) - 1]?.phrases, context = {}) {
  if (!['translation', 'words', 'gap', 'listen'].includes(mode)) {
    throw new RangeError('Unknown practice question mode');
  }
  if (mode === 'gap') return gapQuestion(entry, group, index, base, target, random, context);
  if (mode === 'listen') return { ...makeQuestion(group, entry, 0, base, target, random, context), task: 'listen' };
  return makeQuestion(group, entry, index, base, target, random, context);
}

function nearbySteps(level, maxLevel) {
  return path.filter(step => step.level <= maxLevel)
    .sort((first, second) => Math.abs(first.level - level) - Math.abs(second.level - level));
}

export function practiceQuestions(mode, course, base, target, random = Math.random) {
  if (!Object.hasOwn(modes, mode) || ['match', 'reply'].includes(mode)) throw new RangeError('Unknown practice mode');
  const level = workingLevel(course, practiceSkill(mode));
  const entries = nearbySteps(level, journeyFor(course).level).flatMap(step => shuffled(
    mode === 'words' ? step.wordGroups.flatMap(group => group.words) : step.phrases,
    random
  ));
  const pool = mode === 'gap' ? gapCandidates(entries, target) : entries;
  return pool.slice(0, size).map((entry, index) =>
    practiceQuestion(mode, entry, index, base, target, random, undefined, { course }));
}

export function mixedQuestions(course, base, target, random = Math.random, now = Date.now()) {
  const journey = journeyFor(course);
  const current = path[journey.level - 1];
  const due = dueForLevel(course, now).slice(0, 2);
  const used = new Set(due.map(entry => entry.id));
  const priority = entry => journey.evidence[entry.id] === 1 ? 0 : journey.evidence[entry.id] ? 2 : 1;
  // Earlier levels keep their turn, so a learner who has reached the end of the
  // path is not left circling the forty-two phrases of the level they finished on.
  const revisit = shuffled(path.filter(step => step.level < journey.level)
    .flatMap(step => step.phrases).filter(entry => !used.has(entry.id)), random)
    .slice(0, Math.min(2, journey.level - 1));
  for (const entry of revisit) used.add(entry.id);
  const near = shuffled(current.phrases.filter(entry => !used.has(entry.id)), random)
    .sort((first, second) => priority(first) - priority(second))
    .slice(0, size - 1 - due.length - revisit.length);
  const nearModes = ['gap', 'listen', 'translation'];
  const multiword = near.findIndex(entry => wordTokens(entry.text[target]).length > 1);
  if (multiword > 0) [near[0], near[multiword]] = [near[multiword], near[0]];
  const questions = [...due, ...revisit].map((entry, index) =>
    practiceQuestion('translation', entry, index, base, target, random, undefined, { course }));
  for (const [index, entry] of near.entries()) {
    const mode = nearModes[index] ?? 'translation';
    questions.push(practiceQuestion(mode, entry, questions.length, base, target, random, undefined, { course }));
    used.add(entry.id);
  }
  const stretch = randomItem(gapCandidates(current.phrases.filter(entry => !used.has(entry.id)), target), random);
  questions.push(practiceQuestion('gap', stretch, questions.length, base, target, random, undefined, { course }));
  return questions;
}

// Next adaptive question for two-stage bracketed placement, picking an unused
// lesson at the currently probed level so a tie-breaker uses a third lesson.
export function nextPlacementQuestion(answers, base, target, random = Math.random, usedUnitIds = new Set()) {
  const state = placementState(answers);
  if (state.settled || !state.nextLevel) return null;
  const step = path[state.nextLevel - 1];
  const unused = step.units.filter(unit => !usedUnitIds.has(unit.id));
  const unit = randomItem(unused.length ? unused : step.units, random);
  usedUnitIds.add(unit.id);
  const question = practiceQuestion('translation', randomItem(unit.phrases, random), answers.length, base, target, random);
  return { ...question, level: state.nextLevel, unitId: unit.id };
}

// Two questions per level, in level order, from two different lessons of that level.
export function placementQuestions(base, target, random = Math.random) {
  return path.flatMap(step => shuffled(step.units, random).slice(0, 2)).map((unit, index) => ({
    ...practiceQuestion('translation', randomItem(unit.phrases, random), index, base, target, random),
    level: unit.level,
    unitId: unit.id
  }));
}

// Sentence building from the base-language meaning, as in a lesson's writing task.
export function writingQuestion(unit, entry, base, target, random = Math.random, levelPool = null) {
  return {
    task: 'write', entry, from: base, to: target,
    wordBank: makeWordBank(entry, target, random, unit.phrases, levelPool ? { levelPool } : undefined)
  };
}

// Six lesson items covering every lesson (two translation, two gap, two word-bank
// writing), two unseen transfer items from the level's checkpoint recombination pool,
// and four POS-matched vocabulary items from distinct groups (12 total, 10/12 to pass).
export function checkpointQuestions(level, base, target, random = Math.random, course = null) {
  const step = path[level - 1];
  if (!Number.isInteger(level) || !step) throw new RangeError('Invalid test level');
  const context = { course: course ?? newCourse() };
  const transferPool = checkpointTransfer[level] ?? [];
  const transferCount = Math.min(2, transferPool.length);
  const allTasks = ['translation', 'gap', 'write', 'translation', 'gap', 'write', 'translation', 'translation'];
  const tasks = allTasks.slice(0, 8 - transferCount);
  const lessons = shuffled(step.units, random);
  const extraTasks = tasks.slice(lessons.length);
  const writingFor = unit => writingPhrases(unit.phrases, target)[0];
  const extraWritingCount = extraTasks.filter(task => task === 'write').length;
  // Save an established writing prompt for each extra writing slot when available.
  const reservedWriting = extraWritingCount ? new Set(lessons
    .filter((unit, index) => tasks[index] !== 'write' && unit.phrases.length > 1)
    .map(writingFor).filter(Boolean).slice(0, extraWritingCount)) : new Set();
  const plan = lessons.map((unit, index) => {
    const task = tasks[index];
    const writing = task === 'write' && writingFor(unit);
    if (writing) return { unit, entry: writing, task };
    const pool = unit.phrases.filter(entry => !reservedWriting.has(entry));
    const entry = randomItem(task === 'gap' ? gapCandidates(pool, target) : pool, random);
    return { unit, entry, task: task === 'write' ? 'translation' : task };
  });
  const used = new Set(plan.map(item => item.entry.id));
  const extraPhrases = shuffled(step.phrases.filter(entry => !used.has(entry.id)), random);
  for (const task of extraTasks) {
    const pool = extraPhrases.filter(entry => !reservedWriting.has(entry));
    const candidate = task === 'write' ? extraPhrases.find(entry => reservedWriting.has(entry))
      : task === 'gap' ? gapCandidates(pool, target)[0] : pool[0];
    const entry = candidate ?? pool[0];
    if (!entry) break;
    plan.push({ unit: step.units.find(unit => unit.phrases.includes(entry)), entry,
      task: candidate ? task : 'translation' });
    extraPhrases.splice(extraPhrases.indexOf(entry), 1);
  }
  const levelPool = level >= 8 ? step.phrases : null;
  const questions = plan.map(({ unit, entry, task }, index) => task === 'write'
    ? writingQuestion(unit, entry, base, target, random, levelPool)
    : practiceQuestion(task, entry, index, base, target, random, unit.phrases, context));
  // Prefer untested checkpoint transfer sentences on retries until the level pool is exhausted.
  const seenTransfer = course?.cards ?? {};
  const chosenTransfer = [
    ...shuffled(transferPool.filter(entry => !seenTransfer[entry.id]), random),
    ...shuffled(transferPool.filter(entry => seenTransfer[entry.id]), random)
  ].slice(0, transferCount);
  for (const [transferIndex, entry] of chosenTransfer.entries()) {
    questions.push({
      ...practiceQuestion('translation', entry, transferIndex, base, target, random, transferPool, context),
      transfer: true
    });
  }
  for (const group of shuffled(step.wordGroups, random).slice(0, 4)) {
    questions.push(makeQuestion(group.words, randomItem(group.words, random), questions.length, base, target, random, context));
  }
  return shuffled(questions, random);
}

// Conversation practice uses the lesson's own phrases as distractors. A curated
// exchange can limit or substitute same-level distractors when another lesson
// phrase would also answer the cue.
export function replyQuestions(course, base, target, random = Math.random) {
  const level = workingLevel(course, 'recognition');
  const pool = nearbySteps(level, journeyFor(course).level)
    .flatMap(step => shuffled(step.units, random))
    .flatMap(unit => lessonExchanges(unit));
  return pool.slice(0, size).map(({ cue, reply, distractors }) => {
    const others = shuffled(distractors, random).slice(0, 3);
    return {
      task: 'reply', cue, entry: reply, from: target, to: target,
      options: shuffled([reply, ...others], random)
    };
  });
}

// Fixed v2 quiz-language bands: Levels 1-7 use base; Levels 8-12 ask Q0 in base
// and Q1+ in paraphrased target; Levels 13-20 ask 100% in paraphrased target.
export function readingQuestions(story, base, target = base, random = Math.random) {
  if (typeof target === 'function') { random = target; target = base; }
  return story.questions.map(({ prompt, choices, kind = 'detail' }, index) => {
    const lang = story.level >= 13 || (story.level >= 8 && index >= 1) ? target : base;
    const promptEntry = prompt.text
      ? { ...prompt, id: story.id + '-' + index + '-prompt' }
      : { id: story.id + '-' + index + '-prompt', text: prompt };
    const answers = choices.map((entry, choice) => entry.text
      ? { ...entry, id: story.id + '-' + index + '-' + choice }
      : { id: story.id + '-' + index + '-' + choice, text: entry });
    return {
      task: 'reading',
      prompt: promptEntry.text[lang],
      promptEntry,
      entry: answers[0],
      options: shuffled(answers, random),
      from: lang,
      to: lang,
      thinking: kind
    };
  });
}

export function matchRound(course, random = Math.random) {
  const level = workingLevel(course, 'recognition');
  const group = randomItem(path[level - 1].wordGroups, random);
  const entries = shuffled(group.words, random).slice(0, 5);
  return { group, baseCards: shuffled(entries, random), targetCards: shuffled(entries, random) };
}

export function normalizeSpelling(text, language) {
  let clean = text.trim().normalize('NFC').toLocaleLowerCase(language).replace(/[‘’ʻʼ]/g, "'");
  if (language === 'ar') clean = clean.replace(/[\p{M}ـ]/gu, '');
  return clean;
}
