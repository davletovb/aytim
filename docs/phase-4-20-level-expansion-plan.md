# 20-Level Curriculum & Exercise-Quality Implementation Plan

> [!NOTE]
> **Review Document Only — No Implementation Code Modified Yet (Revision 3).**
> **Date:** 2026-12-05 · **Baseline:** `main` at commit `3f2f6de` · **Parent audit:** [Content Quality, Curriculum Gaps & Granular Numbered-Level Audit](./content-quality-audit-2026-12-05.md)
> **Revision 3 updates:** Resolves all second-pass PR #90 review findings — guards `GET` and `PUT /api/progress` (matching the actual Worker verb), makes Stage 2 a forward-compatible rollback target and versions browser storage keys (`v3` seeded non-destructively from `v2`), normalizes D1 progress at Telegram review start and uses one shared `reviewEntryPermitted` check at start and commit, preserves Luğat's lesson-by-lesson `entryRevealed` behavior, fixes `vocabShape` to avoid Turkish `-mak/-mek` noun false positives (`ekmek`, `mercimek`, `yemek`) and upgrades punctuation matching to 3-way (`?`/`؟`, `!`, other) with unit-scoped curated distractors so lessons do not swap punctuation giveaways for familiarity giveaways, routes lesson gaps through `gapCandidates` with a translation-MCQ fallback when `< 3` distractors exist, triggers migration on `(course.curriculumVersion ?? 1) < 2`, and refines explicit-ID word relocations (`entry.id ??= …`), `(v1Level, v1Order)` metadata, `directions.level` speaking onset, and Stage 2 editorial gating.

---

