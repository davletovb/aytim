import { newCourse, pairKey, shuffled, validPair } from '../dist/engine.mjs';
import { accessibleLevel, path, storyUnlocked } from '../dist/journey.mjs';
import { validateState } from '../dist/progress-data.mjs';
import { hash } from './http.mjs';
import { appKeyboard, chatLabel, chatLanguage, homeButton, miniAppButton, navigationButton, primaryButton } from './telegram-navigation.mjs';
import { chatBase, chatText as t } from './telegram-copy.mjs';
import { deliverLearningCard, learningCard, messageText } from './telegram-rich.mjs';

// Each story uses one existing comprehension question. The remaining
// indices point to the sentences that support its answer in all six languages.
export const storyQuestions = {
  chairs: [2, 1, 2, 3],
  'new-classmate': [2, 3, 4],
  'blue-cup': [1, 1],
  'red-notebook': [3, 3, 5],
  'morning-train-time': [2, 1, 2, 3],
  'ticket-prices': [2, 0, 1, 4],
  'quiet-evening': [2, 3],
  'saturday-at-home': [2, 2, 3],
  walk: [1, 3],
  riverside: [2, 2, 3],
  gift: [1, 2],
  'last-loaf': [2, 2],
  'shared-dinner': [0, 1],
  rain: [1, 1, 2],
  soup: [1, 2, 3],
  'library-card': [2, 3],
  'pharmacy-queue': [2, 4],
  'new-meeting-time': [2, 2, 3, 4],
  'missed-call-plan': [2, 2, 3],
  'clinic-checkup': [2, 3, 4],
  'pharmacy-instructions': [2, 2],
  'receipt-and-exchange': [1, 3, 4],
  'wifi-at-the-cafe': [1, 3],
  platform: [1, 2, 4],
  'missed-coach': [2, 3],
  'baggage-report': [1, 1],
  keys: [2, 2, 3, 4],
  'old-photo': [3, 1, 3, 5],
  'leaking-tap': [1, 2, 6],
  'missing-delivery': [1, 3],
  'rain-barrel': [2, 0, 2, 3, 7],
  'mistake-notebook': [2, 2, 3],
  'route-home': [1, 1, 3],
  'clinic-route': [2, 5],
  team: [2, 2, 3, 4],
  'clear-request': [2, 4],
  'meeting-notes': [2, 1, 2, 3],
  'shelf-pilot': [2, 1, 4, 5],
  'survey-decision': [2, 2, 3, 4],
  'library-hours-pilot': [3, 8],
  'three-ways-to-ask': [4, 10, 11],
  'two-reports-one-recommendation': [3, 12, 13, 14]
};

const catalog = new Map(path.flatMap(level => level.stories)
  .filter(story => Object.hasOwn(storyQuestions, story.id))
  .map(story => [story.id, story]));
const revisions = new WeakMap();
const lifetime = 30 * 60 * 1000;
const letters = ['A', 'B', 'C'];
const button = (text, id, action) => ({ text, callback_data: 'story:' + id + ':' + action });

export async function storyRevision(story) {
  if (!story || !Object.hasOwn(storyQuestions, story.id)) return null;
  let revision = revisions.get(story);
  if (!revision) {
    const [questionIndex, ...evidence] = storyQuestions[story.id];
    const { prompt, choices } = story.questions[questionIndex];
    revision = await hash(JSON.stringify({
      id: story.id,
      level: story.level,
      title: story.title,
      lines: story.lines.map(line => line.text),
      questionIndex,
      evidence,
      prompt: prompt.text ?? prompt,
      choices: choices.map(choice => choice.text ?? choice)
    }));
    revisions.set(story, revision);
  }
  return revision;
}

function renderStory(env, story, session, note = false) {
  const [base, target] = session.pair.split('>');
  const [questionIndex, ...evidence] = storyQuestions[story.id];
  const { prompt, choices } = story.questions[questionIndex];
  const answers = JSON.parse(session.option_order);
  // Telegram stays in base through Level 12 and uses paraphrased target for Levels 13-20.
  const qLang = story.level >= 13 ? target : base;
  const textOf = entry => (entry.text ?? entry)[qLang];
  const correct = textOf(choices[0]);
  const paragraphs = [
    chatLabel('stories',base) + ' · ' + chatLanguage(target,base) + ' · ' + t(base,'levelNumber',{n:story.level}),
    story.lines.map(line => line.text[target]).join('\n'),
    { text: textOf(prompt), bold: true }
  ];
  let keyboard;
  if (session.selected_index == null) {
    paragraphs.push(answers.map((choice, index) => letters[index] + '. ' + textOf(choices[choice])).join('\n'));
    keyboard = [letters.map((letter, index) => button(letter, session.id, index)), [homeButton(base)]];
  } else {
    const selected = answers[session.selected_index];
    paragraphs.push(selected === 0
      ? '✓ ' + t(base,'correct') + ' ' + correct
      : '✗ ' + t(base,'yourAnswer',{answer:textOf(choices[selected])}) + '\n' + t(base,'correctAnswer') + ': ' + correct);
    if (note) paragraphs.push(t(base,'fromStory') + '\n' + evidence.map(index => {
      const line = story.lines[index].text;
      return line[target] + '\n' + line[base];
    }).join('\n\n'));
    keyboard = [
      [primaryButton(navigationButton('stories', base, t(base,'nextStory')))],
      note ? [homeButton(base)] : [button(t(base,'why'), session.id, 'why'), homeButton(base)]
    ];
  }
  const app = miniAppButton(env, t(base,'storyInApp'), 'story:' + story.id);
  if (app) keyboard.push([app]);
  return learningCard(story.title[target], paragraphs, { inline_keyboard: keyboard });
}

