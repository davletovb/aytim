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
// "Gehen Sie …", "Bitte …", "Morgen früh …", "May I …").
const germanInitialNouns = new Set(['Entschuldigung', 'Mittwoch', 'Kritiker']);
const initialLowercase = {
  de: new Set(['Treffen', 'Gehen', 'Bitte', 'Morgen']),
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
    ['bin', 'bist', 'ist', 'sind', 'seid', 'war', 'waren'],
    ['habe', 'hast', 'hat', 'haben', 'habt', 'hatte', 'hatten'],
    ['wird', 'werden', 'wurde', 'wurden']
  ],
  en: [
    ['in', 'on', 'at', 'to', 'for', 'from', 'with', 'by', 'of', 'into', 'onto', 'over', 'under', 'after', 'before', 'during', 'since', 'until', 'about', 'through', 'across', 'between', 'without', 'within'],
    ['am', 'is', 'are', 'was', 'were'],
    ['have', 'has', 'had'],
    ['do', 'does', 'did']
  ],
  ru: [
    ['в', 'на', 'к', 'с', 'у', 'о', 'от', 'до', 'из', 'за', 'по', 'под', 'над', 'при', 'про', 'без', 'для', 'через', 'после', 'перед', 'между', 'около', 'вокруг'],
    ['был', 'была', 'было', 'были', 'будет', 'будут']
  ],
  ar: [
    ['في', 'إلى', 'على', 'من', 'عن', 'مع', 'عند', 'بين', 'قبل', 'بعد', 'خلال', 'حتى', 'منذ', 'حول', 'دون', 'أمام', 'خلف', 'تحت', 'فوق'],
    ['كان', 'كانت', 'كنت', 'كنا', 'يكون', 'تكون', 'سيكون']
  ],
  uz: [
    ['uçun', 'bilan', 'haqida', 'köra', 'qadar', 'oldin', 'keyin', 'orqali', 'içida', 'yonida', 'ustida', 'ostida', 'borasida', 'sari']
  ],
  tr: [
    ['için', 'ile', 'göre', 'kadar', 'önce', 'sonra', 'içinde', 'yanında', 'üzerinde', 'altında', 'hakkında', 'konusunda', 'karşı', 'rağmen']
  ]
};

// Pairs that can validly replace one another in polite requests or statements
// (e.g. "Can/Could/May I…", "Können/Könnten Sie…", "можете/можно…", "gerek/lazım").
// Never offer one as a distractor tile when its partner is needed in the sentence.
const interchangeableGroups = {
  en: [
    ['can', 'could', 'may', 'might'],
    ['will', 'would'],
    ['agree', 'agreed'],
    ['maybe', 'perhaps'],
    ['start', 'begin']
  ],
  de: [
    ['können', 'könnten'],
    ['kann', 'könnte'],
    ['könnt', 'könntet'],
    ['sollen', 'sollten'],
    ['soll', 'sollte'],
    ['dürfen', 'dürften'],
    ['darf', 'dürfte'],
    ['müssen', 'müssten'],
    ['muss', 'müsste']
  ],
  ru: [
    ['можете', 'можно'],
    ['могу', 'можно'],
    ['можем', 'можно'],
    ['давай', 'давайте'],
    ['нужно', 'надо'],
    ['возможно', 'может'],
    ['о', 'про']
  ],
  tr: [
    ['gerek', 'lazım', 'gerekir', 'gerekiyor'],
    ['olur', 'olabilir', 'olurdu'],
    ['bence', 'sanırım'],
    ['hakkında', 'konusunda']
  ],
  uz: [
    ['kerak', 'lozim', 'zarur'],
    ['böladi', 'bölardi', 'mumkin'],
    ['haqida', 'borasida']
  ],
  ar: [
    ['يمكن', 'ممكن'],
    ['يجب', 'ينبغي', 'لازم'],
    ['عن', 'حول']
  ]
};

// Reviewed sentence-specific extra tiles that would also form a natural,
// acceptable sentence in that language (never offered in lesson or level banks).
const excludedDistractors = {
  'at-the-pharmacy-3': { en: ['for'] },
  'returns-and-exchanges-1': { de: ['in'] },
  'dialogue-formal-requests-1': { de: ['im'] },
  'interviews-and-experience-2': { de: ['bei'] },
  'interviews-and-experience-6': { en: ['on'] },
  'trends-and-data-3': { ru: ['за'], ar: ['خلال'] },
  'register-switching-4': { en: ['to'] },
  'diplomatic-disagreement-4': { ar: ['في'] },
  'synthesizing-viewpoints-3': { en: ['of'] }
};