## Locked Product Decisions
1. **Execution Order:** Ship **exercise-engine quality fixes first** (Stage 1) against the unchanged 8-level catalog so existing and future content immediately gets leak-free MCQs and review rounds, multi-word curated gap-fills, and speech number normalization.
2. **Progression Shape:** Transition from `8 levels × 8 lessons` (`64` lessons) to a **granular re-indexed `20 levels × 5 lessons` (`100` lessons, `600` phrases, `42` stories)** numbered `Level 1` through `Level 20` — with **no** "Beginner / Intermediate / Advanced" labels in the UI.
   - `5 lessons + 1 checkpoint = 6 stops` per level fits cleanly in a 2-row path on desktop, keeps `skillRoundSize = 5` in [`dist/skill-lab.mjs`](../dist/skill-lab.mjs#L13) intact, satisfies `>= 4` word groups per level in [`dist/practice.mjs`](../dist/practice.mjs#L187), and makes each numbered level a brisk ~35–45 minute milestone.
3. **Forward-Compatible Rollback Target & Atomic Cutover:** Stage 2 ships forward-compatible save validation (accepting levels `1..20` and preserving `curriculumVersion` + legacy fields without migrating or capping `journey.level` downward) on `main` while `path.length` is still `8`, establishing **Stage 2 as the minimum safe rollback target**. Nothing writes `curriculumVersion` into saves before Stage 5. **`v1 → v2` migration activates atomically in Stage 5** alongside all 20 levels, versioned `v3` browser storage keys, and the `GET`/`PUT /api/progress` version guard.
4. **Foundational Lexical Gaps:** Resolved natively inside the 20-level map via dedicated, topic-matched lessons (core verbs, question words, `yes/no`, countries/languages, teens & `40–1,000` numbers/prices, informal `sen / ты / du` speech, staple produce/meals, city transport, health/pharmacy, tech/banking/housing).
5. **Hints & Grammar Notes Visibility:** Keep [`alphabetSection`](../dist/app.mjs#L2332-L2354), [`languageNotesSection`](../dist/app.mjs#L2357-L2366), and new non-Arabic grammar/register hints **hidden in the UI**, while authoring and test-validating them in dedicated data modules ([`dist/language-notes.mjs`](../dist/language-notes.mjs) + new `dist/grammar-hints.mjs`) so they can be surfaced later without touching catalog files. Existing Arabic addressee hints in [`dist/arabic-address.mjs`](../dist/arabic-address.mjs) remain active.

---

## Staged Execution Overview

```mermaid
flowchart LR
  S1["Stage 1: Engine & Review Quality Fixes (8L)"] --> S2["Stage 2: Forward-Compatible Infra & Safe Rollback Target (8L)"]
  S2 --> S3["Stage 3: Hidden Hints Module (8L)"]
  S3 --> S4["Stage 4: Author L1-L10 on 20L Branch (+18 Lessons)"]
  S4 --> S5["Stage 5: Author L11-L20 + Atomic v2 Cutover (+18 Lessons)"]
  S5 --> S6["Stage 6: Checkpoint Transfer Sampling & Morph Word Banks"]
```

*(Stages 1, 2, and 3 ship independently to `main` on the 8-level catalog. Stage 4 builds `Levels 1–10` on the 20-level integration branch, and Stage 5 completes `Levels 11–20` and flips `path.length = 20` + `curriculumVersion = 2` atomically on merge.)*

---

## Stage 1 — Exercise-Engine & Review Quality Fixes (Ships First on Current 8-Level Catalog)

> [!IMPORTANT]
> Stage 1 makes zero level-number changes, writes no `curriculumVersion` field, and does **not** alter story quiz languages yet (preventing premature cut-off shifts on 8-level travel stories and avoiding unscoped missing reading aids on story choices).

### 1.1 Fix Punctuation & POS Cue Leakage Without Creating In-Lesson Familiarity Giveaways
- **`[MODIFY]` [`dist/engine.mjs`](../dist/engine.mjs), [`dist/practice.mjs`](../dist/practice.mjs), [`dist/lesson-flow.mjs`](../dist/lesson-flow.mjs), [`dist/vocabulary-review.mjs`](../dist/vocabulary-review.mjs) & `[NEW]` `dist/unit-distractors.mjs`:**
  - **Exact Category Classifiers:**
    - `sentencePunctuationClass(text)`: **3-way** terminal punctuation check in the displayed option language (`to`) — `'question'` if trimmed text ends with `?` or `؟`, `'exclamation'` if it ends with `!` (covering `polite-requests-3` *"Thank you very much!"*), `'period'` otherwise.
    - `vocabShape(entry)`: uses explicit `entry.pos` when set, otherwise **English-only `'to '` prefix** (`entry.text.en.startsWith('to ')`) for `'verb'` (`0` false positives — avoiding Turkish `-mak/-mek` nouns such as `ekmek`, `yemek`, and `mercimek`, and matching the exact `8, 14, 16, 24, 25, 33, 40, 41` cumulative verb counts), German `/^(der|die|das)\s/.test(entry.text.de)` for `'noun'`, and `'modifier'` otherwise.
  - **Preventing In-Lesson Familiarity Giveaways & Locked-Lesson Leaks (Phrase MCQs):**
    - Simply pulling cross-lesson distractors inside a lesson when `unit.phrases` has only 1 `?` or 1 `!` would pit 1 just-previewed phrase against 3 unfamiliar sentences (and same-level pooling would leak unreached lessons).
    - **Catalog fix (`dist/unit-distractors.mjs`):** Provide `2–3` editorially reviewed 6-language distractors (with Arabic `romanization` and Russian stress) for each of the **22** affected units (`21` single-`?` units + `polite-requests` single-`!`) so every in-lesson MCQ draws 3 topic-coherent, same-punctuation distractors from `[...unit.phrases, ...(unit.distractors ?? [])]` — even on Lesson 1 (`greetings`) when zero other lessons are completed. (All 36 new lessons in Stages 4–5 either avoid singleton `?`/`!` or include `unit.distractors`.)
    - **Practice/Checkpoint cross-lesson pool (`makeQuestion`):** Outside lessons (or if a pool still needs top-up), draw ONLY from **already completed or earlier-level unlocked lessons** (`u.level < accessibleLevel` or `completed(u, course)` — never uncompleted later lessons of the active level), matching `sentencePunctuationClass(text[to])` and enforcing strict `searchText(opt.text[to])` distinctness.
  - **Vocabulary MCQs (`makeQuestion`):** Match `vocabShape(entry)` across `group.words` → same-level **unlocked/completed** `wordGroups` → **earlier unlocked levels `level < entry.level` ordered nearest-first** → defensive `group.words` fallback, with `searchText` deduplication in `to` (supplying genuine verb distractors for singleton-verb Levels 3, 5, and 8 from `<= entry.level`).
  - **Objective Vocabulary Review (`fillers` in [`dist/vocabulary-review.mjs`](../dist/vocabulary-review.mjs#L38-L43), shared by Web and [`src/telegram-review.mjs`](../src/telegram-review.mjs)):**
    - Order candidate fillers in 3 tiers: `(1) sameKind && sameShape` (`vocabShape` for `word-` entries; 3-way `sentencePunctuationClass` in `to` for phrases) → `(2) sameKind` (graceful fallback when a beginner's introduced `pool` has `< 3` items of that shape) → `(3) !sameKind`.

### 1.2 Upgrade [`gapQuestion`](../dist/practice.mjs#L40-L88) & Lesson Gap Selection With Safe Choice Fallback
- **`[MODIFY]` [`dist/lesson-flow.mjs`](../dist/lesson-flow.mjs#L100) & [`dist/practice.mjs`](../dist/practice.mjs):**
  - **Lesson flow fix:** Route lesson gap phrase selection in `buildLessonActivities` (`lesson-flow.mjs:100`) through `gapCandidates(phrases, target)` (preferring a multi-word phrase distinct from `phrases[0]`/`phrases[1]`; verified across all `64 × 6` lesson-language pairs that every lesson has `>= 2` multi-word phrases), so single-word utterances like Uzbek `Keçirasiz.` or `Salom!` are never blanked into contextless `"____."` prompts in lessons.
  - **Token selection cascade in `gapQuestion`:**
    1. Curated `entry.gaps?.[target]` (primary path for grammar/collocation pivots; sampled via `random()` when multiple pivots exist).
    2. Content-length non-initial tokens (`tokens.slice(1)` with `length >= (target === 'ar' ? 2 : 3)`) that have `>= 3` valid distractors, sampled via `random()` weighted toward `length >= 4` content words.
    3. Short-phrase non-initial fallback (`tokens.slice(1)` of any length — covering all 5 short multi-word translations: `"Adınız ne?"`, `"Откуда вы?"`, `"Uzak mı?"`, `"Excuse me."`, `"Saat şu an üç."`), then `tokens[0]` when `tokens.length === 1`.
  - **Distractor scarcity cascade & exercise fallback:**
    - Build distractors from `unit.phrases` + unlocked/earlier-level phrases across `(1) curated entry.gaps?.[target]?.choices` → `(2) capitalization-matched + 0.5x–1.8x length` → `(3) capitalization-matched, any length` → `(4) sentence-initial capitalization adaptation when tokens.length === 1`.
    - **Hard guarantee:** If `< 3` `searchText`-distinct distractors still exist for every candidate token of `entry`, `practiceQuestion('gap', ...)` falls back cleanly to a standard `makeQuestion` translation MCQ (`task: 'translation'`) rather than emitting an unplayable `< 4`-choice gap card.

### 1.3 In-Place Higher-Order Story Question Rewrites (Completion Credit Preserved)
- **`[MODIFY]` [`dist/stories.mjs`](../dist/stories.mjs), [`dist/more-stories.mjs`](../dist/more-stories.mjs), [`src/telegram-stories.mjs`](../src/telegram-stories.mjs):**
  - Rewrite one single-sentence `detail` question **in place** into a genuine multi-clue `inference` / `evidence` question on targeted upper-level 3-question stories (`team`, `shelf-pilot`, `meeting-notes`, `leaking-tap`) — keeping `story.questions.length === 3` so existing saved `2/3` passes remain valid.
  - Sync `storyQuestions` supporting-sentence indices in [`src/telegram-stories.mjs`](../src/telegram-stories.mjs#L10-L42), verify option-length balance in all 6 languages, and harden [`storyPassed`](../dist/stories.mjs#L571-L573) (`storyPassed(story, score = 0, course = null)`) to also honor `Boolean(course?.journey?.evidence?.['reading:' + story.id])`.

### 1.4 Speech Number Normalization Parity
- **`[MODIFY]` [`dist/skill-lab.mjs`](../dist/skill-lab.mjs#L44-L76):**
  - Bring `numberWords` in `uz`, `ar`, and `tr` to parity with `en`, `ru`, and `de` across `0–20`, tens `30–90`, `100`, and `1,000` (including multi-word compound numerals such as Uzbek `ön ikki` / `ön beş`, Turkish `on iki` / `on beş`, and Arabic `اثنا عشر / اثنتا عشرة / خمسة عشر`).

### 1.5 Stage 1 Automated Tests
- Add regression tests in [`test/catalog.test.mjs`](../test/catalog.test.mjs), [`test/vocabulary-review.test.mjs`](../test/vocabulary-review.test.mjs), [`test/lesson-flow.test.mjs`](../test/lesson-flow.test.mjs), and [`test/telegram-stories.test.mjs`](../test/telegram-stories.test.mjs) asserting:
  - `vocabShape` classifies `ekmek`, `mercimek`, `yemek`, `baguette`, and `takeout` as `'noun'` (never `'verb'`), and `ordering` (`to recommend`) draws 3 genuine verb distractors.
  - Both `?`/`؟` items and `polite-requests-3` (`!`) match 3-way terminal punctuation across all 4 options in `to`, in-lesson MCQs never pull from uncompleted future lessons, and every option's `searchText(opt.text[to])` is distinct.
  - Objective vocabulary review (`createReviewRound`) matches `vocabShape` whenever `pool` holds `>= 3` same-shape fillers.
  - Lesson flows never select single-word utterances (such as `Keçirasiz.`) for `gap`, and direct `practiceQuestion('gap', ...)` calls across all `384 × 6` translations always yield 4 distinct options (or fall back cleanly to `translation`).

---

## Stage 2 — Forward-Compatible Multi-Level Infrastructure & Safe Rollback Target (Ships on 8-Level Catalog)

> [!IMPORTANT]
> **Why Stage 2 Is the Safe Rollback Target for Stage 5:**
> Rolling back from Stage 5 to today's `3f2f6de` code would reject `level > 8` saves (causing `loadAccountProgress` + `CloudSync` `knownCopy` to overwrite D1 with a fresh state) and strip `curriculumVersion` on `level <= 8` saves (causing double-migration on roll-forward). Stage 2 ships forward-compatible validation **without** writing `curriculumVersion` or running migration, making **Stage 2 the minimum safe rollback target** once Stage 5 deploys (rolling back earlier than Stage 2 is unsupported).

### 2.1 Forward-Compatible Save Validation & Non-Capping Level Reads
- **`[NEW]` `dist/curriculum-version.mjs` & `[MODIFY]` [`dist/progress-data.mjs`](../dist/progress-data.mjs#L65-L117), [`dist/progress-merge.mjs`](../dist/progress-merge.mjs), [`dist/journey.mjs`](../dist/journey.mjs#L46-L83):**
  - `progress-data.mjs` accepts `journey.level` (`1..20`), `skills[skill].tests` (`1..20`, cap `20`), and `vocabProgress` (cap `5000`), and **preserves** optional `curriculumVersion` (`1..2`), `legacyUnlockedV1Level` (`1..9`), `practiceBest['legacy-checkpoint-1..8']`, and `skills[s].legacyTests['1'..'8']` whenever present — while **never adding `curriculumVersion` to `newCourse()` and never migrating anything in Stage 2**.
  - `progress-merge.mjs` settles `curriculumVersion` and `legacyUnlockedV1Level` with `Math.max(local, remote)` and merges `legacyTests` identically to `tests`.
  - In [`journeyFor`](../dist/journey.mjs#L49) and [`accessibleLevel`](../dist/journey.mjs#L79), clamp only the *effective* index lookup `Math.min(maxLevel, Math.max(1, journey.level))` **without overwriting `course.journey.level` downward** when `journey.level > maxLevel` — so if Stage 5 ever rolls back to Stage 2, a learner's saved `level: 13` is neither rejected nor overwritten with `8`!
- **`[MODIFY]` [`dist/cloud-sync.mjs`](../dist/cloud-sync.mjs#L70-L82):**
  - Teach `CloudSync.fail()` to recognize `error.status === 409 && error.data?.reloadRequired` by stopping background sync retries and surfacing a clean refresh-required status.

### 2.2 Dynamic Tones, Explicit Word IDs, 5-Lesson Guards & `word-orders.mjs` Audit
- **`[MODIFY]` [`dist/catalog.mjs`](../dist/catalog.mjs#L12-L18) & [`dist/words.mjs`](../dist/words.mjs#L5-L8):**
  - Switch `catalog.mjs` lesson tones to modulo indexing `tones[(level - 1) % tones.length]`.
  - Change `entry.id = 'word-' + ...` to **`entry.id ??= 'word-' + id + '-' + (index + 1)`** so individual words relocated to better-fitting groups in Stage 4 keep their exact historical `word-<oldGroup>-<oldIndex>` IDs.
- **`[MODIFY]` [`dist/extended-stories.mjs`](../dist/extended-stories.mjs#L426-L431), [`src/telegram-copy.mjs`](../src/telegram-copy.mjs#L33), [`src/telegram-bot.mjs`](../src/telegram-bot.mjs#L82):**
  - Move `kind` labels onto each `q(...)` call in `extended-stories.mjs`, and change Telegram's `{level}/8` copy to `{level}/{total}` (`total: path.length`).
- **`[MODIFY]` [`dist/practice.mjs`](../dist/practice.mjs#L169-L191), [`dist/skill-lab.mjs`](../dist/skill-lab.mjs#L23-L37), [`dist/word-orders.mjs`](../dist/word-orders.mjs):**
  - Guard `checkpointQuestions` top-up slots `5..7` (when `step.units.length < 8`) with `writingPhrases` (falling back to `'translation'`) and `gapCandidates`.
  - Update `createSkillRound` (`skill === 'writing'`) to sample randomly across all reviewed multi-word `writingPhrases` of each unit, accompanied by a **6-language native editorial audit of `word-orders.mjs`** covering multi-word phrases beyond `candidates[0]`.
  - Derive the open-ended speaking threshold in `skill-lab.mjs:37` dynamically from `units.find(unit => unit.id === 'directions').level` (`4` on 8 levels, `8` on 20 levels, valid for any path length).

---

## Stage 3 — Hidden Grammar & Register Hints Module (UI Remains Unchanged)

> [!TIP]
> Per decision #5, `entry.usage` on non-Arabic languages is **not** populated (because [`promptRows`](../dist/app.mjs#L1325) renders `entry.usage[target]` automatically). All new hints live in dedicated modules and stay hidden in the UI until a future UI surface is chosen.

- **`[NEW]` `dist/grammar-hints.mjs` & `[MODIFY]` [`dist/language-notes.mjs`](../dist/language-notes.mjs):**
  - Export `levelGrammarNotes[target][level]` and `phraseGrammarHints[entryId][target]`, localized across all `6` interface languages (`uz, en, ru, ar, tr, de`), covering register contrasts (`sen/siz`, `ты/вы`, `du/Sie`), case/suffix shifts, German V2/verb-final clauses, Russian aspect/case agreement, Turkish vowel harmony & accusative `-i`, Uzbek `-ni/-ga/-da`, and Arabic root/plural/dual forms.
  - Keep `alphabetSection()` and `languageNotesSection()` uncalled in [`renderVocabulary`](../dist/app.mjs#L2368-L2399), update [`docs/curriculum.md`](./curriculum.md#L62-L66) to reflect their hidden status, and validate 6-language completeness in [`test/translation-quality.test.mjs`](../test/translation-quality.test.mjs).

---

## Stage 4 & Stage 5 — Complete 20-Level (`100`-Lesson, `42`-Story) Curriculum & Atomic `v2` Cutover

### 4.1 Complete Level-by-Level Map (`64` Existing + `36` New = `100` Lessons)

Every existing lesson, phrase, word, dialogue, and story **keeps its exact stable ID**. The 64 existing units record static `(v1Level, v1Order)` (`1..8`, `0..7`), and existing word groups and stories record `v1Level` (`1..8`). Each of the 20 levels has a localized 6-language description in `stepDescriptions` ([`dist/journey.mjs`](../dist/journey.mjs#L8-L17)), **5 lessons (`30` phrases)**, **`5–7` topic-matched word groups (`>= 5` words each)**, **`>= 2` stories**, and **1 level checkpoint (`12` questions)**.

| Level | "You're practicing…" Theme (`stepDescriptions`) | 5 Lessons (`*` = New Lesson) | Stories (`*` = New Story) |
| :---: | :--- | :--- | :--- |
| **1** | Greetings, polite basics & introducing where you're from | `greetings`, `polite-requests`, `yes-no-questions`*, `introductions`, `countries-and-languages`* | `chairs`, `new-classmate`* |
| **2** | Classroom communication, everyday objects & core actions | `classroom-phrases`, `belongings`, `colors`, `where-things-are`, `everyday-actions`* | `blue-cup`, `red-notebook` |
| **3** | Numbers up to 1,000, prices, clock time, dates & weather | `numbers`, `counting-and-prices`*, `telling-time`, `days-and-dates`*, `seasons-and-weather`* | `morning-train-time`*, `ticket-prices`* |
| **4** | Family, home life & casual speech with friends (`sen/ты/du`) | `family`, `talking-with-friends`*, `apartment`, `home-chores`, `helping-at-home`* | `quiet-evening`, `saturday-at-home`* |
| **5** | Daily routines, meals of the day, hobbies & wellbeing | `routine`, `meals-of-the-day`*, `free-time`, `outdoors`, `wellbeing` | `walk`, `riverside` |
| **6** | Markets, fresh produce, baking & cooking for guests | `market`, `fruits-and-vegetables`*, `bakery`, `cooking`, `hosting-meal` | `gift`, `last-loaf`, `shared-dinner` |
| **7** | Cafés, ordering meals, dietary needs & restaurant issues | `cafe`, `meal`, `dietary-needs`, `takeaway`, `restaurant-problems`* | `rain`, `soup` |
| **8** | Directions, city transport, public buildings & services | `directions`, `city-transport`*, `inside-a-building`, `city-services`, `library-visit` | `library-card`, `pharmacy-queue` |
| **9** | Making plans, phone calls, appointments & invitations | `plans`, `phone-call`, `appointment`, `changing-plans`, `invitations-and-replies`* | `new-meeting-time`, `missed-call-plan`* |
| **10** | Health symptoms, doctor visits, pharmacy instructions & emergencies | `symptoms-and-pain`*, `doctor-visit`*, `at-the-pharmacy`*, `emergencies-and-help`*, `healthy-habits`* | `clinic-checkup`*, `pharmacy-instructions`* |
| **11** | Shopping, payments, returns, postage & everyday digital tools | `shopping`, `paying-for-things`, `returns-and-exchanges`*, `post-office`, `internet-and-devices`* | `receipt-and-exchange`*, `wifi-at-the-cafe`* |
| **12** | Travel choices, hotels, airports & handling disruptions | `travel-options`, `coach-trip`, `hotel`, `airport-help`, `travel` | `platform`, `missed-coach`, `baggage-report` |
| **13** | Telling past stories, childhood memories & life milestones | `story`, `memories`, `describing-change`, `describing-people`, `personal-milestones`* | `keys`, `old-photo` |
| **14** | Renting housing, repairs, deliveries, banking & neighbors | `renting-an-apartment`*, `maintenance`, `delivery-problem`, `banking-and-bills`*, `neighborhood-life`* | `leaking-tap`, `missing-delivery` |
| **15** | Community initiatives, news sources, culture & study habits | `community-garden`, `news-reports`, `cultural-traditions`*, `reflection`, `learning-strategies` | `rain-barrel`, `mistake-notebook` |
| **16** | Sharing opinions, comparing trade-offs & giving instructions | `opinions`, `compare`, `weighing-pros-and-cons`*, `instructions`, `problems` | `route-home`, `clinic-route` |
| **17** | Workplace tasks, messages, updates, apologies & formal requests | `work`, `messages`, `short-update`, `apologising`, `formal-requests` | `team`, `clear-request` |
| **18** | Meetings, constructive feedback, interviews & troubleshooting | `meeting-summary`, `feedback`, `decisions`, `interviews-and-experience`*, `technical-troubleshooting`* | `meeting-notes`, `shelf-pilot` |
| **19** | Evaluating evidence, data trends, risk & negotiating priorities | `evaluating-evidence`, `trends-and-data`*, `negotiating-priorities`, `assessing-risk`*, `policy-and-community-debate`* | `survey-decision`, `library-hours-pilot` |
| **20** | Register switching, diplomatic nuance, idioms & synthesis | `register-switching`*, `diplomatic-disagreement`*, `idiomatic-expressions`*, `synthesizing-viewpoints`*, `making-a-case`* | `three-ways-to-ask`*, `two-reports-one-recommendation`* |

### 4.2 Verified 75-Group Vocabulary Map & Explicit-ID Relocations
All 75 existing word groups (`70 + 5 = 75`) and all 541 existing words keep their exact stable IDs:
- **70 existing groups** stay with the existing lesson that currently teaches them in [`lessonTopics`](../dist/lesson-words.mjs#L245-L275).
- **5 whole existing groups** attach to earlier matching lessons in the 20-level map:
  1. `days` (`8w`) → **`L3 days-and-dates`** (so weekday names are taught in `days-and-dates` rather than waiting until `L5 routine`).
  2. `months` (`12w`) → **`L3 days-and-dates`** (relieving `routine` of its 20-word load).
  3. `seasons-and-time` (`6w`) → **`L3 seasons-and-weather`**.
  4. `weather` (`8w`) → **`L3 seasons-and-weather`** (`L5 outdoors` keeps `outdoors` `6w`).
  5. `plans-and-frequency` (`8w`: *soon, free time, together, always, sometimes, often, never, already*) → **`L5 routine`** (8 words on 1 clean card; `L9 plans` receives a new `making-plans` group).
- **8 individual words relocated with preserved explicit IDs (`entry.id ??= …` from Stage 2.2)** so no lesson is overloaded with off-topic words:
  - `word-comparison-1` (*cheap*) & `word-comparison-2` (*expensive*) → **`L3 counting-and-prices`**.
  - `word-comparison-7` (*near*) & `word-comparison-8` (*far*) → **`L8 directions`** (`city`).
  - `word-comparison-5` (*convenient*) → **`L9 changing-plans`** (`scheduling`).
  - `word-travel-1` (*train*), `word-travel-2` (*bus*), & `word-travel-8` (*map*) → **`L8 city-transport`** (paired with 5 new urban transit words: *metro, taxi, car, bicycle, traffic* = `8w`, keeping `plane, suitcase, passport, hotel, ticket` `5w` in `L12 travel`, while `L16 comparison` keeps `fast, slow, reliable` with explicit IDs + 3 new trade-off words = `6w` `>= 5`).
- **Rescaled Prerequisite Test ([`test/catalog.test.mjs`](../test/catalog.test.mjs#L198-L206)):**
  - This test evaluates single-word English headwords (`!english.includes(' ')`, **422** of the 541 existing words, skipping multi-word entries and `'to …'` infinitives). Rescale its bound from `+ 2` (`16` lessons / `25%` on 8 levels) to **`+ 4` (`20` lessons / `20%` on 20 levels)**; verified across all 422 single-word English headwords that `0` exceed `+4` (only `school`, `elevator`, `earlier` at `+4` and `goal`, `plan` at `+3`).
- **Lexical Gloss Cleanups:** Update `word-relatives-11` (`wife`) Turkish `hanım` → `eş`, and replace dictionary-style glosses (`floor of a building`, `line (of people)`, `sie (sie sind)`) with natural headwords while preserving global 6-language uniqueness.

### 4.3 Target-Language Reading Progression, Telegram Rules & Reading Aids (Stage 5 Cutover)
- **Fixed v2 Level Bands (Web vs. Telegram):**
  - **`Levels 1–7`:** Web and Telegram ask story questions and choices in `base` (native language).
  - **`Levels 8–12` (Bridge Band):** Web asks Q1 in `base` and Q2+ in paraphrased `target`; **Telegram's single selected question (`storyQuestions[id]`) remains in `base` through `Level 12`**.
  - **`Levels 13–20` (Upper/Advanced Band):** **100% paraphrased `target`-language prompts and choices** on both Web and Telegram.
- **Scoped Reading-Aid Coverage for Target-Language Story Questions:**
  - Upgrade `question(prompt, ...)` in [`dist/catalog.mjs`](../dist/catalog.mjs#L20-L24) and [`dist/stories.mjs`](../dist/stories.mjs#L5-L9) to accept `phrase(...)` objects (with manually aligned Arabic `romanization`) on all `target`-displayed questions (`Levels 8–12` Q2+ and `Levels 13–20` all questions), add every multisyllabic Russian token in those prompts/choices to [`dist/russian-stress.mjs`](../dist/russian-stress.mjs), and render `reading` prompts/options through `phraseMarkup` in [`dist/app.mjs`](../dist/app.mjs).

### 4.4 Two-Stage Bracketed Placement (`14` Questions Max Without Slip, `15` With 1-Slip Tie-Breaker)
- **`[MODIFY]` [`dist/journey.mjs`](../dist/journey.mjs#L149-L187), [`dist/practice.mjs`](../dist/practice.mjs#L155-L159), [`dist/app.mjs`](../dist/app.mjs), [`dist/copy.mjs`](../dist/copy.mjs#L37):**
  - **Stage 1 (Coarse Anchors — `Levels 1, 5, 9, 13, 17`):** `2` questions per anchor from 2 distinct lessons. Stops at the first failed anchor (`high = anchor`), setting `low` to the highest passed anchor (`0` if `L1` fails).
  - **Stage 2 (Binary Search on `[low + 1, Math.min(19, high - 1)]`):** At most `3` intermediate levels exist in any bracket (`Level 20` never needs probing because passing `Level 19` already places at `Math.min(20, 19 + 1) = 20`), requiring at most **2 probes × 2 questions = 4 questions**.
  - **One-Slip Tie-Breaker Rule:** On the first probed level where a learner scores `1/2`, ask **1 immediate confirmation question** from a 3rd lesson of that same level (`2/3` passes; `1/3` fails; both mark `slipForgiven = true`, after which a wrong first answer on any later probe fails immediately in `1` question).
  - **Verified Bounds Across All 20 Placements (`1..20`):** `2` questions (`3` with tie-breaker) for beginners (`placed = 1`), **`<= 14` questions without a slip**, and **`15` questions absolute maximum** with the 1-slip tie-breaker. Update `checkLead` in [`dist/copy.mjs`](../dist/copy.mjs#L37) in all 6 languages to remove *"16 questions"*.

### 4.5 Atomic `v1 → v2` Migration, `PUT /api/progress` Guard, Browser `v3` Keys & Earned Access (Stage 5 Cutover)

> [!WARNING]
> **Cutover & Rollback Invariants:**
> 1. **Never modify `progressEpoch`** ([`dist/learning-reset.mjs`](../dist/learning-reset.mjs#L1)), because [`ensureProgressReset`](../src/progress-reset.mjs#L7-L23) and `resetLearningCaches` wipe all courses in D1 and `localStorage`.
> 2. **Activate `v1 → v2` migration in the exact commit that switches `path.length` to `20`**, and only roll back to **Stage 2+** (never pre-Stage 2).

1. **Server `GET` & `PUT /api/progress` Guard + Browser `v3` Storage Keys ([`src/worker.mjs`](../src/worker.mjs#L25-L77), [`dist/cloud-sync.mjs`](../dist/cloud-sync.mjs#L53-L82), [`dist/account-data.mjs`](../dist/account-data.mjs#L4-L28)):**
   - **HTTP save endpoint (`GET` and `PUT`, matching `worker.mjs:26` and `cloud-sync.mjs:175`):** Stage 5 clients send `X-Aytim-Curriculum-Version: 2` on `GET` and `PUT /api/progress`. Any `GET` or `PUT /api/progress` missing `X-Aytim-Curriculum-Version: 2` receives **`409 Conflict` (`{ error: 'Client update required', reloadRequired: true }`)** before reading or writing D1, so an already-open `v1` tab cannot download a migrated save, strip `curriculumVersion`, or overwrite D1.
   - **Versioned browser storage keys (`v2` → `v3`):** Bump [`guestKeys` and `accountKeys`](../dist/account-data.mjs#L4-L28) to `aytim.progress.v3.guest` / `aytim.cloud.v3.guest` and `aytim.progress.v3.telegram.<id>` / `aytim.cloud.v3.telegram.<id>` / `aytim.import.v3.telegram.<id>`. When `v3` is absent on first load, `loadAccountProgress` seeds `v3` by migrating the existing `v2` entry in memory **without deleting the `v2` key**. Consequently:
     - An already-open pre-cutover tab writing locally writes only to `aytim.progress.v2.*` and never touches `v3` or D1 (`409` on `PUT`).
     - If Stage 5 ever rolls back to Stage 2 after an offline `v2` save, Stage 2 still has `aytim.progress.v2.*` locally and accepts synced `curriculumVersion: 2` / `level <= 20` cloud state cleanly without wiping or double-migrating.
2. **Idempotent `migrateCourseV1ToV2` Triggered on `(course.curriculumVersion ?? 1) < 2` ([`dist/progress-data.mjs`](../dist/progress-data.mjs), [`dist/engine.mjs`](../dist/engine.mjs#L41-L43)):**
   - Stage 5 sets `curriculumVersion: 2` in `newCourse()` so newly created courses never run migration.
   - Whenever `(course.curriculumVersion ?? 1) < 2`:
     1. Compute `oldAccessibleLevel` (`1..8`, or `9` when `(practiceBest['checkpoint-8'] ?? 0) >= 10`) via v1's `checkpoint-1..8` walk **before** modifying `practiceBest`.
     2. Build a **fresh** `practiceBest` object moving `'checkpoint-1'..'checkpoint-8'` → `'legacy-checkpoint-1'..'legacy-checkpoint-8'`, and a **fresh** `skills[s]` object moving `tests['1'..'8']` → `legacyTests['1'..'8']` with `tests: {}`.
     3. Set `legacyUnlockedV1Level = oldAccessibleLevel`, `journey.level = v1ToV2Level[oldAccessibleLevel]` (`{ 1: 1, 2: 4, 3: 6, 4: 8, 5: 11, 6: 13, 7: 14, 8: 17, 9: 19 }`, advancing past any contiguous all-completed v2 levels), and `curriculumVersion = 2`.
3. **Consistent Earned Access Across Lessons, Luğat (`entryRevealed`), Web/Telegram Review & Stories:**
   - **Lessons ([`lessonUnlocked`](../dist/journey.mjs#L57-L64)):** Unlock whenever `completed(unit, course)` is `true`, **OR** `(unit.v1Level && unit.v1Level < (course.legacyUnlockedV1Level ?? 0))`, **OR** `(unit.v1Level === course.legacyUnlockedV1Level && v1UnitsAtLevel.slice(0, unit.v1Order).every(prev => completed(prev, course)))`, before applying the normal v2 sequential check.
   - **Luğat Lesson-by-Lesson Reveal ([`entryRevealed`](../dist/journey.mjs#L119-L124)):** Keep the existing active-level lesson-by-lesson check (`entry.level < level`, or on `entry.level === level` only if in `cards`, `vocabProgress.introducedAt`, or `completed(teachingLesson, course)` — so new Level 1 learners still do **not** see `colors` before reaching `colors`!) AND add grandfathered returning-learner access above/at `level` when `completed(teachingLesson, course)`, `(entry.v1Level && entry.v1Level < (course.legacyUnlockedV1Level ?? 0))`, or `(course.legacyUnlockedV1Level && course.vocabProgress?.[entry.id]?.introducedAt)` (never bare `course.cards` above `level`, preserving [`test/progression.test.mjs:158-165`](../test/progression.test.mjs#L158-L165)).
   - **Web & Telegram Spaced Review (`reviewEntryPermitted` in [`dist/journey.mjs`](../dist/journey.mjs), [`dist/engine.mjs`](../dist/engine.mjs#L110-L114), [`src/telegram-bot.mjs`](../src/telegram-bot.mjs#L122-L132), [`src/telegram-review.mjs`](../src/telegram-review.mjs#L28-L38)):**
     - Normalize `learner.state_json` through `validateState(...)` on read in **both** [`startGradedReview`](../src/telegram-review.mjs#L226) and [`stateOf`](../src/telegram-bot.mjs#L122-L126).
     - Use one shared `reviewEntryPermitted(course, entry)` (`Boolean(course.cards?.[entry.id]) && (entry.level <= accessibleLevel(course) || entryRevealed(course, entry))`) across `reviewQueue`, `buildChatRound`, `questionFor`, **and** [`saveCompletedReview`](../src/telegram-review.mjs#L295-L297) — so an upward-moved word (`opinions` at `L16` for a migrated `L13` learner) offered at review start is guaranteed to be accepted when committing the finished round.
   - **Stories (Web & [`src/telegram-stories.mjs`](../src/telegram-stories.mjs#L123-L170)):** Keep any story unlocked when `story.level <= level`, `storyPassed(story, course.storyBest?.[story.id], course)`, or `(story.v1Level && story.v1Level <= (course.legacyUnlockedV1Level ?? 0))`.

---

## Stage 6 — Checkpoint Transfer Sampling, Morphological Word Banks & Final QA

1. **Unseen Transfer Sampling Pool for `Daraja testi` ([`dist/practice.mjs`](../dist/practice.mjs#L169-L191) + new `dist/checkpoint-transfer.mjs`):**
   - Author 3–4 checkpoint-only recombination sentences per level (`60–80` total) built strictly from that level's taught words and grammar in fresh combinations so `checkpointQuestions` includes **2 unseen transfer items** alongside 6 lesson items and 4 POS-matched vocabulary items. Keeping the `10/12` pass mark **samples transfer** without changing advancement policy.
2. **Morphological Minimal-Pair Word-Bank Distractors ([`dist/word-bank.mjs`](../dist/word-bank.mjs)):**
   - For `Level 8+`, prefer extra word-bank tiles from the same level that share stem/category or contrast in case/preposition/verb inflection rather than random unrelated nouns.
3. **Hidden Hints Completion & Documentation Sync:**
   - Complete `dist/grammar-hints.mjs` coverage across all 20 levels (still hidden in UI) and update [`README.md`](../README.md), [`docs/curriculum.md`](./curriculum.md), and [`docs/mixed-lessons.md`](./mixed-lessons.md).

---

## Editorial & Automated Release Gates

1. **Six-Language Native-Speaker Editorial Sign-Off (Hard Gate on Stages 1, 2, 4, 5, 6):**
   - Per [`docs/f03-translation-qa-2026-11-13.md`](./f03-translation-qa-2026-11-13.md) §5 and [`docs/phase-3-curriculum-expansion-plan.md`](./phase-3-curriculum-expansion-plan.md), independent 6-language native editorial sign-off is required across **Stages 1, 2, 4, 5, and 6** — covering Stage 1's `unit.distractors` and story question rewrites, Stage 2's expanded `word-orders.mjs` entries across multi-word translations, Stages 4–5's 36 new lessons, vocabulary, dialogues/distractors, and 11 stories + target-language reading prompts, and Stage 6's checkpoint transfer sentences.
2. **Cutover, Storage & Rollback Verification Suite (Stages 2 & 5):**
   - Automated tests covering: (a) already-open `v1` tab receiving `409` on `GET` and `PUT /api/progress` before any D1 write, while its local writes stay isolated in `aytim.progress.v2.*` without touching `aytim.progress.v3.*`; (b) `validateState` idempotency on `(curriculumVersion ?? 1) < 2` and fresh `newCourse()` isolation; (c) simulated rollback from Stage 5 (including after an offline `v3` save and after a synced `level: 13` D1 save) back to Stage 2 preserving `level: 13`, `curriculumVersion: 2`, and all progress without overwriting D1 or double-migrating on roll-forward; (d) Telegram graded review starting from raw `v1` D1 JSON on an upward-moved word (`opinions` at `L16` for a `L13` learner) and committing cleanly in `saveCompletedReview`; and (e) Luğat lesson-by-lesson reveal still hiding unreached `L1 colors` words for new learners while keeping grandfathered lessons/words/stories unlocked for returning learners.
3. **Full Automated Test & Bundle Gate:**
   - `npm test` (validating all **30 language directions × 100 lessons = 3,000 lesson configurations**, global 6-language lexical uniqueness, rescaled `<= minUsed + 4` check across all 422 single-word English headwords, 3-way punctuation & English-verified POS homogeneity, `searchText` option distinctness, option-length balance, Arabic reading-aid alignment, Uzbek 2026 orthography `Ö/Ğ/Ş/Ç`, 0 unstressed multisyllabic Russian tokens, and Worker/D1/Telegram integration tests).
   - `npm run deploy:check`, `git diff --check`, and `node --check` across `dist/*.mjs`, `src/*.mjs`, and `test/*.mjs`.
