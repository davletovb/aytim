import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');
const scratch = mkdtempSync(join(tmpdir(), 'aytim-build-'));
const build = name => {
  const out = join(scratch, name);
  execFileSync(process.execPath, [join(root, 'scripts/build.mjs'), out], { stdio: 'pipe' });
  return out;
};
const out = build('one');
const read = name => readFileSync(join(out, name), 'utf8');
const html = read('index.html');
const files = directory => readdirSync(directory, { recursive: true }).filter(name => statSync(join(directory, name)).isFile()).map(name => name.split('\\').join('/'));
test.after(() => rmSync(scratch, { recursive: true, force: true }));

const script = html.match(/<script type="module" src="\.\/(app\.[0-9a-f]{10}\.js)"><\/script>/)?.[1];
const sheet = html.match(/<link rel="stylesheet" href="\.\/(app\.[0-9a-f]{10}\.css)">/)?.[1];

test('the built page loads one hashed script and one hashed stylesheet', () => {
  assert.ok(script && existsSync(join(out, script)), 'script');
  assert.ok(sheet && existsSync(join(out, sheet)), 'stylesheet');
  assert.equal(html.match(/<link rel="stylesheet"/g).length, 1);
  assert.equal(html.match(/<script type="module"/g).length, 1);
  assert.doesNotMatch(html, /modulepreload|(?:src|href)="\.\/[\w-]+\.(?:mjs|css)/);
  assert.match(html, /navigator\.serviceWorker\.register\('\.\/sw\.js'\)/);
  // The inline head script (theme, fonts, Telegram SDK) is carried over as written.
  const head = page => page.match(/<script>\{[^]*?<\/script>/)[0];
  assert.equal(head(html), head(readFileSync(join(dist, 'index.html'), 'utf8')));
  assert.ok(html.indexOf('<noscript><style>.boot') > html.indexOf(`href="./${sheet}"`), 'the no-script rule still comes last');
});

test('a file is named by its content, wherever the build runs', () => {
  const code = read(script).replace(/\/\/# sourceMappingURL=\S+\s*$/, '');
  assert.equal(script, `app.${createHash('sha256').update(code).digest('hex').slice(0, 10)}.js`);
  assert.equal(sheet, `app.${createHash('sha256').update(read(sheet)).digest('hex').slice(0, 10)}.css`);
  assert.match(read(script), new RegExp(`//# sourceMappingURL=${script.replace('.', '\\.')}\\.map\\n$`));
  const map = JSON.parse(read(script + '.map'));
  assert.ok(map.sources.includes('dist/app.mjs'), 'sources are named from the repository root');
  const again = build('elsewhere/deeper');
  assert.deepEqual(files(again).filter(name => name.startsWith('app.')).sort(), files(out).filter(name => name.startsWith('app.')).sort());
  assert.equal(readFileSync(join(again, 'sw.js'), 'utf8'), read('sw.js'));
});

test('the bundle keeps text as written and everything else is copied', () => {
  const code = read(script);
  for (const word of ['Русский', 'العربية', 'O‘zbekcha', 'Türkçe']) assert.ok(code.includes(word), word);
  assert.doesNotMatch(code, /\\u04[0-9a-f]{2}/i, 'Cyrillic is not escaped');
  const bundled = new Set(['index.html', '_headers']);
  for (const name of files(dist).filter(name => !/\.(mjs|css)$/.test(name) && !bundled.has(name))) {
    assert.ok(existsSync(join(out, name)), name);
  }
  // The stylesheet's fonts and marks resolve next to it.
  for (const [, url] of read(sheet).matchAll(/url\(\.\/([^)"]+)\)/g)) assert.ok(existsSync(join(out, url)), url);
  const raw = files(dist).filter(name => name.endsWith('.mjs')).reduce((sum, name) => sum + statSync(join(dist, name)).size, 0);
  assert.ok(statSync(join(out, script)).size < raw * 0.9, 'the script is minified');
});

test('hashed files are kept for a year; the page and the worker are always checked', () => {
  const headers = read('_headers');
  assert.match(headers, /\/app\.\*\n {2}Cache-Control: public, max-age=31536000, immutable/);
  assert.match(headers, /\/sw\.js\n {2}Cache-Control: public, max-age=0, must-revalidate/);
  assert.match(headers, /\n\/\n {2}Cache-Control: public, max-age=0, must-revalidate/);
  assert.doesNotMatch(headers, /\/\*\.(mjs|css)/);
  for (const rule of ['/*.svg', '/fonts/*', '/*.png', '/*.jpg']) assert.ok(headers.includes(rule + '\n'), rule);
});

test('the service worker keeps the shell for offline use and never caches the API', () => {
  const worker = read('sw.js');
  execFileSync(process.execPath, ['--check', join(out, 'sw.js')]);
  const shell = JSON.parse(worker.match(/const shell = (\[.*\]);/)[1]);
  assert.deepEqual(shell.slice(0, 3), ['./', `./${script}`, `./${sheet}`]);
  for (const entry of shell.slice(1)) assert.ok(existsSync(join(out, entry)), entry);
  assert.match(worker, /url\.pathname\.startsWith\('\/api\/'\)\) return;/);
  // Kept-copy-first only for artwork, fonts and the manifest; modules and anything else go to the network.
  assert.match(worker, /else if \(\/\\\.\(svg\|png\|jpg\|woff2\|webmanifest\)\$\/\.test\(url\.pathname\)\) event\.respondWith\(cachedThenRefreshed/);
  assert.doesNotMatch(worker, /\n {2}else event\.respondWith/);
  assert.match(worker, /const version = '[0-9a-f]{12}';/);
  // The offline page always matches the files stored with it: kept only at install, after its
  // script and stylesheet, and only if it loads them; navigations never replace it.
  const install = worker.slice(worker.indexOf("addEventListener('install'"), worker.indexOf("addEventListener('activate'"));
  assert.match(install, /shell\.slice\(1, 3\)\.every\(file => html\.includes\('"' \+ file \+ '"'\)\)/);
  assert.ok(install.indexOf('cache.addAll(shell.slice(1))') < install.indexOf("cache.put('./', response)"), 'its files before the page');
  const page = worker.slice(worker.indexOf('async function page('), worker.indexOf('async function hashed('));
  assert.doesNotMatch(page, /\.put\(/);
  assert.match(page, /caches\.open\(pages\)\)\.match\('\.\/', match\)/);
});

test('the worker\'s version changes with its own code, not only with the page', () => {
  const script = readFileSync(join(root, 'scripts/build.mjs'), 'utf8');
  assert.match(script, /createHash\('sha256'\)\.update\(html\)\.update\(shell\.join\(\)\)\.update\(worker\)/);
  // The code that is hashed is the code that is written.
  assert.match(script, /writeFileSync\(join\(out, 'sw\.js'\), `[^`]*const version = '\$\{version\}';\\n` \+ worker\);/);
});

test('the build only clears its own output, never the source or unrelated files', () => {
  // A copy of the repository layout, so a guard that failed could only delete copies.
  const sandbox = join(scratch, 'sandbox');
  mkdirSync(join(sandbox, 'scripts'), { recursive: true });
  cpSync(join(root, 'scripts/build.mjs'), join(sandbox, 'scripts/build.mjs'));
  cpSync(dist, join(sandbox, 'dist'), { recursive: true });
  symlinkSync(join(root, 'node_modules'), join(sandbox, 'node_modules'), 'dir');
  const source = files(join(sandbox, 'dist')).sort();
  const attempt = target => {
    try { execFileSync(process.execPath, [join(sandbox, 'scripts/build.mjs'), target], { stdio: 'pipe' }); return 'built'; }
    catch (error) { return String(error.stderr); }
  };
  for (const target of [join(sandbox, 'dist'), join(sandbox, 'dist/build'), sandbox, scratch]) {
    assert.match(attempt(target), /overlaps the source/, target);
  }
  const notes = join(sandbox, 'notes');
  mkdirSync(notes);
  writeFileSync(join(notes, 'keep.txt'), 'mine');
  assert.match(attempt(notes), /not an earlier build/);
  assert.equal(readFileSync(join(notes, 'keep.txt'), 'utf8'), 'mine');
  writeFileSync(join(sandbox, 'a-file'), 'mine');
  assert.match(attempt(join(sandbox, 'a-file')), /not an earlier build/);
  assert.deepEqual(files(join(sandbox, 'dist')).sort(), source, 'the source is untouched');
  // A new or empty directory, and an earlier build, are fine.
  mkdirSync(join(sandbox, 'empty'));
  for (const target of [join(sandbox, 'fresh'), join(sandbox, 'empty'), join(sandbox, 'fresh')]) assert.equal(attempt(target), 'built', target);
  assert.ok(existsSync(join(sandbox, 'fresh/sw.js')));
});

test('deploys serve the build, and development serves dist as it is', () => {
  const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
  assert.match(readFileSync(join(root, 'wrangler.jsonc'), 'utf8'), /"directory": "\.\/build"/);
  assert.match(pkg.scripts.deploy, /^npm run build && .*wrangler deploy$/);
  assert.match(pkg.scripts['deploy:check'], /^npm run build && wrangler deploy --dry-run$/);
  assert.match(pkg.scripts.dev, /wrangler dev --assets \.\/dist$/);
  assert.match(readFileSync(join(root, '.gitignore'), 'utf8'), /^build\/$/m);
});