async function deliverStory(env, call, session, story, { plain = false, note = false } = {}) {
  const sent = await deliverLearningCard(env, call, session.telegram_id, renderStory(env, story, session, note), {
    messageId: session.message_id, plain
  });
  if (sent?.message_id && sent.message_id !== session.message_id)
    await env.DB.prepare('UPDATE bot_story_sessions SET message_id=? WHERE id=? AND message_id IS ?')
      .bind(sent.message_id, session.id, session.message_id).run();
}

export async function startStory(env, call, telegramId, learner, state, base = state?.base) {
  if (!validPair(state?.base, state?.target))
    return call(env, 'sendMessage', {
      chat_id: telegramId, ...messageText(chatLabel('stories',base), [t(base,'choosePair')]),
      reply_markup: appKeyboard(env,undefined,base)
    });
  const pair = pairKey(state.base, state.target);
  const current = state.courses?.[pair] ?? newCourse();
  const level = accessibleLevel(current);
  const pool = [
    ...path[level - 1].stories,
    ...path.slice(level).flatMap(step => step.stories).filter(story => storyUnlocked(current, story))
  ].filter(story => catalog.has(story.id));
  if (!pool.length) return call(env, 'sendMessage', {
    chat_id: telegramId, ...messageText(chatLabel('stories',base), [t(base,'storiesInApp')]),
    reply_markup: appKeyboard(env,'stories',base)
  });
  const last = await env.DB.prepare(
    'SELECT story_id FROM bot_story_sessions WHERE telegram_id=? AND pair=? AND message_id IS NOT NULL ' +
    'ORDER BY created_at DESC, message_id DESC LIMIT 1'
  ).bind(telegramId, pair).first();
  const previous = pool.findIndex(story => story.id === last?.story_id);
  const story = pool[(previous + 1) % pool.length];
  const revision = await storyRevision(story);
  const now = Date.now();
  const session = {
    id: crypto.randomUUID(), telegram_id: telegramId, pair, story_id: story.id,
    story_revision: revision, message_id: null,
    option_order: JSON.stringify(shuffled([0, 1, 2]))
  };
  await env.DB.batch([
    env.DB.prepare('DELETE FROM bot_story_sessions WHERE id IN (' +
      'SELECT id FROM bot_story_sessions WHERE expires_at<? LIMIT 20)').bind(now),
    env.DB.prepare(`INSERT INTO bot_story_sessions
      (id,telegram_id,learner_id,pair,story_id,story_revision,option_order,created_at,expires_at) VALUES (?,?,?,?,?,?,?,?,?)`)
      .bind(session.id, telegramId, learner.id, pair, story.id, revision, session.option_order, now, now + lifetime)
  ]);
  await deliverStory(env, call, session, story);
}

export async function storyCallback(env, call, telegramId, query) {
  const match = /^story:([a-f0-9-]{36}):([0-2]|why|plain|plain-note)$/.exec(query.data ?? '');
  if (!match) return false;
  const [, id, action] = match;
  const now = Date.now();
  const session = await env.DB.prepare(`
    SELECT s.*, l.state_json FROM bot_story_sessions s
    JOIN telegram_accounts a ON a.telegram_id=s.telegram_id AND a.learner_id=s.learner_id
    JOIN learners l ON l.id=s.learner_id
    WHERE s.id=? AND s.telegram_id=? AND s.message_id=? AND s.expires_at>?
  `).bind(id, telegramId, query.message.message_id, now).first();
  let state = null;
  try {
    const raw = JSON.parse(session?.state_json ?? 'null');
    if (raw) state = validateState(raw);
  } catch { state = null; }
  const base = chatBase(state?.base,query.from?.language_code);
  const story = catalog.get(session?.story_id);
  const revision = await storyRevision(story);
  if (!story || !revision || session.story_revision !== revision ||
      session.pair !== pairKey(state?.base, state?.target) ||
      !storyUnlocked(state.courses?.[session.pair] ?? newCourse(), story)) {
    await call(env, 'answerCallbackQuery', { callback_query_id: query.id, text: t(base,'storyExpired') });
    return true;
  }
  const note = action === 'why' || action === 'plain-note';
  if (note && session.selected_index == null) {
    await call(env, 'answerCallbackQuery', { callback_query_id: query.id, text: t(base,'answerFirst') });
    return true;
  }
  if (!note && action !== 'plain') {
    const result = await env.DB.prepare(`
      UPDATE bot_story_sessions SET selected_index=COALESCE(selected_index,?)
      WHERE id=? AND telegram_id=? AND message_id=? AND story_revision=? AND expires_at>?
      RETURNING selected_index
    `).bind(Number(action), id, telegramId, session.message_id, revision, now).first();
    if (!result) {
      await call(env, 'answerCallbackQuery', { callback_query_id: query.id, text: t(base,'storyExpired') });
      return true;
    }
    session.selected_index = result.selected_index;
  }
  await call(env, 'answerCallbackQuery', { callback_query_id: query.id });
  await deliverStory(env, call, session, story, {
    plain: action.startsWith('plain') || !query.message.rich_message, note
  });
  return true;
}
