import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';
import { languages, phrases } from '../dist/content.mjs';
import { copy } from '../dist/copy.mjs';
import { makeWordBank, tileWords, wordBankMatches, wordBankSelection } from '../dist/word-bank.mjs';

const css = readFileSync(new URL('../dist/styles.css', import.meta.url), 'utf8');
const app = readFileSync(new URL('../dist/app.mjs', import.meta.url), 'utf8');

// Every question type uses one card: header, instruction, prompt panel, answer area, footer.
test('question cards use only the shared type scale', () => {
  const scale = css.match(/:root \{ --q-prompt: (\d+)px; --q-prompt-long: (\d+)px; --q-instruction: (\d+)px; --q-answer: (\d+)px; --q-support: (\d+)px; --q-meta: (\d+)px; \}/);
  assert.ok(scale, 'the unified card defines its type scale');
  assert.deepEqual(scale.slice(1).map(Number), [26, 21, 18, 17, 15, 13]);
  // Fixed sizes allowed outside the scale: 12 px caps labels and the 14 px listen pill / reading aid.
  const allowed = /^(var\(--q-(prompt|prompt-long|instruction|answer|support|meta)\)|12px|14px)$/;
  const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
    .filter(([, selector]) => /(^|[\s,])\.(q-|option-copy|word-bank-tile|match-card\b)/.test(selector.trim()) && !/@media/.test(selector));
  assert.ok(rules.length > 20);
  for (const [, selector, body] of rules) {
    for (const [, size] of body.matchAll(/font-size:\s*([^;]+);/g)) {
      assert.match(size.trim(), allowed, selector.trim() + ' uses a size outside the scale: ' + size);
    }
  }
});

