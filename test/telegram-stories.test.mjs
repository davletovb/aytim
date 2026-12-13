import test from 'node:test';
import assert from 'node:assert/strict';
import { Miniflare, convertV4MiniflareOptions } from 'miniflare';
import { workerOptions, migrate } from './worker-helper.mjs';
import { botWebhook } from '../src/telegram-bot.mjs';
import { navigationActions } from '../src/telegram-navigation.mjs';
import { stories } from '../dist/stories.mjs';

test('Telegram stories enforce level access and explain the first answer in rich and plain cards', async () => {
  const mf = new Miniflare(convertV4MiniflareOptions(workerOptions));
  const originalFetch = globalThis.fetch;
  try {
    await migrate(mf);
    const db = await mf.getD1Database('DB');
    const now = Date.now();
    const state = { base: 'uz', target: 'ar', courses: {} };
    const saved = JSON.stringify(state);
    await db.prepare('INSERT INTO learners (id,state_json,created_at,updated_at) VALUES (?,?,?,?)')
      .bind('reader', saved, now, now).run();
    await db.prepare('INSERT INTO telegram_accounts (telegram_id,learner_id,display_name,created_at,last_login_at) VALUES (?,?,?,?,?)')
      .bind('42', 'reader', 'Reader', now, now).run();

    const calls = [];
    const env = { DB: db, TELEGRAM_BOT_TOKEN: 'test', TELEGRAM_WEBHOOK_SECRET: 'test', TELEGRAM_FULL_CHAT: '1',
      PUBLIC_APP_ORIGIN: 'https://aytim.test', TELEGRAM_RICH_MESSAGES: '1' };
    let messageId = 50, screen, editFailure = false;
    globalThis.fetch = async (url, options) => {
      if (!String(url).startsWith('https://api.telegram.org/')) return originalFetch(url, options);
      const method = new URL(url).pathname.split('/').pop();
      const payload = JSON.parse(options.body);
      calls.push({ method, payload });
      if (method === 'answerCallbackQuery') return Response.json({ ok: true, result: true });
      if (editFailure && method === 'editMessageText') {
        editFailure = false;
        return Response.json({ ok: false, error_code: 503 }, { status: 503 });
      }
      assert.ok(['sendRichMessage', 'sendMessage', 'editMessageText'].includes(method));
      screen = { ...payload, message_id: payload.message_id ?? ++messageId };
      return Response.json({ ok: true, result: screen });
    };
    let updateId = 1;
    const chat = { id: 42, type: 'private' }, from = { id: 42 };
    const post = (update, id = updateId++) => botWebhook(new Request('https://aytim.test/api/telegram/webhook', {
      method: 'POST', headers: { 'X-Telegram-Bot-Api-Secret-Token': 'test' },
      body: JSON.stringify({ update_id: id, ...update })
    }), env);
    const callback = (data, message = screen) => ({
      callback_query: { id: 'tap-' + updateId, data, from, message: { chat, ...message } }
    });
    const buttons = () => (screen.rich_message?.blocks.filter(block => block.type === 'buttons')
      .map(block => block.buttons) ?? screen.reply_markup.inline_keyboard).flat();
    const session = () => db.prepare('SELECT * FROM bot_story_sessions ORDER BY message_id DESC LIMIT 1').first();
    const open = { message: { chat, from, text: '/stories' } };
    const currentState = value => db.prepare('UPDATE learners SET state_json=? WHERE id=?')
      .bind(JSON.stringify(value), 'reader').run();
    const originalWarn = console.warn;

    assert.equal((await post(callback(navigationActions.stories, { message_id: 10 }))).status, 200);
    const first = await session();
    const story = stories.find(item => item.id === first.story_id);
    assert.equal(story.level, 1);
    const appButton = buttons().find(item => item.web_app);
    assert.equal(new URL(appButton.web_app.url).searchParams.get('open'), 'story:' + story.id);
    const paragraphs = screen.rich_message.blocks.filter(block => block.type === 'paragraph').map(block => block.text);
    assert.ok(paragraphs.includes(story.lines.map(line => line.text.ar).join('\n')));
    const options = buttons().filter(option => /^[ABC]$/.test(option.text));
    assert.equal(options.length, 3);
    const correct = JSON.parse(first.option_order).indexOf(0);
    for (const item of options) assert.ok(Buffer.byteLength(item.callback_data) <= 64);
    const wrong = options.find((_, index) => index !== correct);
    const response = callback(wrong.callback_data);
    const responseId = updateId++;
    editFailure = true;
    console.warn = () => {};
    try {
      assert.equal((await post(response, responseId)).status, 503);
    } finally {
      console.warn = originalWarn;
    }
    assert.equal((await post(response, responseId)).status, 200);
    assert.match(JSON.stringify(screen.rich_message), /Töğri javob/);
    const selected = (await session()).selected_index;
    await post(callback(options[correct].callback_data));
    assert.equal((await session()).selected_index, selected);
    await post(callback(buttons().find(item => item.text === 'Nega?').callback_data));
    assert.match(JSON.stringify(screen.rich_message), /Hikoyadan/);
    assert.equal(screen.reply_markup, undefined);
    await post(callback('story:' + first.id + ':plain-note'));
    assert.equal(screen.rich_message, undefined);
    assert.match(screen.text, /Hikoyadan/);
    assert.ok(buttons().some(item => item.text.includes('Keyingi hikoya')));

    await post(callback(navigationActions.stories));
    assert.notEqual((await session()).story_id, first.story_id);
    await currentState({ ...state, courses: { 'uz>ar': { best: {}, cards: {}, curriculumVersion: 2, journey: { level: 19, evidence: {}, recent: {}, lastActivity: null } } } });
    delete env.TELEGRAM_RICH_MESSAGES;
    await post(open);
    const extended = stories.find(item => item.id === 'library-hours-pilot');
    const levelStories = stories.filter(item => item.level === extended.level);
    for (const _ of levelStories) {
      if ((await session()).story_id === extended.id) break;
      await post(callback(navigationActions.stories));
    }
    const advanced = await session();
    assert.equal(advanced.story_id, extended.id);
    assert.ok(advanced.story_revision);
    assert.equal(screen.rich_message, undefined);
    assert.ok(screen.text.includes(extended.lines.at(-1).text.ar));
    // L13-20 Telegram stories render the question and choices in the target language.
    assert.ok(screen.text.includes(extended.questions[3].prompt.text.ar));
    const advancedData = buttons()[0].callback_data;
    const screenBeforeStale = screen;
    for (const staleRevision of [null, 'stale-story-revision']) {
      await db.prepare('UPDATE bot_story_sessions SET story_revision=? WHERE id=?')
        .bind(staleRevision, advanced.id).run();
      await post(callback(advancedData));
      assert.equal(calls.at(-1).method, 'answerCallbackQuery');
      assert.match(calls.at(-1).payload.text, /Hikoya eskirgan/);
      assert.equal(screen, screenBeforeStale);
      assert.equal((await session()).selected_index, null);
    }
    await db.prepare('UPDATE bot_story_sessions SET story_revision=? WHERE id=?')
      .bind(advanced.story_revision, advanced.id).run();
    await currentState(state);
    await post(callback(advancedData));
    assert.match(calls.at(-1).payload.text, /Hikoya eskirgan/);
    assert.equal((await session()).selected_index, null);
    assert.deepEqual(await db.prepare('SELECT revision,state_json FROM learners WHERE id=?').bind('reader').first(),
      { revision: 0, state_json: saved });
  } finally {
    globalThis.fetch = originalFetch;
    await mf.dispose();
  }
});

test('every Telegram story question points to an in-range question and valid supporting sentence indices', async () => {
  const { storyQuestions, storyRevision } = await import('../src/telegram-stories.mjs');
  assert.equal(Object.keys(storyQuestions).length, stories.length);
  for (const story of stories) {
    const entry = storyQuestions[story.id];
    assert.ok(Array.isArray(entry) && entry.length >= 2, story.id + ': missing storyQuestions entry');
    const [questionIndex, ...evidence] = entry;
    assert.ok(Number.isInteger(questionIndex) && questionIndex >= 0 && questionIndex < story.questions.length, story.id + ': invalid questionIndex');
    assert.equal(new Set(evidence).size, evidence.length, story.id + ': duplicate evidence index');
    for (const lineIndex of evidence) {
      assert.ok(Number.isInteger(lineIndex) && lineIndex >= 0 && lineIndex < story.lines.length, story.id + ': invalid lineIndex ' + lineIndex);
    }
    assert.ok(await storyRevision(story), story.id + ': revision');
  }
});