// Coincidental prefix/root matches that are unrelated words, not inflections.
const nonCognatePairs = {
  en: new Set(['even\0evening']),
  de: new Set(['geben\0gebeten', 'sich\0sicher', 'sich\0sicht', 'sicher\0sicht']),
  ru: new Set(['друг\0другим', 'друга\0другим', 'почти\0почту']),
  tr: new Set(['daha\0dahaki', 'yazılı\0yazın']),
  uz: new Set(['beri\0bering', 'haqidagi\0haqiga', 'oldin\0oldini']),
  ar: new Set(['احد\0واحد', 'اعدنا\0واعدة', 'السابقة\0سابقي', 'امكن\0يمكن', 'امكن\0يمكنك', 'امكن\0يمكنكم', 'امكن\0يمكنني', 'تحدث\0تحدثني'])
};

// Genuine inflectional tails after a shared stem (minLen >= 4, lcp >= 4).
// Keeps true case/number/tense/person pairs while rejecting unrelated prefix
// coincidences like English "the"/"there" or German "wir"/"wird", "gern"/"gerade".
const inflectionTail = {
  en: /^(?:|s|es|ed|d|ing|er|est|ly|n|en|y|ies|ied|ier|iest)$/u,
  de: /^(?:|e|en|er|es|em|n|s|st|t|te|ten|test|tet|et|ete|eten|end|ende|enden|ender|endes)$/u,
  ru: /^(?:|а|я|у|ю|е|и|ы|о|й|м|в|х|ом|ем|ём|ой|ей|ёй|ов|ев|ёв|ам|ям|ах|ях|ами|ями|ого|его|ому|ему|ым|им|ых|их|ыми|ими|ую|юю|ая|яя|ое|ее|ые|ие|ени|енем|ть|ся|сь|ет|ёт|ит|ут|ют|ат|ят|ете|ёте|ите|ешь|ёшь|ишь|ал|ала|али|ил|ила|или|ел|ела|ели|ул|ула|ули|ла|ло|ли|те)$/u,
  uz: /^(?:|i|u|a|da|ga|ka|qa|ni|dan|tan|ning|lar|lari|larni|larda|larga|lardan|larning|im|ing|imiz|ingiz|si|m|ng|miz|ngiz|di|dim|ding|dik|dingiz|dilar|man|san|siz|adi|aman|asan|amiz|asiz|adilar|yapman|yapsan|yapti|yapmiz|yapsiz|gan|gani|ganim|ganing|ganimiz|moq|moqda|iş|işi|işni|işda|işga|sa|sam|sang|sak|sangiz|masa|mas|may|maydi|mayman|roq|dagi|lik|li)$/u,
  tr: /^(?:|a|e|ı|i|u|ü|ya|ye|yı|yi|yu|yü|na|ne|nı|ni|nu|nü|da|de|ta|te|dan|den|tan|ten|nda|nde|ndan|nden|la|le|yla|yle|lar|ler|ları|leri|lara|lere|larda|lerde|lardan|lerden|ların|lerin|ım|im|um|üm|ın|in|un|ün|m|n|s|z|mız|miz|muz|müz|nız|niz|nuz|nüz|sı|si|su|sü|nın|nin|nun|nün|mak|mek|ma|me|yor|yorum|yorsun|yoruz|yorsunuz|ıyor|iyor|uyor|üyor|ıyorum|iyorum|uyoruz|iyoruz|dı|di|du|dü|tı|ti|tu|tü|dım|dim|dum|düm|tım|tim|tum|tüm|dık|dik|duk|dük|tık|tik|tuk|tük|acak|ecek|acağım|eceğim|ar|er|ır|ir|ur|ür|arım|erim|ırım|irim|sa|se|sam|sem|sak|sek|malı|meli|abilir|ebilir|maz|mez|mıyor|miyor|lı|li|lu|lü|sız|siz|suz|süz|lık|lik|luk|lük|daki|deki|taki|teki|ki)$/u
};

// Turkish final-stop softening pairs (kitap/kitabı, sonuç/sonucu, seçenek/seçeneği).
const trSofteningPairs = { p: 'b', ç: 'c', t: 'd', k: 'ğ' };
const trVowelSuffix = /^[aeıioöuü]/u;

