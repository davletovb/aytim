import { shuffled } from './engine.mjs';
import { phrases } from './content.mjs';
import { alternativeOrders, reviewedWritingPromptIds } from './word-orders.mjs';
import { readingAid, wordAid } from './reading-aid.mjs';

// Every word tile is a separate object with a stable position ID. This allows
// learners to remove any tile, including repeated words, without ambiguity.
// Tiles never reveal the sentence structure: punctuation (including commas)
// is not printed on tiles, and the first word is shown in lower case unless it
// is always capitalized (names, German nouns, formal "Sie", English "I").
// A few extra words from the same lesson are mixed in, so the learner has to
// choose words as well as order them.
export const extraTileCount = 2;

const edgePunctuation = /^[¿¡«»"“”„(]+|[.!?؟。！？,،;:…»"“”)]+$/gu;
const hasLetter = /[\p{L}\p{N}]/u;

// Words with an `initial` flag when they start a sentence (a phrase can hold two sentences).
function sourceWords(sentence) {
  const words = [];
  let initial = true;
  for (const part of sentence.trim().split(/\s+/u)) {
    if (!hasLetter.test(part)) continue;
    words.push({ text: part.replace(edgePunctuation, '') || part, initial });
    initial = /[.!?؟。！？]["”»)]*$/u.test(part);
  }
  return words;
}

// German nouns that only ever open a lesson sentence, and sentence-initial
// words spelled like mid-sentence nouns or months ("Treffen wir uns …",
// "Gehen Sie …", "Bitte …", "May I …").
const germanInitialNouns = new Set(['Entschuldigung', 'Mittwoch', 'Kritiker']);
const initialLowercase = {
  de: new Set(['Treffen', 'Gehen', 'Bitte']),
  en: new Set(['May'])
};
let capitalized;
// Words written with a capital letter in the middle of a sentence: per language
// (German nouns, formal "Sie", English weekdays) plus names shared by several languages.
function keepsCapital(word, language) {
  if (language === 'en' && /^I(?:[’']\p{L}+)?$/u.test(word)) return true;
  if (initialLowercase[language]?.has(word)) return false;
  if (language === 'de' && germanInitialNouns.has(word)) return true;
  if (!capitalized) {
    capitalized = {};
    const languagesByWord = new Map();
    for (const entry of phrases) for (const [code, text] of Object.entries(entry.text)) {
      for (const token of sourceWords(text)) {
        if (token.initial || !/^\p{Lu}/u.test(token.text)) continue;
        (capitalized[code] ??= new Set()).add(token.text);
        languagesByWord.set(token.text, (languagesByWord.get(token.text) ?? new Set()).add(code));
      }
    }
    capitalized.names = new Set([...languagesByWord].filter(([, codes]) => codes.size > 1).map(([name]) => name));
  }
  return Boolean(capitalized[language]?.has(word) || capitalized.names.has(word));
}

export function tileWords(sentence, language) {
  const tokens = sourceWords(sentence);
  return tokens.map(({ text, initial }, index) => {
    if (!initial) return text;
    // Sentence-initial German "Sie" is formal only before a plural verb ("Sie brauchen",
    // "Sie sind"); before a 3rd-person singular verb ("Sie ist", "Sie hilft") it is "sie".
    const keep = language === 'de' && text === 'Sie'
      ? /(?:n|^sind)$/iu.test(tokens[index + 1]?.text ?? '')
      : keepsCapital(text, language);
    return keep ? text : text.charAt(0).toLocaleLowerCase(language) + text.slice(1);
  });
}

const fold = (word, language) => language === 'tr' ? word.toLocaleLowerCase('tr') : word.toLowerCase();

const morphologicalLevel = 8;

const contrastGroups = {
  de: [
    ['der', 'die', 'das', 'den', 'dem', 'des'],
    ['ein', 'eine', 'einen', 'einem', 'einer', 'eines'],
    ['mein', 'meine', 'meinen', 'meinem', 'meiner'],
    ['ihr', 'ihre', 'ihren', 'ihrem', 'ihrer'],
    ['dieser', 'diese', 'dieses', 'diesen', 'diesem'],
    ['in', 'im', 'ins', 'an', 'am', 'auf', 'aus', 'bei', 'beim', 'für', 'mit', 'nach', 'über', 'um', 'unter', 'von', 'vom', 'vor', 'zu', 'zum', 'zur', 'durch', 'gegen', 'ohne', 'seit', 'bis', 'während', 'wegen'],
    ['bin', 'bist', 'ist', 'sind', 'seid', 'war', 'waren', 'wäre', 'wären'],
    ['habe', 'hast', 'hat', 'haben', 'habt', 'hatte', 'hatten', 'hätte', 'hätten'],
    ['wird', 'werden', 'wurde', 'wurden', 'würde', 'würden'],
    ['kann', 'können', 'konnte', 'könnte', 'könnten', 'muss', 'müssen', 'musste', 'müsste', 'soll', 'sollen', 'sollte', 'sollten', 'möchte', 'möchten', 'darf', 'dürfen']
  ],
  en: [
    ['in', 'on', 'at', 'to', 'for', 'from', 'with', 'by', 'of', 'into', 'onto', 'over', 'under', 'after', 'before', 'during', 'since', 'until', 'about', 'through', 'across', 'between', 'without', 'within'],
    ['am', 'is', 'are', 'was', 'were', 'be', 'been'],
    ['have', 'has', 'had'],
    ['do', 'does', 'did'],
    ['will', 'would', 'can', 'could', 'may', 'might', 'should', 'must']
  ],
  ru: [
    ['в', 'во', 'на', 'к', 'ко', 'с', 'со', 'у', 'о', 'об', 'от', 'до', 'из', 'за', 'по', 'под', 'над', 'при', 'про', 'без', 'для', 'через', 'после', 'перед', 'между', 'около', 'из-за', 'вокруг'],
    ['был', 'была', 'было', 'были', 'будет', 'будут', 'бы'],
    ['могу', 'можете', 'может', 'можем', 'могли', 'можно', 'нужно']
  ],
  ar: [
    ['في', 'إلى', 'على', 'من', 'عن', 'مع', 'عند', 'بين', 'قبل', 'بعد', 'خلال', 'حتى', 'منذ', 'حول', 'دون', 'أمام', 'خلف', 'تحت', 'فوق'],
    ['كان', 'كانت', 'كنت', 'كنا', 'يكون', 'تكون', 'سيكون'],
    ['إذا', 'لو', 'عندما', 'بينما', 'رغم', 'لأن', 'لكن', 'قد', 'لم', 'لن', 'لا']
  ],
  uz: [
    ['uçun', 'bilan', 'haqida', 'köra', 'qadar', 'oldin', 'keyin', 'orqali', 'içida', 'yonida', 'ustida', 'ostida', 'borasida', 'sari'],
    ['kerak', 'mumkin', 'böladi', 'bölardi', 'bölsa', 'edi', 'emas', 'ekan']
  ],
  tr: [
    ['için', 'ile', 'göre', 'kadar', 'önce', 'sonra', 'içinde', 'yanında', 'üzerinde', 'altında', 'hakkında', 'konusunda', 'karşı', 'rağmen'],
    ['olur', 'oldu', 'olabilir', 'olsa', 'olsaydı', 'değil', 'lazım', 'gerek']
  ]
};

function morphNorm(word, target) {
  let clean = fold(word, target);
  if (target === 'ar') clean = clean.replace(/[\u0640\u064B-\u065F\u0670]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي');
  else if (target === 'ru') clean = clean.replace(/\u0301/g, '').replace(/ё/g, 'е');
  return clean;
}

const groupIndexByLang = Object.fromEntries(
  Object.entries(contrastGroups).map(([lang, groups]) => {
    const map = new Map();
    groups.forEach((group, idx) => {
      for (const word of group) map.set(morphNorm(word, lang), idx);
    });
    return [lang, map];
  })
);

function arabicCore(norm) {
  let stem = norm.replace(/^(?:وال|فال|بال|كال|لل|ال|و|ف|ب|ل|ك|س|ي|ت|ن|ا)/u, '');
  stem = stem.replace(/(?:ون|ين|ات|ها|هم|كم|نا|ك|ه|ة|ي)$/u, '');
  return stem.length >= 3 ? stem : norm;
}

function commonPrefixLength(a, b) {
  const limit = Math.min(a.length, b.length);
  let i = 0;
  while (i < limit && a[i] === b[i]) i++;
  return i;
}

function prepareContrastTarget(targetWords, target) {
  const groups = groupIndexByLang[target];
  const norms = targetWords.map(word => morphNorm(word, target));
  const normSet = new Set(norms);
  const cores = target === 'ar' ? new Set(norms.map(arabicCore).filter(core => core.length >= 3)) : null;
  const targetGroups = new Set();
  if (groups) {
    for (const norm of norms) {
      const group = groups.get(norm);
      if (group !== undefined) targetGroups.add(group);
    }
  }
  return { norms, normSet, cores, groups, targetGroups };
}

function scoreCandidate(candidate, prepared, target) {
  const candNorm = morphNorm(candidate, target);
  if (candNorm.length < 2) return 0;
  if (prepared.normSet.has(candNorm)) return -1;
  if (target === 'ar') {
    const candCore = arabicCore(candNorm);
    if (candCore.length >= 3 && prepared.cores.has(candCore)) return 3;
  } else {
    for (const needNorm of prepared.norms) {
      const lcp = commonPrefixLength(candNorm, needNorm);
      const minLen = Math.min(candNorm.length, needNorm.length);
      const maxTail = Math.max(candNorm.length - lcp, needNorm.length - lcp);
      if (((lcp >= 4) || (lcp >= 3 && minLen <= 6)) && maxTail >= 1 && maxTail <= 5) return 3;
    }
  }
  const candGroup = prepared.groups?.get(candNorm);
  return candGroup !== undefined && prepared.targetGroups.has(candGroup) ? 2 : 0;
}

// Scores how strongly a distractor candidate contrasts morphologically with any
// needed word in the target sentence (3 = shared-stem inflectional contrast,
// 2 = closed-class preposition/determiner/auxiliary pair, 0 = unrelated).
export function morphologicalContrastScore(candidate, targetWords, target) {
  return scoreCandidate(candidate, prepareContrastTarget(targetWords, target), target);
}

function sameWords(first, second) {
  const sorted = list => [...list].sort().join('\u0000');
  return first.length === second.length && sorted(first) === sorted(second);
}

// Multiword phrases, longest first (ties keep lesson order). A lesson's writing
// task uses the first; its accepted word orders are listed in word-orders.mjs.
export function writingPhrases(entries, target) {
  const count = entry => entry.text[target].trim().split(/\s+/u).length;
  return entries.filter(entry => count(entry) > 1).sort((a, b) => count(b) - count(a));
}

export function reviewedWritingPhrases(entries, target) {
  // The established prompt and the additional prompts with an editorial pass.
  return writingPhrases(entries, target).filter((entry, index) =>
    index === 0 || reviewedWritingPromptIds.has(entry.id));
}

export function wordBankAlternatives(entry, target, words = tileWords(entry.text[target], target)) {
  return (alternativeOrders[entry.id]?.[target] ?? [])
    .map(order => tileWords(order, target))
    .filter(order => sameWords(order, words));
}

export function makeWordBank(entry, target, random = Math.random, related = [], { levelPool = null } = {}) {
  const sentence = entry?.text?.[target];
  if (typeof sentence !== 'string' || !sentence.trim()) throw new RangeError('Missing word bank source');
  const words = tileWords(sentence, target);
  // A tile carries its own share of the phrase's reading aid, so a script the
  // learner cannot yet read is still legible one word at a time.
  const aid = readingAid(entry, target);
  const tile = (id, text, roman) => (roman ? { id, text, roman } : { id, text });
  const tiles = words.map((text, index) => tile(String(index), text, wordAid(text, target, aid, index)));
  // Extra words never repeat a needed word. At Level 8+, prioritize morphological
  // minimal-pair distractors (case ending, verb person/tense, or preposition) from
  // related phrases and the same level before falling back to random lesson words.
  const used = new Set(words.map(word => fold(word, target)));
  const extras = [];
  const level = entry?.level ?? 0;
  if (level >= morphologicalLevel && related.length) {
    const relatedIds = new Set(related.map(item => item?.id).filter(Boolean));
    const relatedSet = new Set(related);
    const pool = [...related, ...(levelPool ?? []).filter(item => !relatedIds.has(item?.id))];
    const prepared = prepareContrastTarget(words, target);
    const ranked = [];
    for (const other of shuffled(pool.filter(item => item !== entry && item?.id !== entry?.id && item?.text?.[target]), random)) {
      const inRelated = relatedSet.has(other) || (other.id && relatedIds.has(other.id));
      const otherWords = tileWords(other.text[target], target);
      const len = otherWords.length;
      const start = len > 1 ? Math.floor(random() * len) : 0;
      for (let step = 0; step < len; step++) {
        const index = (start + step) % len;
        const text = otherWords[index];
        if (text.length <= 1 || used.has(fold(text, target))) continue;
        const score = scoreCandidate(text, prepared, target);
        if (score < 0) continue;
        if (score === 0 && !inRelated) continue;
        ranked.push({ text, other, index, score, inRelated, sourceId: other.id ?? '' });
      }
    }
    ranked.sort((a, b) => b.score - a.score || Number(b.inRelated) - Number(a.inRelated));
    const usedSources = new Set();
    const aidCache = new Map();
    const aidFor = other => {
      if (!aidCache.has(other)) aidCache.set(other, readingAid(other, target));
      return aidCache.get(other);
    };
    for (const pass of [true, false]) {
      for (const candidate of ranked) {
        if (extras.length === extraTileCount) break;
        const folded = fold(candidate.text, target);
        if (used.has(folded)) continue;
        if (pass && candidate.sourceId && usedSources.has(candidate.sourceId)) continue;
        const roman = wordAid(candidate.text, target, aidFor(candidate.other), candidate.index);
        if (target === 'ar' && !roman) continue;
        used.add(folded);
        if (candidate.sourceId) usedSources.add(candidate.sourceId);
        extras.push(tile('x' + extras.length, candidate.text, roman));
      }
    }
  } else {
    for (const other of shuffled(related.filter(item => item !== entry && item?.id !== entry?.id && item?.text?.[target]), random)) {
      if (extras.length === extraTileCount) break;
      const otherWords = tileWords(other.text[target], target);
      const otherAid = readingAid(other, target);
      const position = shuffled(otherWords.map((word, index) => index), random)
        .find(index => otherWords[index].length > 1 && !used.has(fold(otherWords[index], target)));
      if (position === undefined) continue;
      used.add(fold(otherWords[position], target));
      extras.push(tile('x' + extras.length, otherWords[position], wordAid(otherWords[position], target, otherAid, position)));
    }
  }
  const scrambled = shuffled([...tiles, ...extras], random);
  if (scrambled.length > 1 && scrambled.every((token, index) => token.id === (tiles[index]?.id ?? token.id))) {
    scrambled.push(scrambled.shift());
  }
  const alternatives = wordBankAlternatives(entry, target, words);
  return { expected: tiles, tray: scrambled, alternatives };
}

export function wordBankMatches(bank, ids, { allowAlternatives = true } = {}) {
  if (!bank || !Array.isArray(ids) || !ids.length) return false;
  const byId = new Map((bank.tray ?? bank.expected).map(tile => [tile.id, tile]));
  if (new Set(ids).size !== ids.length || ids.some(id => !byId.has(id))) return false;
  const answer = ids.map(id => byId.get(id).text);
  const accepted = [bank.expected.map(tile => tile.text), ...(allowAlternatives ? bank.alternatives ?? [] : [])];
  return accepted.some(order => order.length === answer.length && order.every((text, index) => text === answer[index]));
}

export function wordBankSelection(bank, ids) {
  const byId = new Map((bank.tray ?? bank.expected).map(tile => [tile.id, tile]));
  return ids.map(id => byId.get(id)).filter(Boolean);
}
