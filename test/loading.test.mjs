import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import vm from 'node:vm';
import { codes } from '../dist/content.mjs';
import { preferredPair } from '../dist/engine.mjs';
import { insideTelegram, launchLanguage, miniAppData } from '../dist/auth.mjs';
import { fontHintKey, fontSubsets, rememberFonts, themeHintKey } from '../dist/theme.mjs';

const root = new URL('../dist/', import.meta.url);
const read = name => readFileSync(new URL(name, root), 'utf8');
const html = read('index.html');
const bright = read('bright.css');

// The modules a file imports or re-exports statically, as names in dist/.
function imports(name) {
  return [...read(name).matchAll(/^\s*(?:import|export)\s[^;]*?\sfrom\s*'\.\/([\w-]+\.mjs)'/gm)].map(([, file]) => file);
}

test('index.html preloads exactly the modules app.mjs imports, so they arrive in one wave', () => {
  const preloaded = [...html.matchAll(/<link rel="modulepreload" href="\.\/([\w-]+\.mjs)">/g)].map(([, file]) => file);
  const reached = new Set();
  const queue = ['app.mjs'];
  while (queue.length) {
    for (const file of imports(queue.shift())) if (!reached.has(file)) { reached.add(file); queue.push(file); }
  }
  assert.ok(reached.size > 40, `${reached.size} modules`);
  assert.equal(new Set(preloaded).size, preloaded.length, 'no module is listed twice');
  assert.deepEqual([...preloaded].sort(), [...reached].sort());
  const modules = readdirSync(root).filter(file => file.endsWith('.mjs') && file !== 'app.mjs');
  assert.deepEqual(modules.filter(file => !reached.has(file)).sort(), ['grammar-hints.mjs', 'listening-scenes.mjs'],
    'hidden grammar hints and deferred listening scenes are the only modules outside the app dependency graph');
});

test('the page shows the mark while the modules load, and nothing of it without JavaScript', () => {
  const main = html.match(/<main id="main"[^>]*>([\s\S]*?)<\/main>/)[1];
  assert.match(main, /<div class="boot" aria-hidden="true"><span class="boot-mark"><\/span><\/div>/);
  // After every stylesheet, or styles.css would show the mark again.
  assert.ok(html.indexOf('<noscript><style>.boot { display: none; }</style></noscript>') > html.lastIndexOf('<link rel="stylesheet"'));
  const styles = read('styles.css');
  assert.match(styles, /\.boot-mark \{[^}]*background: url\(\.\/mark\.svg\)/, 'Calm shows its own mark');
  assert.match(bright, /:root\[data-theme="bright"\] \.boot-mark \{ background-image: url\(\.\/mark-bright\.svg\); \}/);
  assert.match(styles, /@media \(prefers-reduced-motion: reduce\) \{ \.boot-mark \{ animation: none; \} \}/);
});

// Runs the inline script at the top of index.html against a stand-in browser.
const headScript = html.match(/<script>([\s\S]*?)<\/script>/)[1];
// A Telegram client has a native bridge (or embeds the page in a frame) and puts launch data in the hash.
function runtime({ bridge = false, frame = false } = {}) {
  const window = bridge ? { TelegramWebviewProxy: { postEvent() {} } } : {};
  window.parent = frame ? {} : window;
  return window;
}
const launchHash = user => '#tgWebAppData=' + encodeURIComponent('user=' + encodeURIComponent(JSON.stringify(user)) + '&auth_date=1&hash=x');

function runHeadScript({ stored = {}, languages = ['en-US'], blocked = false, telegram = {}, hash = '' } = {}) {
  const links = [];
  const attributes = { 'data-theme': 'bright' };
  const sandbox = runtime(telegram);
  if (sandbox.parent === sandbox) sandbox.parent = sandbox;
  Object.assign(sandbox, {
    location: { hash },
    URLSearchParams, // a browser API, missing from a bare vm context
    navigator: { languages, language: languages[0] },
    document: {
      documentElement: { removeAttribute: name => { delete attributes[name]; } },
      createElement: () => ({}),
      head: { append: link => links.push(link) }
    }
  });
  sandbox.window = sandbox;
  Object.defineProperty(sandbox, 'localStorage', { get() {
    if (blocked) throw new Error('SecurityError');
    return { getItem: key => stored[key] ?? null };
  } });
  vm.runInNewContext(headScript, sandbox);
  const preloads = links.filter(link => link.rel === 'preload');
  const scripts = links.filter(link => link.src);
  return { theme: attributes['data-theme'] ?? null, links: preloads, scripts, fonts: preloads.map(link => link.href.match(/nunito-([\w-]+)\.woff2$/)[1]) };
}

test('a Calm choice and blocked storage are honored before the first paint', () => {
  assert.ok(headScript.includes(`localStorage.getItem('${themeHintKey}')`));
  assert.deepEqual(runHeadScript({ stored: { [themeHintKey]: 'calm' } }), { theme: null, links: [], scripts: [], fonts: [] }, 'Calm draws no Nunito');
  assert.deepEqual(runHeadScript({ blocked: true }), { theme: 'bright', links: [], scripts: [], fonts: [] });
});

