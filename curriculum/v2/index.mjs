import { lesson, vocabulary } from '../../dist/catalog.mjs';
import { units as v1Units } from '../../dist/content.mjs';
import { wordGroups as v1WordGroups } from '../../dist/words.mjs';
import { lessonTopics as v1LessonTopics } from '../../dist/lesson-words.mjs';
import { stories as v1Stories } from '../../dist/stories.mjs';
import { levelPlan, morphology, stepDescriptions } from './levels.mjs';
import { newLessons } from './lessons.mjs';
import { newWordGroups, legacyGroupAdditions, comparisonAdditions } from './vocabulary.mjs';
import { newReadings } from './readings.mjs';
import { legacyRegisters } from './register.mjs';

const stage4LevelCount = 10;

const destinations = key => new Map(levelPlan.flatMap(row => row[key].map(id => [id, row.level])));
const lessonLevels = destinations('lessons');
const storyLevels = destinations('stories');

// v1 order is the index within the published level. Filtering the old list
// preserves that order even when old lessons move to different v2 levels.
const v1Counts = new Map();
const units = v1Units.map(unit => {
  const v1Level = unit.level;
  const v1Order = v1Counts.get(v1Level) ?? 0;
  v1Counts.set(v1Level, v1Order + 1);
  const level = lessonLevels.get(unit.id);
  const movedEntries = entries => entries.map(entry => ({ ...entry, level, v1Level }));
  const moved = lesson(unit.id, level, unit.title, unit.description, movedEntries(unit.phrases));
  return {
    ...unit, ...moved, icon: unit.icon, v1Level, v1Order, register: legacyRegisters[unit.id],
    ...(unit.examples ? { examples: movedEntries(unit.examples) } : {}),
    ...(unit.distractors ? { distractors: movedEntries(unit.distractors) } : {})
  };
}).concat(newLessons);

const groupsMovedTo = {
  days: 'days-and-dates',
  months: 'days-and-dates',
  'seasons-and-time': 'seasons-and-weather',
  weather: 'seasons-and-weather',
  'plans-and-frequency': 'routine'
};

const wordsMovedTo = {
  'word-comparison-1': 'counting-and-prices',
  'word-comparison-2': 'counting-and-prices',
  'word-comparison-7': 'city',
  'word-comparison-8': 'city',
  'word-comparison-5': 'scheduling',
  'word-travel-1': 'urban-transport',
  'word-travel-2': 'urban-transport',
  'word-travel-8': 'urban-transport'
};

const revisedGlosses = {
  'word-relatives-11': { tr: 'eş (kadın)' },
  'word-apartment-5': { en: 'building floor' },
  'word-public-services-6': { en: 'waiting line' },
  'word-takeaway-words-1': { tr: 'paket yemek' },
  'word-library-6': { ru: 'продлевать срок возврата' }
};

const groupOwners = new Map(Object.entries(v1LessonTopics).flatMap(([id, groups]) =>
  groups.map(group => [group, groupsMovedTo[group] ?? id])));
for (const group of newWordGroups) groupOwners.set(group.id, group.lesson);

export const lessonTopics = Object.fromEntries(units.map(unit => [unit.id,
  [...groupOwners].filter(([, owner]) => owner === unit.id).map(([group]) => group)]));

const vocabularyLists = new Map([...groupOwners.keys()].map(id => [id, []]));
for (const group of v1WordGroups) {
  for (const word of group.words) {
    const destination = wordsMovedTo[word.id] ?? group.id;
    const text = revisedGlosses[word.id] ? { ...word.text, ...revisedGlosses[word.id] } : word.text;
    vocabularyLists.get(destination).push({ ...word, text, v1Level: group.level });
  }
}
vocabularyLists.get('comparison').push(...comparisonAdditions);
for (const [id, additions] of Object.entries(legacyGroupAdditions)) {
  vocabularyLists.get(id).push(...additions);
}

const wordGroups = v1WordGroups.map(group => {
  const level = lessonLevels.get(groupOwners.get(group.id));
  return {
    ...group, ...vocabulary(group.id, level, group.title, vocabularyLists.get(group.id)),
    tone: group.tone, v1Level: group.level
  };
}).concat(newWordGroups.map(group =>
  vocabulary(group.id, lessonLevels.get(group.lesson), group.title,
    [...vocabularyLists.get(group.id), ...group.words])));

const stories = v1Stories.map(story => {
  const level = storyLevels.get(story.id);
  return { ...story, level, v1Level: story.level, lines: story.lines.map(line => ({ ...line, level })) };
}).concat(newReadings);

const indexed = items => new Map(items.map(item => [item.id, item]));
const unitById = indexed(units);
const groupById = indexed(wordGroups);
const storyById = indexed(stories);

// Keep the authored lower half reviewable without wiring it into the published
// path. Stage 5 completes the remaining rows and activates the v2 catalog.
const path = levelPlan.slice(0, stage4LevelCount).map(({ level, lessons, stories }) => {
  const units = lessons.map(id => unitById.get(id));
  return {
    level, description: stepDescriptions[level - 1], morphology: morphology[level - 1], units,
    phrases: units.flatMap(unit => unit.phrases),
    wordGroups: lessons.flatMap(id => lessonTopics[id].map(group => groupById.get(group))),
    stories: stories.map(id => storyById.get(id))
  };
});

export const stage4Catalog = { path, units, wordGroups, stories };
