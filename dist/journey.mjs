import { localized, units } from './content.mjs';
import { wordGroups } from './words.mjs';
import { lessonTopics } from './lesson-words.mjs';
import { stories, storyPassed } from './stories.mjs';
import { completed, reviewQueue } from './engine.mjs';
import { reviewRoundSize } from './vocabulary-review.mjs';
import { checkpointKey, legacyLevelFor, usesLegacyAssessments } from './curriculum-version.mjs';

const stepDescriptions = [
  localized('Salomlaşiş va özingizni taniştirişni maşq qilyapsiz.', 'You’re practicing greetings and introducing yourself.', 'Вы учитесь здороваться и представляться.', 'تتدرّب على إلقاء التحية والتعريف بنفسك.', 'Selamlaşmayı ve kendini tanıtmayı çalışıyorsun.', 'Du übst, jemanden zu begrüßen und dich vorzustellen.'),
  localized('Oilangiz va kundalik hayotingiz haqida gapirişni maşq qilyapsiz.', 'You’re practicing how to talk about your family and daily routines.', 'Вы учитесь рассказывать о семье и своём распорядке дня.', 'تتدرّب على الحديث عن عائلتك وروتينك اليومي.', 'Ailenden ve günlük hayatından bahsetmeyi çalışıyorsun.', 'Du übst, über deine Familie und deinen Alltag zu sprechen.'),
  localized('Buyurtma beriş, narx va miqdorni söraşni maşq qilyapsiz.', 'You’re practicing ordering food and asking about prices and quantities.', 'Вы учитесь заказывать еду, спрашивать о цене и количестве.', 'تتدرّب على طلب الطعام والسؤال عن الأسعار والكميات.', 'Yemek siparişi vermeyi, fiyat ve miktar sormayı çalışıyorsun.', 'Du übst, Essen zu bestellen und nach Preisen und Mengen zu fragen.'),
  localized('Yöl söraş va uçraşuv vaqtini kelişişni maşq qilyapsiz.', 'You’re practicing asking for directions and arranging a time to meet.', 'Вы учитесь спрашивать дорогу и договариваться о встрече.', 'تتدرّب على السؤال عن الطريق وترتيب موعد للقاء.', 'Yol sormayı ve bir buluşma ayarlamayı çalışıyorsun.', 'Du übst, nach dem Weg zu fragen und ein Treffen zu vereinbaren.'),
  localized('Dökonda savol beriş va safar rejasi özgarganda gaplaşişni maşq qilyapsiz.', 'You’re practicing asking questions in shops and dealing with changes to travel plans.', 'Вы учитесь задавать вопросы в магазине и обсуждать изменения в поездке.', 'تتدرّب على طرح الأسئلة في المتاجر والتعامل مع تغيّرات خطط السفر.', 'Alışverişte soru sormayı ve yolculuk planındaki değişiklikleri konuşmayı çalışıyorsun.', 'Du übst, im Geschäft Fragen zu stellen und mit Änderungen auf Reisen umzugehen.'),
  localized('Voqeani ketma-ket aytib beriş va fikr bildirişni maşq qilyapsiz.', 'You’re practicing telling a story in order and giving your opinion.', 'Вы учитесь последовательно рассказывать о событиях и высказывать своё мнение.', 'تتدرّب على سرد الأحداث بالترتيب والتعبير عن رأيك.', 'Olayları sırasıyla anlatmayı ve görüşünü belirtmeyi çalışıyorsun.', 'Du übst, Ereignisse der Reihe nach zu erzählen und deine Meinung zu äußern.'),
  localized('Muammoni tuşuntiriş, yeçim söraş va maqsadlaringiz haqida gapirişni maşq qilyapsiz.', 'You’re practicing explaining a problem, asking for alternatives, and talking about your goals.', 'Вы учитесь объяснять проблему, спрашивать о других вариантах и говорить о своих целях.', 'تتدرّب على شرح المشكلات وطلب بدائل والحديث عن أهدافك.', 'Bir sorunu açıklamayı, başka seçenekler sormayı ve hedeflerinden bahsetmeyi çalışıyorsun.', 'Du übst, ein Problem zu erklären, nach Alternativen zu fragen und über deine Ziele zu sprechen.'),
  localized('Işdagi vazifalarni aniqlaştiriş va xabar yozişni maşq qilyapsiz.', 'You’re practicing clarifying tasks at work and writing messages.', 'Вы учитесь уточнять рабочие задачи и писать сообщения.', 'تتدرّب على توضيح مهام العمل وكتابة الرسائل.', 'İş yerinde görevleri netleştirmeyi ve mesaj yazmayı çalışıyorsun.', 'Du übst, Aufgaben bei der Arbeit zu klären und Nachrichten zu schreiben.')
];

