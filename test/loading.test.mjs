import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import vm from 'node:vm';
import { codes } from '../dist/content.mjs';
import { preferredPair } from '../dist/engine.mjs';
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
  assert.deepEqual(modules.filter(file => !reached.has(file)), [], 'every module in dist/ is part of the app');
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
function runHeadScript({ stored = {}, languages = ['en-US'], blocked = false } = {}) {
  const links = [];
  const attributes = { 'data-theme': 'bright' };
  const sandbox = {
    navigator: { languages, language: languages[0] },
    document: {
      documentElement: { removeAttribute: name => { delete attributes[name]; } },
      createElement: () => ({}),
      head: { append: link => links.push(link) }
    }
  };
  Object.defineProperty(sandbox, 'localStorage', { get() {
    if (blocked) throw new Error('SecurityError');
    return { getItem: key => stored[key] ?? null };
  } });
  vm.runInNewContext(headScript, sandbox);
  return { theme: attributes['data-theme'] ?? null, links, fonts: links.map(link => link.href.match(/nunito-([\w-]+)\.woff2$/)[1]) };
}

test('a Calm choice and blocked storage are honored before the first paint', () => {
  assert.ok(headScript.includes(`localStorage.getItem('${themeHintKey}')`));
  assert.deepEqual(runHeadScript({ stored: { [themeHintKey]: 'calm' } }), { theme: null, links: [], fonts: [] }, 'Calm draws no Nunito');
  assert.deepEqual(runHeadScript({ blocked: true }), { theme: 'bright', links: [], fonts: [] });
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