function turkishTailsMatch(tailA, tailB) {
  if (inflectionTail.tr.test(tailA) && inflectionTail.tr.test(tailB)) return true;
  const check = (unvoiced, voiced) => {
    const partner = trSofteningPairs[unvoiced[0]];
    if (!partner || voiced[0] !== partner) return false;
    const uRest = unvoiced.slice(1);
    const vRest = voiced.slice(1);
    return trVowelSuffix.test(vRest) && inflectionTail.tr.test(uRest) && inflectionTail.tr.test(vRest);
  };
  return check(tailA, tailB) || check(tailB, tailA);
}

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

const blockedPartnersByLang = Object.fromEntries(
  Object.entries(interchangeableGroups).map(([lang, groups]) => {
    const map = new Map();
    for (const group of groups) {
      const normed = group.map(word => morphNorm(word, lang));
      for (const word of normed) {
        let partners = map.get(word);
        if (!partners) { partners = new Set(); map.set(word, partners); }
        for (const other of normed) if (other !== word) partners.add(other);
      }
    }
    return [lang, map];
  })
);

// Strips nominal/prepositional proclitics and suffixes only (not verb prefixes
// like ت/ي/ن/أ), preventing false pairs such as غير/تغيّر, قبل/تقبّل, الآخر/تأخّر.
function arabicNominalCore(norm) {
  let stem = norm.replace(/^(?:وال|فال|بال|كال|لل|ال|و|ف|ب|ل|ك)/u, '');
  stem = stem.replace(/(?:ون|ين|ات|ها|هم|كم|نا|ك|ه|ة|ي)$/u, '');
  return stem.length >= 3 ? stem : null;
}

// Extracts an Arabic imperfect-verb person stem (أ/ت/ي/ن + >=3 letters) so
// imperfect verb forms contrast only with other imperfect verbs (أشعر/تشعر).
function arabicVerbStem(norm) {
  const match = /^[اتين](.{3,})$/u.exec(norm);
  if (!match) return null;
  const stem = match[1].replace(/(?:ون|ين|ني|ها|هم|كم|نا|ك|ه)$/u, '');
  return stem.length >= 3 ? stem : null;
}

// Second-person singular vs plural Arabic forms (-ك vs -كم, ت... vs ت...ون)
// are interchangeable when the base language ("you", "Sie", "вы", "siz") does
// not specify singular vs plural addressee.
function isArabicSecondPersonNumberPair(a, b) {
  const pair = (short, long) =>
    (short.endsWith('ك') && long === short + 'م') ||
    (short.startsWith('ت') && long === short + 'ون');
  return pair(a, b) || pair(b, a);
}

// Conjunction (و/ف) and hortative (لن-) verb prefixes are optional or
// interchangeable in context (e.g. فأطلب/أطلب after إذا, لنلتقِ/نلتقي).
function isArabicOptionalPrefixPair(a, b) {
  const pair = (short, long) =>
    (short.length >= 2 && (long === 'و' + short || long === 'ف' + short)) ||
    (short.startsWith('ن') && short.length >= 4 && (
      long === 'ل' + short || (short.endsWith('ي') && long === 'ل' + short.slice(0, -1))
    ));
  return pair(a, b) || pair(b, a);
}

function commonPrefixLength(a, b) {
  const limit = Math.min(a.length, b.length);
  let i = 0;
  while (i < limit && a[i] === b[i]) i++;
  return i;
}

function prepareContrastTarget(targetWords, target, entryId = null) {
  const groups = groupIndexByLang[target];
  const blockedMap = blockedPartnersByLang[target];
  const norms = targetWords.map(word => morphNorm(word, target));
  const normSet = new Set(norms);
  const blocked = new Set();
  if (blockedMap) {
    for (const norm of norms) {
      const partners = blockedMap.get(norm);
      if (partners) for (const partner of partners) blocked.add(partner);
    }
  }
  const excluded = entryId ? excludedDistractors[entryId]?.[target] : null;
  if (excluded) for (const word of excluded) blocked.add(morphNorm(word, target));
  const hasConditionalIf = target === 'en' && normSet.has('if');
  if (target === 'en') {
    if (normSet.has('agree') || normSet.has('agrees') || normSet.has('agreed')) {
      if (normSet.has('on')) blocked.add('about');
      if (normSet.has('about')) blocked.add('on');
    }
    if (normSet.has('appointment') || normSet.has('reservation') || normSet.has('booking')) {
      if (normSet.has('on')) blocked.add('for');
      if (normSet.has('for')) blocked.add('on');
    }
    if (normSet.has('within')) blocked.add('in');
  }
  const cores = target === 'ar' ? new Set(norms.map(arabicNominalCore).filter(Boolean)) : null;
  const verbStems = target === 'ar' ? new Set(norms.map(arabicVerbStem).filter(Boolean)) : null;
  const targetGroups = new Set();
  if (groups) {
    for (const norm of norms) {
      const group = groups.get(norm);
      if (group !== undefined) targetGroups.add(group);
    }
  }
  return { norms, normSet, blocked, hasConditionalIf, cores, verbStems, groups, targetGroups };
}