test('Bright preloads the Nunito subsets the learner\'s languages need', () => {
  assert.ok(headScript.includes(`localStorage.getItem('${fontHintKey}')`));
  const fontFiles = new Set([...bright.matchAll(/url\(\.\/(fonts\/nunito-[\w-]+\.woff2)\)/g)].map(([, file]) => './' + file));
  for (const link of runHeadScript({ languages: ['ru-RU'] }).links) {
    assert.deepEqual({ ...link, href: undefined }, { rel: 'preload', as: 'font', type: 'font/woff2', crossOrigin: 'anonymous', href: undefined });
    assert.ok(fontFiles.has(link.href), link.href + ' is a subset bright.css uses');
  }
  // Whatever the app remembers for a pair is exactly what the page preloads next time.
  for (const base of codes) for (const target of codes.filter(code => code !== base)) {
    const saved = new Map();
    rememberFonts([base, target], { getItem: key => saved.get(key) ?? null, setItem: (key, value) => saved.set(key, value) });
    assert.deepEqual(runHeadScript({ stored: { [fontHintKey]: saved.get(fontHintKey) }, languages: ['de'] }).fonts, fontSubsets([base, target]), base + '>' + target);
  }
  // A first visit has no hint: it goes by the pair the app will start with.
  for (const languages of [['en-US'], ['ru-RU', 'en'], ['tr'], ['fr-FR', 'ru'], ['uz-Latn-UZ'], ['ar'], ['zh-CN'], []]) {
    const { base, target } = preferredPair(languages);
    assert.deepEqual(runHeadScript({ languages }).fonts, fontSubsets([base, target]), languages.join(','));
  }
  assert.deepEqual(runHeadScript({ stored: { [fontHintKey]: 'latin ../../evil cyrillic' } }).fonts, ['latin', 'cyrillic'], 'only known subsets');
});

test('a first Mini App launch preloads the fonts for Telegram\'s language, as the app starts in it', () => {
  const cases = [
    { label: 'native app, Russian Telegram, English WebView', telegram: { bridge: true }, hash: launchHash({ id: 7, language_code: 'ru' }), languages: ['en-US'] },
    { label: 'Telegram Web frame, Turkish', telegram: { frame: true }, hash: launchHash({ id: 7, language_code: 'tr' }), languages: ['en-US'] },
    { label: 'a crafted link outside Telegram is ignored', telegram: {}, hash: launchHash({ id: 7, language_code: 'ru' }), languages: ['en-US'] },
    { label: 'no language in the launch data', telegram: { bridge: true }, hash: launchHash({ id: 7 }), languages: ['ru-RU'] },
    { label: 'malformed launch data', telegram: { bridge: true }, hash: '#tgWebAppData=user%3D%7Bnot-json', languages: ['tr'] },
    { label: 'unsupported Telegram language', telegram: { bridge: true }, hash: launchHash({ id: 7, language_code: 'fr' }), languages: ['ru'] }
  ];
  for (const { label, telegram, hash, languages } of cases) {
    // What app.mjs computes for startingPair, from the same functions.
    const { base, target } = preferredPair([launchLanguage(miniAppData({ hash }, undefined, runtime(telegram))), ...languages]);
    assert.deepEqual(runHeadScript({ telegram, hash, languages }).fonts, fontSubsets([base, target]), label);
  }
  assert.deepEqual(runHeadScript({ telegram: { bridge: true }, hash: launchHash({ id: 7, language_code: 'ru' }) }).fonts, ['latin', 'cyrillic']);
  assert.deepEqual(runHeadScript({ telegram: { bridge: true }, hash: launchHash({ id: 7, language_code: 'ru' }), stored: { [fontHintKey]: 'latin' } }).fonts, ['latin'],
    'a remembered pair still wins, as the saved choice does in the app');
});

test('inside Telegram the SDK starts loading with the page, wherever the app would load it', () => {
  for (const telegram of [{ bridge: true }, { frame: true }, {}]) {
    const { scripts } = runHeadScript({ telegram, stored: { [themeHintKey]: 'calm' } });
    assert.equal(scripts.length, Number(insideTelegram(runtime(telegram))), JSON.stringify(telegram));
    for (const script of scripts) {
      assert.equal(script.id, 'telegram-web-app');
      assert.equal(script.async, true);
      assert.equal(typeof script.onerror, 'function', 'it marks itself done, so the app does not wait for a failed load');
    }
  }
  // Even where storage is blocked, the SDK still starts.
  assert.equal(runHeadScript({ telegram: { bridge: true }, blocked: true }).scripts.length, 1);
  // The app waits on that same script and loads the same file when it is missing.
  const app = read('app.mjs');
  const src = runHeadScript({ telegram: { bridge: true } }).scripts[0].src;
  assert.ok(app.includes(`const telegramSdk = '${src}';`), src);
  assert.match(app, /document\.getElementById\('telegram-web-app'\)/);
});

test('Telegram\'s colors change wherever the page\'s theme does', () => {
  const app = read('app.mjs');
  const applied = [...app.matchAll(/applyTheme\((?:[^()]|\([^()]*\))*\);\n(.*)\n(.*)\n/g)];
  assert.equal(applied.length, (app.match(/\bapplyTheme\(/g) ?? []).length, 'every call is checked');
  assert.ok(applied.length >= 2, 'the render and the Appearance setting');
  for (const [call, next, after] of applied) {
    assert.ok([next, after].some(line => line.trim() === 'matchTelegramColors();'), call.trim());
  }
  // A change of the device's light or dark setting re-checks them as well.
  assert.match(app, /darkScheme\?\.addEventListener\?\.\('change', matchTelegramColors\)/);
});
