# Development

All source paths and commands below are relative to the repository root.

## Run locally

The complete browser app, including all learning content, lives in `dist/` as native JavaScript modules, with no browser package dependencies: edit them in place and reload. Deploys serve a built copy (see Loading below), but `npm run dev` and static servers use `dist/` as it is. `src/worker.mjs` provides a same-origin API backed by Cloudflare D1 (SQLite). Node.js 22 or newer runs the development tools and tests.

To run with Cloudflare's local server:

```sh
npm ci
npm test
npm run dev
```

Open the local URL printed by Wrangler, normally <http://localhost:8787>. `dev` applies pending migrations to a local SQLite database before starting, then serves `dist/` directly. Local development never uses the production database. `npm run preview` builds first and serves `build/`, as production does, service worker included.

For a simple static server without installing Node.js dependencies, run the following from the repository root:


```sh
python3 -m http.server 8080 --directory dist
```

Open <http://localhost:8080>. This static-only mode keeps local progress and JSON backups; online saving and Telegram accounts require the Worker. Serve the files over HTTP rather than opening `index.html` directly, so JavaScript modules load correctly.

## Source layout

- `dist/index.html`: page shell, branding, and metadata.
- `dist/app.mjs`: navigation, interface, saved state, and browser audio.
- `dist/cloud-sync.mjs`: browser save queue, offline retries, migration, and refreshing from other devices.
- `dist/progress-merge.mjs`: combines two devices' progress for the same account so nothing practiced is lost.
- `dist/auth.mjs`, `dist/account-data.mjs`: Telegram sign-in and separate local account caches.
- `dist/progress-data.mjs`: shared save validation for the API and JSON imports.
- `dist/content.mjs`, `dist/words.mjs`, `dist/stories.mjs`: learning content.
- `dist/word-orders.mjs`: other natural word orders accepted in word-bank answers.
- `dist/speaker-forms.mjs`: feminine speaker forms of Russian, Arabic and German lesson phrases.
- `dist/uzbek-spelling.mjs`: the 2026 Uzbek alphabet, and reading the earlier spelling learners and speech services still use.
- `dist/engine.mjs`, `dist/journey.mjs`, `dist/practice.mjs`, `dist/skill-lab.mjs`, `dist/lesson-flow.mjs`, `dist/word-bank.mjs`, `dist/home-progress.mjs`: learning and progress logic.
- `dist/*copy.mjs`: interface translations.
- `dist/styles.css`, `dist/home.css`, and SVG assets: presentation (the unified question card is in `styles.css`).
- `dist/bright.css`, `dist/theme.mjs`, `dist/fonts/`, `dist/mark-bright.svg`: the Bright theme, the default (see Appearance).
- `src/worker.mjs`: progress API.
- `src/speech.mjs`, `src/recognition.mjs`: Azure text-to-speech audio, and speaking-check recognition (Azure for Uzbek, Workers AI Whisper otherwise).
- `dist/speech-capture.mjs`, `dist/browser-speech.mjs`: recording a speaking check in the page, and the browser-recognition fallback.
- `src/auth.mjs`, `src/telegram.mjs`, `src/sessions.mjs`: verified Telegram accounts and sessions.
- `docs/telegram-auth.md`: BotFather, Cloudflare, migration, and rollout instructions.
- `migrations/`: versioned D1 database schema.
- `test/progress.test.mjs`, `test/auth.test.mjs`: local workerd/D1 integration tests for progress, restart persistence, both Telegram sign-in routes, and account isolation.

## Loading

`dist/index.html` lists every module `app.mjs` imports, directly or through
another module, as a `modulepreload` hint. Without them the browser only
discovers a module after parsing the one that imports it, so the modules
arrive in waves and each wave costs a round trip; with them they arrive in
one. `test/loading.test.mjs` fails when the list and the imports drift apart,
so a new module needs its hint. Until the first screen replaces it, `<main>`
shows the mark (`.boot`), and the inline script at the top of the page
preloads the Nunito subsets the learner's languages need (see
[Interface and appearance](interface.md)). `dist/_headers` keeps the scripts
and styles revalidating, because neither carries a content hash, and lets the
artwork and fonts be held for a day.

### The deployed build

`npm run deploy` (and so Cloudflare's Git builds, with no change to their
settings) first runs `npm run build`, and Wrangler serves the result, `build/`
(git-ignored). `scripts/build.mjs` makes it from `dist/` with esbuild:

- `app.mjs` and every module it imports become one minified script, and the
  three stylesheets one stylesheet, each named by a hash of its content
  (`app.<hash>.js`). The page loads two files instead of 55, and
  `build/_headers` lets browsers keep them for a year; a change ships under a
  new name. The script has a source map naming the `dist/` modules.
- `index.html` is rewritten to load them. The build stops with an error if the
  markup it rewrites has moved.
- `sw.js`, a service worker registered after the page loads, keeps the app
  usable offline. A first visit stores the page, the script, the stylesheet,
  the Latin font and the marks; artwork and the other fonts are kept once used.
  The page itself always comes from the network, so a deploy shows at once; the
  stored copy opens when the network fails or has not answered in 3 seconds.
  That copy is the worker's own: stored at install, after the script and
  stylesheet it loads, and only if it loads them (a deploy landing mid-install
  fails the install, which the browser retries). Pages fetched later are never
  stored, so the offline copy cannot name files that were not kept. The API is
  never cached. A new deploy's worker takes over on the next visit and deletes
  the previous version's files; its version changes with the page, the stored
  files or its own code. To retire the worker, deploy an
  `sw.js` that calls `self.registration.unregister()`.

The script is about 308 KiB once Cloudflare has compressed it (the 52 separate
modules were about 405 KiB), and the stylesheet about 18 KiB. Roughly half of
the script is the catalog, which carries all six languages even though a
learner reads two; splitting it per language would mean loading languages
asynchronously wherever the app switches them. `test/build.test.mjs` runs the
build and checks its output. It builds only into a directory of its own: never
`dist/`, inside it or around it, and it clears an existing directory only when
that holds an earlier build (marked by the generated `_headers`).

For deployment, see [Cloudflare deployment](deployment.md). For the appearance implementation, see [interface and appearance](interface.md).