function scoreCandidate(candidate, prepared, target) {
  const candNorm = morphNorm(candidate, target);
  if (candNorm.length < 2) return 0;
  if (prepared.normSet.has(candNorm) || prepared.blocked.has(candNorm)) return -1;
  const nonCognates = nonCognatePairs[target];
  if (target === 'ar') {
    for (const needNorm of prepared.norms) {
      if (isArabicSecondPersonNumberPair(candNorm, needNorm) || isArabicOptionalPrefixPair(candNorm, needNorm)) return -1;
    }
    const isNonCognateWith = needNorm =>
      Boolean(nonCognates?.has(candNorm < needNorm ? candNorm + '\0' + needNorm : needNorm + '\0' + candNorm));
    const candCore = arabicNominalCore(candNorm);
    if (candCore && prepared.cores.has(candCore)) {
      const matched = prepared.norms.find(needNorm => arabicNominalCore(needNorm) === candCore && !isNonCognateWith(needNorm));
      if (matched) return 3;
    }
    const candVerb = arabicVerbStem(candNorm);
    if (candVerb && prepared.verbStems.has(candVerb)) {
      const matched = prepared.norms.find(needNorm => arabicVerbStem(needNorm) === candVerb && !isNonCognateWith(needNorm));
      if (matched) return 3;
    }
  } else {
    const tailPattern = inflectionTail[target];
    for (const needNorm of prepared.norms) {
      const minLen = Math.min(candNorm.length, needNorm.length);
      if (minLen < 4) continue;
      if (nonCognates?.has(candNorm < needNorm ? candNorm + '\0' + needNorm : needNorm + '\0' + candNorm)) continue;
      const lcp = commonPrefixLength(candNorm, needNorm);
      if (lcp < 4 || lcp < Math.ceil(minLen * 0.65)) continue;
      const candTail = candNorm.slice(lcp);
      const needTail = needNorm.slice(lcp);
      const maxTail = Math.max(candTail.length, needTail.length);
      if (maxTail < 1 || maxTail > 5) continue;
      // Avoid offering a past-tense -ed/-d substitute in English conditional if-clauses.
      if (prepared.hasConditionalIf && (/^(?:|s|es)$/.test(needTail) && /^(?:d|ed)$/.test(candTail))) return -1;
      const tailsOk = target === 'tr'
        ? turkishTailsMatch(candTail, needTail)
        : tailPattern.test(candTail) && tailPattern.test(needTail);
      if (tailsOk) return 3;
    }
  }
  const candGroup = prepared.groups?.get(candNorm);
  return candGroup !== undefined && prepared.targetGroups.has(candGroup) ? 2 : 0;
}

// Scores how strongly a distractor candidate contrasts morphologically with any
// needed word in the target sentence (3 = shared-stem inflectional contrast,
// 2 = closed-class preposition/determiner/auxiliary pair, 0 = unrelated,
// -1 = duplicate or interchangeable modal/synonym to exclude).
export function morphologicalContrastScore(candidate, targetWords, target, entryId = null) {
  return scoreCandidate(candidate, prepareContrastTarget(targetWords, target, entryId), target);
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
  for (const blocked of excludedDistractors[entry?.id]?.[target] ?? []) used.add(fold(blocked, target));
  const extras = [];
  const level = entry?.level ?? 0;
  if (level >= morphologicalLevel && related.length) {
    const relatedIds = new Set(related.map(item => item?.id).filter(Boolean));
    const relatedSet = new Set(related);
    const pool = [...related, ...(levelPool ?? []).filter(item => !relatedIds.has(item?.id))];
    const prepared = prepareContrastTarget(words, target, entry?.id);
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
