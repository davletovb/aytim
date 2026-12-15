import { units } from './content.mjs';
import { lessonExchanges } from './dialogues.mjs';
import { path, accessibleLevel, lessonUnlocked, workingLevel } from './journey.mjs';
import { shuffled } from './engine.mjs';
import { makeWordBank, reviewedWritingPhrases, tileWords, writingPhrases } from './word-bank.mjs';
import { reviewedRespondReplyIds } from './word-orders.mjs';
import { uzbekSpelling } from './uzbek-spelling.mjs';
import { usesLegacyAssessments } from './curriculum-version.mjs';

// Skill practice is diagnostic, not a substitute for level checkpoints.
// None of these results can directly unlock a level.
export const skillModes = Object.freeze({
  listening: { icon: 'volume', tone: 'peach' },
  writing: { icon: 'pen', tone: 'lilac' },
  speaking: { icon: 'mic', tone: 'mint' }
});
export const skillRoundSize = 5;
const skillNames = Object.keys(skillModes);
const openSpeakingLevel = units.find(unit => unit.id === 'directions').level;
export const guidedResponseLevel = openSpeakingLevel;

export function createSkillRound(skill, course, base, target, assessment = false, random = Math.random) {
  if (!skillNames.includes(skill) || base === target) throw new RangeError('Invalid skill or language pair');
  const unlocked = accessibleLevel(course);
  const level = assessment ? unlocked : workingLevel(course, skill === 'listening' ? 'listening' : 'recall');
  const step = path[level - 1];
  if (!step) throw new RangeError('Invalid skill level');
  // Five different lesson contexts in each round. All content is already level-tagged.
  const tasks = [];
  const levelPool = level >= guidedResponseLevel ? step.phrases : null;
  for (const unit of shuffled(step.units, random)) {
    if (skill === 'writing' && level >= guidedResponseLevel && tasks.length % 2 === 1 && lessonUnlocked(course, unit)) {
      const exchanges = lessonExchanges(unit).filter(({ reply }) =>
        reviewedRespondReplyIds.has(reply?.id) &&
        reply?.text?.[base]?.trim() && reply?.text?.[target]?.trim() && tileWords(reply.text[target], target).length > 1
      );
      if (exchanges.length) {
        const { cue, reply } = shuffled(exchanges, random)[0];
        tasks.push({
          task: 'respond',
          cue,
          entry: reply,
          unitId: unit.id,
          context: unit.description,
          wordBank: makeWordBank(reply, target, random, unit.phrases, { levelPool }),
          openEnded: false,
          level
        });
        if (tasks.length === skillRoundSize) break;
        continue;
      }
    }
    const candidates = skill === 'writing' ? reviewedWritingPhrases(unit.phrases, target)
      : skill === 'listening' ? writingPhrases(unit.phrases, target) : unit.phrases;
    if (skill === 'writing' && !candidates.length) continue;
    const entry = shuffled(candidates.length ? candidates : unit.phrases, random)[0];
    tasks.push({
      ...(skill === 'writing' ? { task: 'write' } : {}),
      entry,
      unitId: unit.id,
      context: unit.description,
      wordBank: skill === 'writing' || skill === 'listening'
        ? makeWordBank(entry, target, random, unit.phrases, levelPool ? { levelPool } : undefined) : undefined,
      openEnded: skill === 'speaking' && level >= openSpeakingLevel && tasks.length % 2 === 1,
      level
    });
    if (tasks.length === skillRoundSize) break;
  }
  return { skill, level, assessment, tasks };
}