test('old one-off question layouts are gone', () => {
  for (const name of ['quiz-prompt', 'quiz-phrase', 'session-progress', 'skill-prompt', 'skill-source', 'flashcard-face',
    'lesson-flow-context', 'lesson-flow-audio', 'word-bank-actions', 'match-footer', 'reading-reference', 'skill-record-start']) {
    assert.ok(!app.includes(name), 'app.mjs still renders ' + name);
    assert.ok(!css.includes('.' + name), 'styles.css still styles ' + name);
  }
  for (const part of ['function questionHeader', 'function questionInstruction', 'function promptPanel', 'function questionFooter']) {
    assert.ok(app.includes(part), part);
  }
  // Each screen family builds its card from the shared header.
  for (const screen of ['function renderQuiz', 'function renderSkillSession', 'function renderObjectiveReview', 'function renderMatch']) {
    const start = app.indexOf(screen);
    const body = app.slice(start, app.indexOf('\nfunction ', start + 10));
    assert.ok(/questionHeader\(|lessonHeader\(/.test(body), screen + ' uses the shared header');
    assert.ok(body.includes('questionFooter('), screen + ' uses the shared footer');
  }
});

test('a card keeps its footer in view, and a phone tab bar steps aside for every card', () => {
  // The footer, with the feedback and the button that moves on, sticks to the bottom of a tall card.
  assert.match(css, /\.q-foot \{ position: sticky; inset-block-end: 0;/);
  // Every screen that draws a question card is an exercise page, and only those are.
  const views = [...app.match(/const views = \{([\s\S]*?)\};/)[1].matchAll(/'?([\w-]+)'?: (render\w+)/g)];
  const exercisePages = new Set([...app.match(/const exercisePages = new Set\(\[([^\]]*)\]\)/)[1].matchAll(/'([\w-]+)'/g)].map(([, page]) => page));
  assert.ok(views.length > 10);
  for (const [, page, render] of views) {
    const start = app.indexOf(`function ${render}(`);
    const body = app.slice(start, app.indexOf('\nfunction ', start + 10));
    assert.equal(exercisePages.has(page), body.includes('q-card'), `${page} (${render})`);
  }
  assert.ok(app.includes("document.body.classList.toggle('is-exercise', exercisePages.has(page))"));
  assert.match(css, /@media \(max-width: 725px\) \{\s*body\.is-exercise \{ --q-foot-inset: var\(--safe-bottom\); padding-block-end: 0; \}\s*body\.is-exercise \.sidebar \{ display: none; \}/);
  // Taking the tab bar's place at the bottom edge, the footer keeps clear of the home indicator,
  // including the one Telegram reports for its Mini App sheet.
  assert.match(css, /:root \{ --safe-bottom: max\(env\(safe-area-inset-bottom, 0px\), var\(--tg-safe-area-inset-bottom, 0px\)\); \}/);
  assert.match(css, /\.q-foot \{[^}]*padding-block: 16px calc\(var\(--q-pad\) \+ var\(--q-foot-inset, 0px\)\);/);
});

test('vocabulary review asks scored questions instead of subjective flashcard ratings', () => {
  assert.ok(app.includes('function renderObjectiveReview()'));
  assert.ok(app.includes('function answerObjectiveChoice('));
  assert.ok(app.includes('function chooseObjectiveMatch('));
  assert.ok(app.includes('function nextObjectiveReview('));
  for (const obsolete of ['renderFlashcard', 'revealFlashcard', 'rateFlashcard', 'rate-known', 'rate-again']) {
    assert.ok(!app.includes(obsolete), 'old self-rating UI still present: ' + obsolete);
  }
});

test('card text exists in all six interface languages', () => {
  const keys = ['skillReading', 'lessonFlowNewPhrases', 'listenHint', 'lessonAudioStop', 'bankPlaceholder', 'storyQuestion', 'revealPlaceholder',
    'objectiveReviewAllCorrect', 'matchInstruction', 'pairs', 'cardLabel', 'taskLabel', 'situation', 'translateWord'];
  assert.equal(Object.keys(copy).length, 6);
  for (const [code, strings] of Object.entries(copy)) for (const key of keys) assert.ok(strings[key]?.trim(), code + ': ' + key);
});

test('lesson and skill writing mark an unnatural order wrong and show the natural sentence', () => {
  const names = ['h', 'phraseMarkup', 'checkWordBank', 'finishAnswer', 'renderSkillSession', 'showFeedback', 'wordBankMarkup'];
  const functions = names.map(name => {
    const start = app.indexOf('function ' + name + '(');
    assert.ok(start >= 0, name + ' is available');
    return app.slice(start, app.indexOf('\n}', start) + 2);
  });
  const check = new Script(functions.join('\n') + '\ncheckWordBank();');
  const empty = () => '';
  const panels = Object.fromEntries(['backButton', 'heading', 'skillName', 'levelLabel', 'questionHeader',
    'questionInstruction', 'promptPanel', 'promptText', 'questionFooter'].map(name => [name, empty]));
  const answers = [
    // "حقيبتي هذه." needs a context; "تعزف أختي الكبرى على الغيتار." is natural verb-first Arabic.
    ['belongings-1', 'حقيبتي هذه.', false, 'هذه حقيبتي.'],
    ['free-time-3', 'تعزف أختي الكبرى على الغيتار.', true]
  ];
  for (const [id, sentence, accepted, reference] of answers) {
    const entry = phrases.find(phrase => phrase.id === id);
    const wordBank = makeWordBank(entry, 'ar', () => 0.4);
    const remaining = [...wordBank.expected];
    const bankPlaced = tileWords(sentence, 'ar').map(word => remaining.splice(remaining.findIndex(tile => tile.text === word), 1)[0].id);
    const question = { task: 'write', core: true, entry, wordBank };
    for (const mode of ['lesson', 'checkpoint', 'check', 'practice', 'skill check']) {
      const label = id + ' ' + mode;
      const isSkill = mode === 'practice' || mode === 'skill check';
      const compact = mode !== 'check';
      const run = isSkill
        ? { skill: 'writing', stage: 'task', assessment: mode === 'skill check', level: 1, index: 0,
          bankIndex: 0, bankPlaced: [...bankPlaced], tasks: [question], outcomes: [] }
        : { kind: mode, index: 0, bankPlaced: [...bankPlaced], questions: [question], answers: [] };
      const feedback = {};
      const main = {
        querySelector: selector => selector === '#answer-feedback' ? feedback : { focus() {} },
        querySelectorAll: () => []
      };
      check.runInNewContext({
        ...panels,
        main, run, languages, wordBankMatches, wordBankSelection, page: isSkill ? 'skill' : 'quiz',
        state: { base: 'en', target: 'ar', transliterate: false },
        activeWordBank: () => wordBank, compactQuiz: () => compact, skillForQuestion: () => 'recall',
        t: key => copy.en[key], icon: empty, stopAudio: empty,
        recoveryActivity: item => ({ task: 'recovery', entry: item.entry }),
        showNextQuestionButton: empty, rememberLesson: empty, saveQuizResult: empty, placementSettled: () => false
      });
      assert.equal(isSkill ? run.outcomes[0].referenceMatch : run.answers[0].correct, accepted, label);
      assert.equal(feedback.className, 'answer-feedback ' + (accepted ? 'correct' : 'incorrect'), label);
      if (accepted) {
        // A natural order earns a plain "Correct!", with nothing else to read.
        const verdict = compact ? '<span class="q-sr-only">Correct!</span>' : '<strong>Correct!</strong>';
        assert.equal(feedback.innerHTML, verdict, label);
      } else {
        assert.doesNotMatch(feedback.innerHTML, /Correct!/u, label);
        assert.match(feedback.innerHTML, new RegExp('lang="ar" dir="rtl">' + reference.replace('.', '\\.') + '</span>', 'u'), label);
      }
    }
  }
});

test('right-to-left text in rows and match cards lines up on one edge', () => {
  // A shrink-to-fit text column made each Arabic line end where its translation
  // ended. The column must fill its row or card so every line shares one edge.
  for (const selector of ['.q-row > div:first-child', '.match-card > span:first-child']) {
    const rule = css.match(new RegExp(selector.replace(/[.*+?^${}()|[\]\\>]/g, '\\$&') + '\\s*\\{([^}]*)\\}'));
    assert.ok(rule, selector + ' is styled');
    assert.match(rule[1], /flex:\s*1 1 auto/, selector + ' fills the available width');
    assert.match(rule[1], /min-inline-size:\s*0/, selector + ' can shrink for long text');
  }
});