// A level test unlocks the next level at 80% (rounded up), the same standard as a lesson.
export const checkpointQuestionCount = 12;
export const checkpointPassMark = Math.ceil(checkpointQuestionCount * 0.8);

export const path = stepDescriptions.map((description, index) => {
  const level = index + 1;
  const lessons = units.filter(unit => unit.level === level);
  const vocabulary = wordGroups.filter(group => group.level === level);
  const reading = stories.filter(story => story.level === level);
  return {
    level, description, units: lessons, wordGroups: vocabulary, stories: reading,
    phrases: lessons.flatMap(unit => unit.phrases),
    support: vocabulary.flatMap(group => group.words.map(word => word.id)).concat(reading.map(story => 'reading:' + story.id))
  };
});

export const orderedUnits = path.flatMap(step => step.units);
const entryLevels = new Map(path.flatMap(step => [
  ...step.phrases.map(entry => [entry.id, step.level]),
  ...step.wordGroups.flatMap(group => group.words.map(entry => [entry.id, step.level])),
  ...step.stories.map(story => ['reading:' + story.id, step.level])
]));
const maxLevel = path.length;

// A passed checkpoint unlocks the next level, even when lessons remain unfinished.
// Lessons still unlock sequentially within the active level; placement is another
// way for experienced learners to begin above Level 1.
export function journeyFor(course) {
  const journey = course.journey ??= { level: 1, evidence: {}, recent: {}, lastActivity: null };
  journey.level ??= 1;
  journey.evidence ??= {};
  journey.recent ??= {};
  journey.lastActivity ??= null;
  const level = accessibleLevel(course);
  // A rollback view can use another curriculum's progress without changing its level.
  if (level > journey.level && !usesLegacyAssessments(course)) journey.level = level;
  return level === journey.level ? journey : { ...journey, level };
}

export function lessonUnlocked(course, unit) {
  const level = journeyFor(course).level;
  if (!Number.isInteger(unit?.level) || unit.level > level) return false;
  if (unit.level < level) return path[unit.level - 1].units.some(item => item.id === unit.id);
  const step = path[unit.level - 1];
  const index = step?.units.findIndex(item => item.id === unit.id) ?? -1;
  return index >= 0 && (index === 0 || step.units.slice(0, index).every(previous => completed(previous, course)));
}

export function levelComplete(course, level) {
  const step = path[level - 1];
  return Boolean(step && (course.practiceBest?.[checkpointKey(course, level)] ?? 0) >= checkpointPassMark);
}

export function checkpointUnlocked(course, level) {
  const step = path[level - 1];
  return Boolean(step && level <= journeyFor(course).level);
}

export function accessibleLevel(course) {
  // Read-only access checks must not mutate a saved course (e.g., while browsing
  // vocabulary). Persist advancement when the journey is explicitly accessed.
  const savedLevel = course.journey?.level ?? 1;
  const reached = usesLegacyAssessments(course)
    ? Math.max(legacyLevelFor(savedLevel), course.legacyUnlockedV1Level ?? 1)
    : savedLevel;
  let level = Math.min(maxLevel, Math.max(1, reached));
  while (level < maxLevel && levelComplete(course, level)) level++;
  return level;
}

export function journeyStatus(course) {
  const journey = journeyFor(course);
  const current = path[journey.level - 1];
  const done = current.units.filter(unit => completed(unit, course)).length;
  const testPassed = levelComplete(course, current.level);
  const fill = testPassed ? 1 : done / (current.units.length + 1);
  return { current, fill, next: path[journey.level], complete: journey.level === maxLevel && fill === 1 };
}

// The word groups a lesson teaches, by topic (lessonTopics). Every group of a
// level belongs to exactly one of its lessons, so the words its level test asks
// about are all taught along the way.
export function lessonVocabularyGroups(unit) {
  const step = path[(unit?.level ?? 0) - 1];
  if (!step?.units.includes(unit)) return [];
  return (lessonTopics[unit.id] ?? [])
    .map(id => step.wordGroups.find(group => group.id === id))
    .filter(Boolean);
}

export function lessonVocabulary(unit) {
  return lessonVocabularyGroups(unit).flatMap(group => group.words);
}

