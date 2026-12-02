import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { copy } from '../dist/copy.mjs';

const root = new URL('../dist/', import.meta.url);
const html = readFileSync(new URL('index.html', root), 'utf8');
const app = readFileSync(new URL('app.mjs', root), 'utf8');
const meta = property => html.match(new RegExp(`<meta (?:property|name)="${property}" content="([^"]*)">`))?.[1];

// Pixel size of a PNG (IHDR) or baseline/progressive JPEG (SOF0/SOF2).
function imageSize(file) {
  const bytes = readFileSync(new URL(file, root));
  if (bytes.readUInt32BE(0) === 0x89504e47) return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
  for (let offset = 2; offset < bytes.length;) {
    const marker = bytes[offset + 1], length = bytes.readUInt16BE(offset + 2);
    if (marker === 0xc0 || marker === 0xc2) return [bytes.readUInt16BE(offset + 7), bytes.readUInt16BE(offset + 5)];
    offset += 2 + length;
  }
  throw new Error('No size in ' + file);
}

test('link previews show the shipped image at the production origin', () => {
  const wrangler = readFileSync(new URL('../wrangler.jsonc', import.meta.url), 'utf8');
  const origin = wrangler.match(/"PUBLIC_APP_ORIGIN": "([^"]+)"/)[1];
  assert.equal(meta('og:url'), origin + '/');
  const image = meta('og:image');
  assert.ok(image.startsWith(origin + '/'), 'crawlers need an absolute URL');
  const file = image.slice(origin.length + 1);
  assert.deepEqual(imageSize(file), [Number(meta('og:image:width')), Number(meta('og:image:height'))]);
  assert.deepEqual(imageSize(file), [1200, 630]);
  assert.ok(meta('og:image:alt'));
  assert.equal(meta('twitter:card'), 'summary_large_image');
});

test('the app can be installed: a manifest with existing icons of the sizes it names', () => {
  assert.match(html, /<link rel="manifest" href="\.\/manifest\.webmanifest">/);
  const manifest = JSON.parse(readFileSync(new URL('manifest.webmanifest', root), 'utf8'));
  assert.equal(manifest.name, 'Aytim');
  assert.equal(manifest.start_url, './');
  assert.equal(manifest.display, 'standalone');
  assert.ok(manifest.icons.some(icon => icon.sizes === '512x512' && icon.purpose === 'maskable'));
  for (const icon of manifest.icons) {
    assert.ok(existsSync(new URL(icon.src, root)), icon.src);
    assert.deepEqual(imageSize(icon.src).join('x'), icon.sizes, icon.src);
  }
  const touch = html.match(/<link rel="apple-touch-icon" href="\.\/([^"]+)">/)[1];
  assert.deepEqual(imageSize(touch), [180, 180]);
});

test('every screen names itself in the tab and history', () => {
  const start = app.indexOf('function render(');
  const render = app.slice(start, app.indexOf('\nfunction ', start + 10));
  assert.ok(render.indexOf('document.title = screenTitle();') > render.indexOf('views[page](progress);'), 'after the screen is drawn');
  const title = app.slice(app.indexOf('function screenTitle('), app.indexOf('\n}\n', app.indexOf('function screenTitle(')));
  assert.match(title, /navPages\.includes\(page\) \? t\(page === 'home' \? 'learn' : page\)/, 'main screens use their navigation label');
  assert.match(title, /main\.querySelectorAll\('h1'\)\]\.find\(heading => !heading\.closest\('\[hidden\]'\)\)/, 'others their visible heading');
});

test('a learner who has not practiced is invited to start, in every interface language', () => {
  for (const [code, strings] of Object.entries(copy)) {
    assert.ok(strings.startLearning?.trim(), code);
    assert.notEqual(strings.startLearning, strings.continueLearning, code);
  }
  assert.match(app, /button\(courseStarted\(current, next\) \? 'continueLearning' : 'startLearning', 'continue-learning'/);
});

test('buttons with a visible label say it in their accessible name', () => {
  // The level test spells out its visible text first; the target picker is named by its content.
  assert.match(app, /const testLabel = \[t\('levelTest'\), testSummary, testScore, levelLabel\(step\.level\)/);
  assert.match(app, /<small>\$\{h\(testSummary\)\}<\/small>/);
  const picker = app.slice(app.indexOf('function targetButton('), app.indexOf('\nfunction ', app.indexOf('function targetButton(') + 10));
  assert.doesNotMatch(picker, /aria-label=/);
  assert.match(picker, /<span class="q-sr-only">\$\{h\(t\('target'\)\)\} · <\/span>/);
});