const numberWords = {
  en: { zero: '0', one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9', ten: '10', eleven: '11', twelve: '12', thirteen: '13', fourteen: '14', fifteen: '15', sixteen: '16', seventeen: '17', eighteen: '18', nineteen: '19', twenty: '20', thirty: '30', forty: '40', fifty: '50', sixty: '60', seventy: '70', eighty: '80', ninety: '90', hundred: '100', thousand: '1000' },
  uz: { nol: '0', bir: '1', ikki: '2', uç: '3', tört: '4', beş: '5', olti: '6', yetti: '7', sakkiz: '8', töqqiz: '9', ön: '10', yigirma: '20', öttiz: '30', qirq: '40', ellik: '50', oltmiş: '60', yetmiş: '70', sakson: '80', töqson: '90', yuz: '100', ming: '1000' },
  ru: { ноль: '0', один: '1', одна: '1', одно: '1', два: '2', две: '2', три: '3', четыре: '4', пять: '5', шесть: '6', семь: '7', восемь: '8', девять: '9', десять: '10', одиннадцать: '11', двенадцать: '12', тринадцать: '13', четырнадцать: '14', пятнадцать: '15', шестнадцать: '16', семнадцать: '17', восемнадцать: '18', девятнадцать: '19', двадцать: '20', тридцать: '30', сорок: '40', пятьдесят: '50', шестьдесят: '60', семьдесят: '70', восемьдесят: '80', девяносто: '90', сто: '100', тысяча: '1000', тысячу: '1000' },
  ar: { صفر: '0', واحد: '1', واحده: '1', اثنان: '2', اثنين: '2', اثنتان: '2', اثنتين: '2', ثلاثه: '3', ثلاث: '3', اربعه: '4', اربع: '4', خمسه: '5', خمس: '5', سته: '6', ست: '6', سبعه: '7', سبع: '7', ثمانيه: '8', ثماني: '8', ثمان: '8', تسعه: '9', تسع: '9', عشره: '10', عشر: '10', عشرون: '20', عشرين: '20', ثلاثون: '30', ثلاثين: '30', اربعون: '40', اربعين: '40', خمسون: '50', خمسين: '50', ستون: '60', ستين: '60', سبعون: '70', سبعين: '70', ثمانون: '80', ثمانين: '80', تسعون: '90', تسعين: '90', مئه: '100', مائه: '100', الف: '1000' },
  tr: { sıfır: '0', bir: '1', iki: '2', üç: '3', dört: '4', beş: '5', altı: '6', yedi: '7', sekiz: '8', dokuz: '9', on: '10', yirmi: '20', otuz: '30', kırk: '40', elli: '50', altmış: '60', yetmiş: '70', seksen: '80', doksan: '90', yüz: '100', bin: '1000' },
  de: { null: '0', eins: '1', zwei: '2', drei: '3', vier: '4', fünf: '5', sechs: '6', sieben: '7', acht: '8', neun: '9', zehn: '10', elf: '11', zwölf: '12', dreizehn: '13', vierzehn: '14', fünfzehn: '15', sechzehn: '16', siebzehn: '17', achtzehn: '18', neunzehn: '19', zwanzig: '20', dreißig: '30', vierzig: '40', fünfzig: '50', sechzig: '60', siebzig: '70', achtzig: '80', neunzig: '90', hundert: '100', einhundert: '100', tausend: '1000', eintausend: '1000' }
};

const compoundNumbers = {
  en: [['one thousand', '1000'], ['a thousand', '1000'], ['one hundred', '100'], ['a hundred', '100']],
  uz: [
    ['ön bir', '11'], ['ön ikki', '12'], ['ön uç', '13'], ['ön tört', '14'], ['ön beş', '15'],
    ['ön olti', '16'], ['ön yetti', '17'], ['ön sakkiz', '18'], ['ön töqqiz', '19'],
    ['bir yuz', '100'], ['bir ming', '1000']
  ],
  ar: [
    ['احد عشر', '11'], ['احدي عشره', '11'],
    ['اثنا عشر', '12'], ['اثني عشر', '12'], ['اثنتا عشره', '12'], ['اثنتي عشره', '12'],
    ['ثلاثه عشر', '13'], ['ثلاث عشره', '13'],
    ['اربعه عشر', '14'], ['اربع عشره', '14'],
    ['خمسه عشر', '15'], ['خمس عشره', '15'],
    ['سته عشر', '16'], ['ست عشره', '16'],
    ['سبعه عشر', '17'], ['سبع عشره', '17'],
    ['ثمانيه عشر', '18'], ['ثماني عشره', '18'], ['ثمان عشره', '18'],
    ['تسعه عشر', '19'], ['تسع عشره', '19']
  ],
  tr: [
    ['on bir', '11'], ['on iki', '12'], ['on üç', '13'], ['on dört', '14'], ['on beş', '15'],
    ['on altı', '16'], ['on yedi', '17'], ['on sekiz', '18'], ['on dokuz', '19'],
    ['bir yüz', '100'], ['bir bin', '1000']
  ]
};

// Comparison to a *reference sentence*, not an automated judgment of open-ended
// writing. Normalizes common speech-to-text orthography variants (Arabic vowel
// marks/hamza forms, Russian ё/е, Uzbek in the earlier spelling or the 2026
// alphabet with any apostrophe glyph, while keeping ö/o and ğ/g distinct, and
// cardinal numerals).
export function matchesReference(attempt, reference, target) {
  const digits = numberWords[target];
  const compounds = compoundNumbers[target];
  const normalize = value => {
    let text = String(value).normalize('NFC').toLocaleLowerCase(target);
    if (target === 'ru') text = text.replace(/ё/g, 'е');
    if (target === 'ar') {
      text = text.replace(/[\u0640\u064B-\u065F\u0670]/g, '')
        .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
        .replace(/[\u0660-\u0669]/g, char => String(char.charCodeAt(0) - 0x0660))
        .replace(/\b(\d{1,3})[\u066C,](\d{3})\b/g, '$1$2');
    } else {
      text = text.replace(/\b(\d{1,3})[.,](000)\b/g, '$1$2');
    }
    if (target === 'uz') {
      text = uzbekSpelling(text).replace(/(?<=\p{L})[\u02BB\u02BC\u02B9\u2018\u2019'`](?=\p{L})/gu, '\u02BC');
    }
    text = text.replace(/[\p{P}\p{S}]/gu, ' ').replace(/\s+/g, ' ').trim();
    if (target === 'ar' && text) {
      text = text.replace(/(?<=^| )و(?=\d)/gu, 'و ');
    }
    if (compounds && text) {
      for (const [words, num] of compounds) {
        text = target === 'ar'
          ? text.replace(new RegExp(`(?<=^| )(و?)${words}(?= |$)`, 'gu'), (_, prefix) => (prefix ? 'و ' : '') + num)
          : text.replace(new RegExp(`(?<=^| )${words}(?= |$)`, 'gu'), num);
      }
    }
    if (digits && text) {
      text = text.split(' ').map(word => {
        if (digits[word]) return digits[word];
        if (target === 'ar' && word.startsWith('و') && digits[word.slice(1)]) return 'و ' + digits[word.slice(1)];
        return word;
      }).join(' ');
    }
    return text;
  };
  return Boolean(String(attempt).trim()) && normalize(attempt) === normalize(reference);
}

export function recordSkillRound(course, round, outcomes) {
  if (!skillNames.includes(round.skill) || !Number.isInteger(round.level) ||
      round.level < 1 || round.level > accessibleLevel(course) ||
      !Array.isArray(outcomes) || outcomes.length !== round.tasks.length) {
    throw new RangeError('Invalid skill result');
  }
  const valid = outcomes.filter(item => item && item.attempted === true);
  const matched = valid.filter(item => item.referenceMatch === true && item.scorable === true).length;
  const scored = valid.filter(item => item.scorable === true).length;
  course.skills ??= {};
  const progress = course.skills[round.skill] ??= { practice: 0, tests: {} };
  if (round.assessment) {
    const section = usesLegacyAssessments(course) ? 'legacyTests' : 'tests';
    const tests = progress[section] ??= {};
    const key = String(round.level);
    const previous = tests[key] ?? { attempts: 0, best: 0, total: 0, completed: 0 };
    tests[key] = {
      attempts: previous.attempts + 1,
      best: Math.max(previous.best, matched),
      total: Math.max(previous.total, scored),
      completed: Math.max(previous.completed, valid.length)
    };
  } else {
    progress.practice += 1;
    // Unscored/revealed tasks and speaking participation are never accuracy grades.
    // The regular practice card displays a comparable best only for fully scored rounds.
    if (round.skill !== 'speaking' && scored === round.tasks.length) {
      course.practiceBest ??= {};
      const key = 'skill-' + round.skill;
      course.practiceBest[key] = Math.max(course.practiceBest[key] ?? 0, matched);
    }
  }
  return { completed: valid.length, matched, scored, total: round.tasks.length };
}

export function skillSnapshot(course, skill, level) {
  if (!skillNames.includes(skill)) throw new RangeError('Invalid skill');
  const progress = course.skills?.[skill];
  const tests = usesLegacyAssessments(course) ? progress?.legacyTests : progress?.tests;
  const test = tests?.[String(level)];
  return {
    practice: progress?.practice ?? 0,
    practiceBest: course.practiceBest?.['skill-' + skill],
    attempts: test?.attempts ?? 0,
    // For writing this is a reference match, for listening an audio-only
    // transcript match. Speaking records participation only.
    best: test?.best ?? 0,
    scored: test?.total ?? 0,
    completed: test?.completed ?? 0
  };
}