// The lesson that teaches each word (by topic) and each phrase of the path.
let teachingLesson;
function lessonTeaching(id) {
  teachingLesson ??= new Map(path.flatMap(step => step.units.flatMap(unit =>
    [...lessonVocabulary(unit), ...unit.phrases].map(entry => [entry.id, unit]))));
  return teachingLesson.get(id);
}

// Luğat reveals a level lesson by lesson. Earlier levels show everything; on the
// learner's level, a lesson's words and phrases appear once the lesson is finished,
// and anything already met (on a word card, in practice or a test) stays visible.
export function entryRevealed(course, entry, level = accessibleLevel(course)) {
  if (!entry?.level || entry.level > level) return false;
  if (entry.level < level || course.cards?.[entry.id] || course.vocabProgress?.[entry.id]?.introducedAt) return true;
  const unit = lessonTeaching(entry.id);
  return Boolean(unit && completed(unit, course));
}

export function needsSupport(course, skill) {
  const recent = journeyFor(course).recent[skill] ?? [];
  return recent.length >= 4 && recent.filter(Boolean).length * 2 < recent.length;
}

export function workingLevel(course, skill) {
  return Math.max(1, journeyFor(course).level - Number(needsSupport(course, skill)));
}

export function recordJourney(course, answers, activity, now = Date.now()) {
  const { level } = journeyFor(course);
  const journey = course.journey;
  for (const { id, correct, skill } of answers) {
    if (skill) journey.recent[skill] = [...(journey.recent[skill] ?? []), correct].slice(-6);
    if (!correct || !entryLevels.has(id)) continue;
    const card = course.cards[id];
    const delayed = card?.step >= 0 && card.due <= now;
    if (activity === 'review' && (!delayed || !journey.evidence[id])) continue;
    journey.evidence[id] = Math.max(journey.evidence[id] ?? 0, skill === 'recall' || delayed ? 2 : 1);
  }
  journey.lastActivity = activity;
  return level;
}

export function applyPlacement(course, answers) {
  const { level: current } = journeyFor(course);
  // Two questions per level, in level order. A level with both answers right is
  // passed. One slip in the whole test is forgiven when the next level is then
  // answered perfectly; otherwise the learner starts at the level they missed.
  let placed = 1;
  let slipForgiven = false;
  for (let level = 1; level <= maxLevel; level++) {
    const pair = [answers[level * 2 - 2], answers[level * 2 - 1]];
    if (pair.some(answer => !answer)) break;
    const right = pair.filter(answer => answer.correct).length;
    if (right === 2) {
      placed = Math.min(maxLevel, level + 1);
    } else if (right === 1 && !slipForgiven && level < maxLevel) {
      slipForgiven = true;
    } else break;
  }
  if (usesLegacyAssessments(course)) {
    course.legacyUnlockedV1Level = Math.max(course.legacyUnlockedV1Level ?? 1, placed);
  } else {
    course.journey.level = Math.max(course.journey.level, placed);
  }
  course.placementDone = true;
  return Math.max(current, placed);
}

// Whether more placement answers could still change the result of applyPlacement:
// once a level is missed (beyond the one forgiven slip), the level is decided.
export function placementSettled(answers) {
  let slipForgiven = false;
  for (let level = 1; level <= maxLevel; level++) {
    const first = answers[level * 2 - 2];
    const second = answers[level * 2 - 1];
    const canSlip = !slipForgiven && level < maxLevel;
    if (!first) return false;
    if (!second) return !first.correct && !canSlip;
    const right = Number(first.correct) + Number(second.correct);
    if (right === 2) continue;
    if (right === 1 && canSlip) { slipForgiven = true; continue; }
    return true;
  }
  return true;
}

export function dueForLevel(course, now = Date.now()) {
  const level = accessibleLevel(course);
  return reviewQueue(course, false, now).filter(entry => (entryLevels.get(entry.id) ?? Infinity) <= level);
}

export function nextActivity(course, now = Date.now()) {
  const journey = journeyFor(course);
  const due = dueForLevel(course, now);
  if (due.length >= 3 && journey.lastActivity !== 'review') return { type: 'review', queue: due.slice(0, reviewRoundSize) };
  const step = path[journey.level - 1];
  const unit = step.units.find(item => !completed(item, course));
  if (unit) return { type: 'lesson', unit };
  if (checkpointUnlocked(course, step.level) && !levelComplete(course, step.level)) {
    return { type: 'checkpoint', level: step.level };
  }
  const story = path[workingLevel(course, 'reading') - 1].stories
    .find(item => !storyPassed(item, course.storyBest?.[item.id], course));
  if (story && journey.lastActivity !== 'reading') return { type: 'story', story };
  return { type: 'mixed' };
}
