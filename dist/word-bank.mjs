import { shuffled } from './engine.mjs';
import { phrases } from './content.mjs';
import { alternativeOrders, ordersWithSuggestion, reviewedWritingPromptIds } from './word-orders.mjs';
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

// German nouns that only ever open a lesson sentence, and a sentence-initial
// verb that is spelled like a noun used elsewhere ("Treffen wir uns …").
const germanInitialNouns = new Set(['Entschuldigung', 'Mittwoch']);
const germanInitialVerbs = new Set(['Treffen']);
let capitalized;
// Words written with a capital letter in the middle of a sentence: per language
// (German nouns, formal "Sie", English weekdays) plus names shared by several languages.
function keepsCapital(word, language) {
  if (language === 'en' && /^I(?:[’']\p{L}+)?$/u.test(word)) return true;
  if (language === 'de' && germanInitialVerbs.has(word)) return false;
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

const fold = (word, language) => word.toLocaleLowerCase(language);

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

export function makeWordBank(entry, target, random = Math.random, related = []) {
  const sentence = entry?.text?.[target];
  if (typeof sentence !== 'string' || !sentence.trim()) throw new RangeError('Missing word bank source');
  const words = tileWords(sentence, target);
  // A tile carries its own share of the phrase's reading aid, so a script the
  // learner cannot yet read is still legible one word at a time.
  const aid = readingAid(entry, target);
  const tile = (id, text, roman) => (roman ? { id, text, roman } : { id, text });
  const tiles = words.map((text, index) => tile(String(index), text, wordAid(text, target, aid, index)));
  // Extra words come from other phrases of the same lesson and never repeat a needed word.
  const used = new Set(words.map(word => fold(word, target)));
  const extras = [];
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
  const scrambled = shuffled([...tiles, ...extras], random);
  if (scrambled.length > 1 && scrambled.every((token, index) => token.id === (tiles[index]?.id ?? token.id))) {
    scrambled.push(scrambled.shift());
  }
  const bank = { expected: tiles, tray: scrambled, alternatives: wordBankAlternatives(entry, target, words) };
  const suggestionOrders = (ordersWithSuggestion[entry.id]?.[target] ?? [])
    .map(order => tileWords(order, target))
    .filter(order => sameWords(order, words));
  if (suggestionOrders.length) bank.suggestionOrders = suggestionOrders;
  return bank;
}

export function wordBankResult(bank, ids, { allowAlternatives = true } = {}) {
  const incorrect = { correct: false, suggestReference: false };
  if (!bank || !Array.isArray(ids) || !ids.length) return incorrect;
  const byId = new Map((bank.tray ?? bank.expected).map(tile => [tile.id, tile]));
  if (new Set(ids).size !== ids.length || ids.some(id => !byId.has(id))) return incorrect;
  const answer = ids.map(id => byId.get(id).text);
  const matches = order => order.length === answer.length && order.every((text, index) => text === answer[index]);
  if (matches(bank.expected.map(tile => tile.text))) return { correct: true, suggestReference: false };
  if (!allowAlternatives || !(bank.alternatives ?? []).some(matches)) return incorrect;
  return { correct: true, suggestReference: (bank.suggestionOrders ?? []).some(matches) };
}

export function wordBankMatches(bank, ids, options) {
  return wordBankResult(bank, ids, options).correct;
}

export function wordBankSelection(bank, ids) {
  const byId = new Map((bank.tray ?? bank.expected).map(tile => [tile.id, tile]));
  return ids.map(id => byId.get(id)).filter(Boolean);
}
