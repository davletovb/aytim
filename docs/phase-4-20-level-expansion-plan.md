# Phase 4 Implementation Plan: Exercise Quality Fixes & Re-Indexed 20-Level Curriculum

> [!NOTE]
> **Review Document Only — No Implementation Code Modified Yet.**
> **Date:** 2026-12-05 · **Baseline:** `main` at commit `3f2f6de` · **Parent audit:** [Content Quality, Curriculum Gaps & Granular Numbered-Level Audit](./content-quality-audit-2026-12-05.md)

---

## Locked Product Decisions
1. **Execution Order:** Ship **exercise-engine quality fixes first** (Phase 1) so existing and future content immediately benefits from leak-free MCQs, varied/plausible gap-fills, and graduated target-language reading comprehension.
2. **Progression Shape:** Transition from `8 levels × 8 lessons` (`64` lessons) to a **granular re-indexed `20 levels × 5 lessons` (`100` lessons, `600` phrases, `42` stories)** numbered `Level 1` through `Level 20` — with **no** "Beginner / Intermediate / Advanced" labels in the UI.
   - `5 lessons + 1 checkpoint = 6 stops` per level fits cleanly in a 2-row path on desktop, keeps `skillRoundSize = 5` in [`dist/skill-lab.mjs`](../dist/skill-lab.mjs#L13) intact, satisfies `>= 4` word groups per level in [`dist/practice.mjs`](../dist/practice.mjs#L187), and makes each numbered level a brisk ~35–45 minute milestone.
3. **Foundational Lexical Gaps:** Resolved natively inside the 20-level map via dedicated, topic-matched lessons (core verbs, question words, `yes/no`, countries/languages, teens & `40–1,000` numbers/prices, informal `sen / ты / du` speech, staple produce/meals, city transport, health/pharmacy, tech/banking/housing).
4. **Hints & Grammar Notes Visibility:** Keep [`alphabetSection`](../dist/app.mjs#L2332-L2354), [`languageNotesSection`](../dist/app.mjs#L2357-L2366), and new non-Arabic grammar/register hints **hidden in the UI**, while authoring and test-validating them in dedicated data modules ([`dist/language-notes.mjs`](../dist/language-notes.mjs) + new `dist/grammar-hints.mjs`) so they can be surfaced later without touching catalog files. Existing Arabic addressee hints in [`dist/arabic-address.mjs`](../dist/arabic-address.mjs) remain active.

---

## Staged Execution Overview

```mermaid
flowchart LR
  P1["Phase 1: Engine Quality Fixes"] --> P2["Phase 2: 20-Level Infra & v1->v2 Migration"]
  P2 --> P3["Phase 3: Hidden Hints Architecture"]
  P3 --> P4["Phase 4: Re-index + Author L1-L10 (+18 Lessons)"]
  P4 --> P5["Phase 5: Author L11-L20 (+18 Lessons)"]
  P5 --> P6["Phase 6: Unseen Transfer Checkpoints & Final QA"]
```

---

## Phase 1 — Exercise-Engine Quality Fixes (Ships First on Current 8-Level Catalog)

> [!IMPORTANT]
> Phase 1 makes zero level-number changes; it eliminates test-wiseness leaks and upgrades exercise quality across all 30 directions immediately.

### 1.1 Fix Punctuation & POS Cue Leakage in [`makeQuestion`](../dist/engine.mjs#L70-L76)
- **`[MODIFY]` [`dist/engine.mjs`](../dist/engine.mjs), [`dist/practice.mjs`](../dist/practice.mjs), [`dist/lesson-flow.mjs`](../dist/lesson-flow.mjs):**
  - Add sentence-punctuation classification (`question`: ends with `?` or `؟`; `statement`: otherwise) and vocabulary part-of-speech shape classification (`verb`: `en` starts with `to `, `uz` `-moq`, `tr` `-mak/-mek`; `noun`: `de` carries `der/die/das` article; `modifier`: adjectives, adverbs, numerals, connectors).
  - Pass an optional same-level fallback pool (`step.phrases` for phrases, `step.wordGroups` words for vocabulary) into `makeQuestion`.
  - **Phrase MCQs:** Require all 3 distractors to match the target entry's question vs. statement punctuation class in `to`, drawing from `unit.phrases` first and topping up from same-level (or adjacent unlocked-level) phrases when a unit has `< 3` same-class distractors (fixing the 21 single-`?` lessons).
  - **Vocabulary MCQs:** Require all 3 distractors to match the target word's POS shape, drawing from `group.words` first and topping up from same-level words of the same POS shape (fixing the 30 mixed-POS word groups so lone verbs never compete against `der/die/das` nouns).

### 1.2 Upgrade [`gapQuestion`](../dist/practice.mjs#L40-L88) Beyond Deterministic Longest-Word Blanking
- **`[MODIFY]` [`dist/practice.mjs`](../dist/practice.mjs):**
  - Support optional curated `entry.gaps?.[target]` pivot tokens and replace the deterministic `.reduce(longest)` selector with `random()` selection over eligible non-initial content/grammar tokens (`length >= 3`, or `>= 2` for Arabic) that share capitalization parity with available distractors.
  - Expand distractor candidate pooling to same-level phrases when the 5 sibling phrases lack 3 capitalization- and length-compatible (`0.5x–1.8x`) distractors.

### 1.3 Graduated Target-Language Reading Comprehension & Story Depth
- **`[MODIFY]` [`dist/practice.mjs`](../dist/practice.mjs#L210-L215), [`dist/app.mjs`](../dist/app.mjs), [`src/telegram-stories.mjs`](../src/telegram-stories.mjs):**
  - Update `readingQuestions(story, base, random = Math.random, target = base)` so question/option language scales with story level (`<= 35%` of `path.length`: `base` language; `35%–60%`: Q1 in `base`, remaining questions in `target`; `> 60%`: 100% `target` language with reading aids respected). Mirror the same threshold in `telegram-stories.mjs`.
- **`[MODIFY]` [`dist/stories.mjs`](../dist/stories.mjs), [`dist/more-stories.mjs`](../dist/more-stories.mjs), [`dist/extended-stories.mjs`](../dist/extended-stories.mjs), [`src/telegram-stories.mjs`](../src/telegram-stories.mjs):**
  - Audit upper-level story `target` choices so correct answers use **paraphrases** rather than verbatim sentence copies, add multi-clue `inference` / `evidence` questions on upper stories (`team`, `shelf-pilot`, `meeting-notes`, `leaking-tap`), and sync `storyQuestions` supporting-line indices in `telegram-stories.mjs`.

### 1.4 Speech Number Normalization Parity
- **`[MODIFY]` [`dist/skill-lab.mjs`](../dist/skill-lab.mjs#L44-L76):**
  - Bring `numberWords` in `uz`, `ar`, and `tr` to parity with `en`, `ru`, and `de` across `0–20`, tens `30–90`, `100`, and `1,000` (including multi-word compound number normalization before token comparison).

### 1.5 Phase 1 Tests
- Add regression tests in [`test/catalog.test.mjs`](../test/catalog.test.mjs), [`test/lesson-flow.test.mjs`](../test/lesson-flow.test.mjs), and [`test/telegram-stories.test.mjs`](../test/telegram-stories.test.mjs) asserting:
  - No MCQ in any of the 30 directions ever singles out the correct answer by `?`/`؟` punctuation or verb/article POS shape.
  - `gapQuestion` varies gapped words across seeds while preserving capitalization neutrality.
  - Upper-level reading quizzes render in `target` while early-level quizzes render in `base`.

---

## Phase 2 — 20-Level Infrastructure, Adaptive Placement & `v1 → v2` Progress Migration

### 2.1 Remove Hardcoded `8`-Level Limits & Keep Worker Cold Starts Fast
- **`[NEW]` `dist/curriculum-version.mjs`:**
  - Zero-catalog-import metadata module exporting `curriculumVersion = 2`, `maxCurriculumLevel = 20`, `v1ToV2Level`, and `v1ToV2Checkpoint` so `/api/progress` in [`src/worker.mjs`](../src/worker.mjs) validates and migrates saves in `< 0.1 ms` without importing the full 6-language catalog; verified against `path.length` in [`test/progression.test.mjs`](../test/progression.test.mjs).
- **`[MODIFY]` [`dist/progress-data.mjs`](../dist/progress-data.mjs#L65-L116):**
  - Replace `/^[1-8]$/` and dictionary cap `8` on `skills[skill].tests` with `1 .. maxCurriculumLevel`.
  - Update `journey.level` range from `number(journey.level, 1, 8)` → `number(journey.level, 1, maxCurriculumLevel)`.
  - Raise `vocabProgress` dictionary cap from `1000` → `5000`.
  - Run idempotent `migrateCourseV1ToV2(course)` whenever `course.curriculumVersion !== 2` (before returning from `validateState`), preserving 100% of `best[unit.id]`, `cards`, `vocabProgress`, `storyBest`, `readingDepthBest`, and `activityDays` while remapping `journey.level`, `practiceBest['checkpoint-N']`, and `skills[s].tests[level]`:
    - `v1ToV2Level`: `{ 1: 1, 2: 4, 3: 6, 4: 8, 5: 11, 6: 13, 7: 16, 8: 18 }` (and if old `checkpoint-8 >= 10`, set `journey.level = 19` so Level 8 graduates unlock all prior levels `1–18` and start directly at the new advanced frontier `Levels 19–20`).
    - `v1ToV2Checkpoint`: `{ 1: 2, 2: 5, 3: 7, 4: 9, 5: 12, 6: 15, 7: 17, 8: 18 }`.
- **`[MODIFY]` [`dist/progress-merge.mjs`](../dist/progress-merge.mjs#L58):**
  - Settle `curriculumVersion` via `Math.max(local, remote)`. Because `mergeProgress` runs `validateState` on `base`, `local`, and `remote` before merging, stale tabs and updated tabs merge cleanly in `v2` space without level-number collisions.
- **`[MODIFY]` [`dist/catalog.mjs`](../dist/catalog.mjs#L12), [`dist/extended-stories.mjs`](../dist/extended-stories.mjs#L426-L431), [`src/telegram-copy.mjs`](../src/telegram-copy.mjs#L33), [`src/telegram-bot.mjs`](../src/telegram-bot.mjs#L82):**
  - Use modulo indexing for lesson tones `tones[(level - 1) % tones.length]`.
  - Replace hardcoded `story.level === 6 / 7` ternaries with per-question `kind` tags.
  - Update Telegram status copy from `{level}/8` → `{level}/{total}` (`total: path.length`).

### 2.2 Two-Stage Adaptive Placement (`<= 14` Questions Across 20 Levels)
- **`[MODIFY]` [`dist/journey.mjs`](../dist/journey.mjs#L149-L187), [`dist/practice.mjs`](../dist/practice.mjs#L155-L159), [`dist/app.mjs`](../dist/app.mjs), [`dist/copy.mjs`](../dist/copy.mjs#L37):**
  - Replace the `2 × maxLevel` (`40`-question) linear scan with an **adaptive stepping placement**:
    1. **Coarse probes** at anchor levels (`1, 4, 8, 12, 16, 20` — 2 questions per anchor, stopping immediately once a learner misses beyond the 1-slip forgiveness rule so true beginners still finish in **2–3 questions**).
    2. **Fine refinement** probing the intermediate levels inside the bracket between the last passed anchor and first missed anchor (`<= 12–14` total questions even for advanced learners).
  - Update `checkLead` in [`dist/copy.mjs`](../dist/copy.mjs#L37) in all 6 languages to remove the hardcoded `"16 questions"` wording.

---

## Phase 3 — Hidden Grammar & Register Hints Module (UI Remains Unchanged)

> [!TIP]
> Per decision #4, `entry.usage` on non-Arabic languages is **not** populated (because [`promptRows`](../dist/app.mjs#L1325) renders `entry.usage[target]` automatically). All new hints live in dedicated modules and stay hidden in the UI until a future UI surface is chosen.

- **`[NEW]` `dist/grammar-hints.mjs` & `[MODIFY]` [`dist/language-notes.mjs`](../dist/language-notes.mjs):**
  - Author `levelGrammarNotes[target][level]` (`20` levels × `6` target languages, each localized in all `6` base languages) tracking the structural concept introduced at each level.
  - Author `phraseGrammarHints[entryId][target]` (localized in all `6` base languages) capturing register contrasts (`sen/siz`, `ты/вы`, `du/Sie`), case/suffix explanations, German V2/verb-final shifts, Russian aspect/case notes, Turkish vowel-harmony/accusative notes, Uzbek `-ni/-ga/-da` notes, and Arabic root/plural/dual notes.
  - Keep `alphabetSection()` and `languageNotesSection()` uncalled in [`renderVocabulary`](../dist/app.mjs#L2368-L2399), update [`docs/curriculum.md`](./curriculum.md#L62-L66) to reflect hidden status, and add full 6-language schema/reference validation in [`test/translation-quality.test.mjs`](../test/translation-quality.test.mjs).

---

## Phase 4 & Phase 5 — Complete 20-Level (`100`-Lesson, `42`-Story) Curriculum Map

Every existing lesson, phrase, word, dialogue, and story **keeps its exact stable ID**. Each of the 20 levels holds **5 lessons (`30` phrases)**, **`5–7` topic-matched word groups (`>= 5` words each)**, **`>= 2` stories**, and **1 level checkpoint (`12` questions)**.

### Complete Level-by-Level Map (`64` Existing + `36` New = `100` Lessons)

| Level | "You're practicing…" Theme | 5 Lessons (`*` = New Lesson) | Stories (`*` = New Story) |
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

### Execution Split Across Phase 4 & Phase 5
- **Phase 4 (`Levels 1–10` Re-index + `+18` Foundational/Everyday Lessons + `+7` Stories):**
  - Re-assign all 64 existing lessons, 75 word groups (moving `months` → `days-and-dates`, `seasons-and-time` → `seasons-and-weather`, early transport words like `bus/train` to `L8` so no single-word vocabulary entry violates the early-teaching rule in [`test/catalog.test.mjs`](../test/catalog.test.mjs#L198-L206)), and 31 stories to their canonical `1..20` levels.
  - Clean up existing lexical glosses (`word-relatives-11` Turkish `hanım` → `eş`; cleaner natural headwords for `word-apartment-5`, `word-public-services-6`, and `word-pronouns-5`).
  - Author the 18 new `L1–L10` lessons (`108` phrases), their topic-matched `wordGroups` (`>= 5` words each, globally unique across all 6 languages), curated dialogues (`dialogues.mjs`), speaker variants (`speaker-forms.mjs`), Arabic addressee notes (`arabic-address.mjs`), alternative orders (`word-orders.mjs`), Russian stress (`russian-stress.mjs`), and 7 new `L1–L10` stories (+ `telegram-stories.mjs` indices).
- **Phase 5 (`Levels 11–20` Authoring — `+18` Upper/Advanced Lessons + `+4` Extended Stories):**
  - Author the 18 new `L11–L20` lessons (`108` phrases), their topic-matched `wordGroups`, curated dialogues (`100/100` lessons covered), speaker variants, Arabic addressee notes, alternative orders, Russian stress entries, and 4 new stories (`receipt-and-exchange`, `wifi-at-the-cafe`, and two 280–360w `L20` multi-source readings with higher-order `target`-language synthesis/evaluation questions).

---

## Phase 6 — Unseen Checkpoint Transfer, Morphological Word Banks & Final QA

1. **Unseen Transfer Pool for `Daraja testi` ([`dist/practice.mjs`](../dist/practice.mjs#L169-L191) + new `dist/checkpoint-transfer.mjs`):**
   - Author 3–4 checkpoint-only recombination sentences per level (`60–80` total) built strictly from that level's taught words and grammar in fresh combinations so `checkpointQuestions` includes **2 unseen transfer items** alongside 6 lesson items and 4 POS-matched vocabulary items.
2. **Morphological Minimal-Pair Word-Bank Distractors ([`dist/word-bank.mjs`](../dist/word-bank.mjs)):**
   - For `Level 8+`, prefer extra word-bank tiles from the same level that share stem/category or contrast in case/preposition/verb inflection rather than random unrelated nouns.
3. **Hidden Hints Completion & Documentation Sync:**
   - Complete `dist/grammar-hints.mjs` coverage across all 20 levels (still hidden in UI) and update [`README.md`](../README.md), [`docs/curriculum.md`](./curriculum.md), and [`docs/mixed-lessons.md`](./mixed-lessons.md).

---

## Verification Gates (Run After Every Phase)

1. **Full Automated Test & Bundle Gate:**
   - `npm test` (validating all **30 language directions × 20 levels = 3,000 lesson flows**, global 6-language lexical uniqueness, MCQ punctuation/POS homogeneity, option-length balance, Arabic reading-aid token alignment, Uzbek 2026 orthography `Ö/Ğ/Ş/Ç`, 0 unstressed multisyllabic Russian tokens, `v1 → v2` save/merge migration, and Worker/D1/Telegram integration tests).
   - `npm run deploy:check` (verifying Cloudflare Worker + hashed offline asset build).
2. **Syntax & Diff Hygiene:**
   - `git diff --check` and `node --check` across `dist/*.mjs`, `src/*.mjs`, and `test/*.mjs`.
