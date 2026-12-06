# 20-Level Curriculum & Exercise-Quality Implementation Plan

> [!NOTE]
> **Review Document Only — No Implementation Code Modified Yet (Revision 2).**
> **Date:** 2026-12-05 · **Baseline:** `main` at commit `3f2f6de` · **Parent audit:** [Content Quality, Curriculum Gaps & Granular Numbered-Level Audit](./content-quality-audit-2026-12-05.md)
> **Revision 2 updates:** Resolves all PR #90 review findings — atomic `v2` migration cutover with the full 20-level catalog, non-wiping stale-client sync guard (`409` without touching `progressEpoch`), full earned-access preservation (`lessonUnlocked`, Luğat, spaced review, stories, and historical `legacy-checkpoint-N` separation), verified 75-group vocabulary prerequisite map, objective review POS matching & short-phrase gap fallback, exact `14`/`15`-question placement math, explicit Web/Telegram reading-quiz & reading-aid rules with completion-credit preservation, 5-lesson `checkpointQuestions`/`createSkillRound` guards, and the 6-language native editorial sign-off gate.

---

## Locked Product Decisions
1. **Execution Order:** Ship **exercise-engine quality fixes first** (Stage 1) against the unchanged 8-level catalog so existing and future content immediately gets leak-free MCQs and review rounds, curated/plausible gap-fills, and speech number normalization.
2. **Progression Shape:** Transition from `8 levels × 8 lessons` (`64` lessons) to a **granular re-indexed `20 levels × 5 lessons` (`100` lessons, `600` phrases, `42` stories)** numbered `Level 1` through `Level 20` — with **no** "Beginner / Intermediate / Advanced" labels in the UI.
   - `5 lessons + 1 checkpoint = 6 stops` per level fits cleanly in a 2-row path on desktop, keeps `skillRoundSize = 5` in [`dist/skill-lab.mjs`](../dist/skill-lab.mjs#L13) intact, satisfies `>= 4` word groups per level in [`dist/practice.mjs`](../dist/practice.mjs#L187), and makes each numbered level a brisk ~35–45 minute milestone.
3. **Atomic Cutover & Earned-Access Invariant:** Dynamic level infrastructure lands ahead of catalog authoring (Stage 2) with `curriculumVersion = 1` unchanged. **`v1 → v2` save migration activates only in the atomic cutover release that ships the complete 20-level catalog** (Stage 5), preserving 100% of learners' previously completed or unlocked lessons, vocabulary, review cards, and stories.
4. **Foundational Lexical Gaps:** Resolved natively inside the 20-level map via dedicated, topic-matched lessons (core verbs, question words, `yes/no`, countries/languages, teens & `40–1,000` numbers/prices, informal `sen / ты / du` speech, staple produce/meals, city transport, health/pharmacy, tech/banking/housing).
5. **Hints & Grammar Notes Visibility:** Keep [`alphabetSection`](../dist/app.mjs#L2332-L2354), [`languageNotesSection`](../dist/app.mjs#L2357-L2366), and new non-Arabic grammar/register hints **hidden in the UI**, while authoring and test-validating them in dedicated data modules ([`dist/language-notes.mjs`](../dist/language-notes.mjs) + new `dist/grammar-hints.mjs`) so they can be surfaced later without touching catalog files. Existing Arabic addressee hints in [`dist/arabic-address.mjs`](../dist/arabic-address.mjs) remain active.

---

## Staged Execution Overview

```mermaid
flowchart LR
  S1["Stage 1: Engine & Review Quality Fixes (8L)"] --> S2["Stage 2: Dynamic Level Infra & 5-Lesson Guards (8L)"]
  S2 --> S3["Stage 3: Hidden Hints Module (8L)"]
  S3 --> S4["Stage 4: Author L1-L10 on 20L Branch (+18 Lessons)"]
  S4 --> S5["Stage 5: Author L11-L20 + Atomic v2 Cutover (+18 Lessons)"]
  S5 --> S6["Stage 6: Checkpoint Transfer Sampling & Morph Word Banks"]
```

*(Stages 1, 2, and 3 ship independently to `main` on the 8-level catalog. Stage 4 builds `Levels 1–10` on the 20-level integration branch, and Stage 5 completes `Levels 11–20` and flips `path.length = 20` + `curriculumVersion = 2` atomically on merge.)*

---

## Stage 1 — Exercise-Engine & Review Quality Fixes (Ships First on Current 8-Level Catalog)

> [!IMPORTANT]
> Stage 1 makes zero level-number changes and does **not** alter story quiz languages yet (preventing premature cut-off shifts on 8-level travel stories and avoiding unscoped missing reading aids on story choices).

### 1.1 Fix Punctuation & POS Cue Leakage in [`makeQuestion`](../dist/engine.mjs#L70-L76) and Objective Review [`fillers`](../dist/vocabulary-review.mjs#L38-L43)
- **`[MODIFY]` [`dist/engine.mjs`](../dist/engine.mjs), [`dist/practice.mjs`](../dist/practice.mjs), [`dist/lesson-flow.mjs`](../dist/lesson-flow.mjs), [`dist/vocabulary-review.mjs`](../dist/vocabulary-review.mjs):**
  - Define shared helpers:
    - `sentencePunctuationClass(text)`: `'question'` if trimmed text ends with `?` or `؟`, `'statement'` otherwise — evaluated **in the displayed option language (`to`)** (which also handles cross-language punctuation differences such as Turkish `colors-4` having `?` where the other 5 languages use `.`).
    - `vocabShape(entry)`: `'verb'` (`en` starts with `'to '`, `uz` ends with `'moq'`, `tr` ends with `'mak'|'mek'`), `'noun'` (`de` carries `'der '|'die '|'das '`), `'modifier'` otherwise.
  - **Phrase MCQs (`makeQuestion`):** Prefer distractors matching `sentencePunctuationClass(entry.text[to])` across an ordered pool:
    1. `unit.phrases` (same punctuation class in `to`),
    2. same-level `step.phrases` (same punctuation class in `to`),
    3. earlier unlocked levels `level < entry.level` ordered nearest-level first (`entry.level - 1` down to `1`, same punctuation class in `to`),
    4. defensive fallback to `unit.phrases` (for tiny synthetic test fixtures),
    filtering out any candidate whose normalized `searchText(candidate.text[to])` equals `searchText(entry.text[to])` or another chosen option.
  - **Vocabulary MCQs (`makeQuestion`):** Prefer distractors matching `vocabShape(entry)` across the same 4-tier cascade (`group.words` → same-level `step.wordGroups` → **earlier unlocked levels `level < entry.level` nearest-first** → defensive `group.words` fallback), with `searchText` deduplication in `to`.
    - *Verified on current 8-level catalog:* Cumulative pools at `L1..L8` hold `8, 14, 16, 24, 25, 33, 40, 41` verbs (`34+` nouns and `46+` modifiers from `L1` onward), so singleton verbs at `L3` (`2` verbs), `L5` (`word-booking-conditions-8`), and `L8` (`word-messaging-1`) always receive 3 genuine verb distractors from `<= entry.level` with zero future-level leaks.
  - **Objective Vocabulary Review (`fillers` in [`dist/vocabulary-review.mjs`](../dist/vocabulary-review.mjs#L38-L43), shared by Web and [`src/telegram-review.mjs`](../src/telegram-review.mjs)):**
    - Order candidate fillers in 3 tiers: `(1) sameKind && sameShape` (`vocabShape` for `word-` entries; `sentencePunctuationClass` in `to` for phrases) → `(2) sameKind` (graceful fallback when a beginner's introduced `pool` has `< 3` introduced items of that POS) → `(3) !sameKind`. Eliminates mixed-POS review giveaways (such as *to reply* vs. *workload / balance / risk*) whenever same-POS words exist in `pool`.

### 1.2 Upgrade [`gapQuestion`](../dist/practice.mjs#L40-L88) with Curated Pivots & Safe Short-Phrase Fallback
- **`[MODIFY]` [`dist/practice.mjs`](../dist/practice.mjs):**
  - Select the gapped token via an explicit 4-tier cascade:
    1. **Curated `entry.gaps?.[target]`** (primary path for grammar/collocation pivots and sentences where blanking a short function word would make a sibling distractor syntactically plausible; sampled via `random()` when multiple curated pivots are listed).
    2. **Content-length non-initial tokens** (`tokens.slice(1)` with `token[0].length >= (target === 'ar' ? 2 : 3)`) that share capitalization parity (`capitalized(other) === capitalized(word)`) with at least one distractor in the pool, sampled via `random()` weighted toward `length >= 4` content words rather than short particles.
    3. **Short-phrase non-initial fallback:** Any `tokens.slice(1)` sharing capitalization parity, then any `tokens.slice(1)` — guaranteeing valid gaps for all 5 ultra-short translations (`introductions-2` `tr` *"Adınız ne?"*, `introductions-3` `ru` *"Откуда вы?"*, `directions-4` `tr` *"Uzak mı?"*, `polite-requests-2` `en` *"Excuse me."*, and `telling-time-1` `tr` *"Saat şu an üç."*).
    4. **Single-token fallback:** `tokens[0]` when `tokens.length === 1`.
  - Expand distractor pooling from `unit.phrases` to `unit.phrases` + same-level `step.phrases` when `unit.phrases` lacks 3 capitalization-matched, `searchText`-distinct distractors within a `0.5x–1.8x` length band.

### 1.3 In-Place Higher-Order Story Question Rewrites (Completion Credit Preserved)
- **`[MODIFY]` [`dist/stories.mjs`](../dist/stories.mjs), [`dist/more-stories.mjs`](../dist/more-stories.mjs), [`src/telegram-stories.mjs`](../src/telegram-stories.mjs):**
  - Rewrite one single-sentence `detail` question **in place** into a genuine multi-clue `inference` / `evidence` question on targeted upper-level 3-question stories (`team`, `shelf-pilot`, `meeting-notes`, `leaking-tap`) — keeping `story.questions.length === 3` so existing saved `2/3` passes remain valid without denominator shifts.
  - Sync `storyQuestions` supporting-sentence indices in [`src/telegram-stories.mjs`](../src/telegram-stories.mjs#L10-L42) for any touched shared question, verify option-length balance in all 6 languages, and require 6-language native editorial sign-off.
  - Also harden [`storyPassed`](../dist/stories.mjs#L571-L573) (`storyPassed(story, score = 0, course = null)`) to accept `Boolean(course?.journey?.evidence?.['reading:' + story.id])` so historical completion credit is never lost even if a story's question count changes in a future release.

### 1.4 Speech Number Normalization Parity
- **`[MODIFY]` [`dist/skill-lab.mjs`](../dist/skill-lab.mjs#L44-L76):**
  - Bring `numberWords` in `uz`, `ar`, and `tr` to parity with `en`, `ru`, and `de` across `0–20`, tens `30–90`, `100`, and `1,000` (normalizing multi-word compound numerals such as Uzbek `ön ikki` / `ön beş`, Turkish `on iki` / `on beş`, and Arabic `اثنا عشر / اثنتا عشرة / خمسة عشر` before token comparison).

### 1.5 Stage 1 Automated Tests
- Add regression tests in [`test/catalog.test.mjs`](../test/catalog.test.mjs), [`test/vocabulary-review.test.mjs`](../test/vocabulary-review.test.mjs), [`test/lesson-flow.test.mjs`](../test/lesson-flow.test.mjs), and [`test/telegram-stories.test.mjs`](../test/telegram-stories.test.mjs) asserting:
  - Across all 30 directions and levels, no phrase or vocabulary MCQ singles out the correct answer by `to`-language `?`/`؟` punctuation or `vocabShape`, and every option's normalized `searchText(opt.text[to])` is strictly distinct.
  - Objective vocabulary review rounds (`createReviewRound`) match `vocabShape` whenever `pool` contains `>= 3` same-POS fillers and degrade gracefully on tiny pools.
  - `gapQuestion` succeeds on all 384 × 6 translations (including all 5 short phrases), varies gapped tokens across seeds on multi-content-word sentences, and preserves capitalization neutrality.

---

## Stage 2 — Dynamic Multi-Level Infrastructure & 5-Lesson Readiness (Ships on 8-Level Catalog, `v1` Active)

> [!IMPORTANT]
> Stage 2 removes hardcoded `8`-level assumptions and fixes 5-lesson exercise edge cases **without** activating `v2` migration yet (`path.length` stays `8` and `curriculumVersion` stays `1` until Stage 5).

### 2.1 Dynamic Level Bounds, Tones, Metadata & 5-Lesson Exercise Guards
- **`[MODIFY]` [`dist/catalog.mjs`](../dist/catalog.mjs#L12):**
  - Replace `['mint', 'sky', 'peach', 'lilac', 'sand', 'rose', 'sky', 'lilac'][level - 1]` with modulo indexing `tones[(level - 1) % tones.length]` (`tones = ['mint', 'sky', 'peach', 'lilac', 'sand', 'rose']`).
- **`[MODIFY]` [`dist/extended-stories.mjs`](../dist/extended-stories.mjs#L426-L431):**
  - Move `kind` labels onto each `q(...)` definition directly and delete the `story.level === 6 / 7 / else` ternary.
- **`[MODIFY]` [`src/telegram-copy.mjs`](../src/telegram-copy.mjs#L33) & [`src/telegram-bot.mjs`](../src/telegram-bot.mjs#L82):**
  - Change `{level}/8` to `{level}/{total}` with `total: path.length` (`8` today, `20` automatically at Stage 5).
- **`[MODIFY]` [`dist/practice.mjs`](../dist/practice.mjs#L169-L191) (`checkpointQuestions` 5-lesson top-up fix):**
  - Today `tasks` has length `8`, and when `step.units.length < 8` (e.g., `5` lessons per level), the top-up loop (`lines 181–183`) fills indices `5..7` (`'gap'`, `'write'`, `'translation'`) from raw `step.phrases` — risking a 1-word phrase or an unreviewed sentence on index `6` (`'write'`).
  - Update top-up selection so `'write'` slots draw strictly from unused `writingPhrases(step.phrases, target)` (falling back to `'translation'` if none remain) and `'gap'` slots draw strictly from unused `gapCandidates(step.phrases, target)`.
- **`[MODIFY]` [`dist/skill-lab.mjs`](../dist/skill-lab.mjs#L23-L37) & [`dist/word-orders.mjs`](../dist/word-orders.mjs) (`createSkillRound` 5-lesson writing variety + speaking threshold):**
  - In `createSkillRound`, with `5` lessons per level `shuffled(step.units).slice(0, 5)` visits every lesson each round; always picking `candidates[0]` for `writing` would repeat the identical 5 sentences forever. Change `writing` to pick a random phrase from `writingPhrases(unit.phrases, target)` (and audit `word-orders.mjs` so all multi-word phrases with valid alternative orders are covered, not just the longest phrase per lesson).
  - Parameterize the open-ended speaking threshold (`openEndedMinLevel = path.length >= 20 ? 8 : 4`, keeping `directions` as the onset point in both layouts).

---

## Stage 3 — Hidden Grammar & Register Hints Module (UI Remains Unchanged)

> [!TIP]
> Per decision #5, `entry.usage` on non-Arabic languages is **not** populated (because [`promptRows`](../dist/app.mjs#L1325) renders `entry.usage[target]` automatically). All new hints live in dedicated modules and stay hidden in the UI until a future UI surface is chosen.

- **`[NEW]` `dist/grammar-hints.mjs` & `[MODIFY]` [`dist/language-notes.mjs`](../dist/language-notes.mjs):**
  - Export `levelGrammarNotes[target][level]` and `phraseGrammarHints[entryId][target]`, each localized across all `6` interface languages (`uz, en, ru, ar, tr, de`), covering register contrasts (`sen/siz`, `ты/вы`, `du/Sie`), case/suffix shifts, German V2/verb-final clauses, Russian aspect/case agreement, Turkish vowel harmony & accusative `-i`, Uzbek `-ni/-ga/-da`, and Arabic root/plural/dual forms.
  - Keep `alphabetSection()` and `languageNotesSection()` uncalled in [`renderVocabulary`](../dist/app.mjs#L2368-L2399), update [`docs/curriculum.md`](./curriculum.md#L62-L66) so documentation accurately reflects their hidden status, and add full 6-language schema/reference validation in [`test/translation-quality.test.mjs`](../test/translation-quality.test.mjs).

---

## Stage 4 & Stage 5 — Complete 20-Level (`100`-Lesson, `42`-Story) Curriculum & Atomic `v2` Cutover

### 4.1 Complete Level-by-Level Map (`64` Existing + `36` New = `100` Lessons)

Every existing lesson, phrase, word, dialogue, and story **keeps its exact stable ID** and carries its historical `v1Level` (`1..8`) tag for earned-access preservation. Each of the 20 levels has a localized 6-language description in `stepDescriptions` ([`dist/journey.mjs`](../dist/journey.mjs#L8-L17)), **5 lessons (`30` phrases)**, **`5–8` topic-matched word groups (`>= 5` words each)**, **`>= 2` stories**, and **1 level checkpoint (`12` questions)**.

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

### 4.2 Verified 75-Group Vocabulary Prerequisite Mapping
All 75 existing word groups keep their exact group IDs and word order (`word-<group>-<index>`):
- **70 existing groups** move directly with the existing lesson that currently teaches them in [`lessonTopics`](../dist/lesson-words.mjs#L245-L275).
- **5 existing groups** attach to earlier matching lessons in the 20-level map so vocabulary is taught where learners first encounter those concepts (and new topic-matched groups replace them on `L9 plans`, `L12 travel`, and `L16 compare`):
  1. `months` (`12w`) → **`L3 days-and-dates`** (relieving `routine`'s 20-word load).
  2. `seasons-and-time` (`6w`) + `weather` (`8w`) → **`L3 seasons-and-weather`** (`L5 outdoors` keeps `outdoors` `6w`).
  3. `plans-and-frequency` (`8w`: *soon, free time, together, always, sometimes, often, never, already*) → **`L5 routine`** (paired with `days`; fixes *together/often* used in `L4 family` and *sometimes* in `L5 free-time`, reducing level diff from `+5` to `+1`).
  4. `travel` (`8w`: *train, bus, plane, ticket, suitcase, passport, hotel, map*) → **`L8 city-transport`** (fixes *train/bus* used in `L8 directions` from `+4` to `0`; `L12 travel` receives a new `travel-disruptions` group).
  5. `comparison` (`8w`: *cheap, expensive, fast, slow, convenient, reliable, near, far*) → **`L8 city-transport`** (fixes *far* in `L8 directions`, *convenient* in `L9 changing-plans`, and *expensive* in `L12 travel-options` from `+8/+7/+4` to `<= 0`; `L16 compare` receives a new `trade-offs` group).
- **Rescaled Prerequisite Test ([`test/catalog.test.mjs`](../test/catalog.test.mjs#L198-L206)):**
  - On `8 levels × 8 lessons` (`64` lessons), `word.level <= Math.min(...used) + 2` allowed **16 lessons** (`25%` of the course).
  - On `20 levels × 5 lessons` (`100` lessons), rescale the test to **`word.level <= Math.min(...used) + 4`** (**20 lessons** / `20%` of the course). Verified across all 541 existing words: `0` words exceed `+4` (only 5 words reach `+3..+4`: `school`, `earlier`, `elevator` at `+4`; `goal`, `plan` at `+3`, matching their original 8–16 lesson spacing).
- **Lexical Gloss Cleanups:** Update `word-relatives-11` (`wife`) Turkish `hanım` → `eş`, and replace dictionary-style glosses (`floor of a building`, `line (of people)`, `sie (sie sind)`) with natural headwords while preserving global 6-language uniqueness.

### 4.3 Target-Language Reading Progression, Telegram Rules & Reading Aids (Stage 5 Cutover)
- **Fixed v2 Level Bands (Web vs. Telegram):**
  - **`Levels 1–7`:** Web and Telegram ask story questions and choices in `base` (native language).
  - **`Levels 8–12` (Bridge Band):** Web asks Q1 in `base` and Q2+ in paraphrased `target`; **Telegram's single selected question (`storyQuestions[id]`) remains in `base` through `Level 12`**.
  - **`Levels 13–20` (Upper/Advanced Band):** **100% paraphrased `target`-language prompts and choices** on both Web and Telegram.
- **Scoped Reading-Aid Coverage for Target-Language Story Questions:**
  - Upgrade `question(prompt, ...)` in [`dist/catalog.mjs`](../dist/catalog.mjs#L20-L24) and [`dist/stories.mjs`](../dist/stories.mjs#L5-L9) to accept `phrase(...)` objects (carrying manually aligned Arabic `romanization`) on all `target`-displayed questions (`Levels 8–12` Q2+ and `Levels 13–20` all questions), add every multisyllabic Russian token in those prompts/choices to [`dist/russian-stress.mjs`](../dist/russian-stress.mjs), and render `reading` prompts/options through `phraseMarkup` in [`dist/app.mjs`](../dist/app.mjs) so reading aids toggle cleanly with `state.transliterate`.

### 4.4 Two-Stage Bracketed Placement (`14` Questions Max Without Slip, `15` With 1-Slip Tie-Breaker)
- **`[MODIFY]` [`dist/journey.mjs`](../dist/journey.mjs#L149-L187), [`dist/practice.mjs`](../dist/practice.mjs#L155-L159), [`dist/app.mjs`](../dist/app.mjs), [`dist/copy.mjs`](../dist/copy.mjs#L37):**
  - **Stage 1 (Coarse Anchors — `Levels 1, 5, 9, 13, 17`):** `2` questions per probed anchor (from 2 distinct lessons). Stops at the first failed anchor (`high = anchor`), setting `low` to the highest passed anchor (`0` if `L1` fails).
  - **Stage 2 (Binary Search on `[low + 1, Math.min(19, high - 1)]`):** At most `3` intermediate levels exist in any bracket (`L2..L4`, `L6..L8`, `L10..L12`, `L14..L16`, or `L18..L19` above `L17` — `Level 20` never needs probing because passing `Level 19` already places at `Math.min(20, 19 + 1) = 20`). Binary search probes at most **2 levels × 2 questions = 4 questions**.
  - **One-Slip Tie-Breaker Rule:** On the first probed level where a learner scores `1/2`, ask **1 immediate confirmation question** from a 3rd lesson of that same level (`2/3` passes the level and sets `slipForgiven = true`; `1/3` fails the level and sets `slipForgiven = true`). Once `slipForgiven` is true, a wrong first answer on any subsequent probe fails that probe immediately in `1` question.
  - **Verified Exact Bounds Across All 20 Placements (`1..20`):**
    - Complete beginner (`placed = 1`): `2` questions (`3` if `1/2` on `L1`) — matching today's early-stop behavior while scaling upper levels down from `40` questions to **`<= 14` questions without a slip** (`5×2 + 2×2 = 14` on hardest brackets `placed = 14..17, 19, 20`) and **`15` questions absolute maximum** when the 1-slip tie-breaker fires.
  - Update `checkLead` in [`dist/copy.mjs`](../dist/copy.mjs#L37) across all 6 languages to remove the hardcoded *"16 questions"* claim.

### 4.5 Atomic `v1 → v2` Progress Migration, Stale-Client Guard & Earned-Access Preservation (Stage 5 Cutover)

> [!WARNING]
> **Cutover Safety Rules:**
> 1. **Never modify `progressEpoch`** ([`dist/learning-reset.mjs`](../dist/learning-reset.mjs#L1)), because [`ensureProgressReset`](../src/progress-reset.mjs#L7-L23) and `resetLearningCaches` wipe all courses in D1 and `localStorage`.
> 2. **Activate `v1 → v2` migration in the exact commit that switches `path.length` to `20`**, never earlier.

1. **Stale-Client Sync Guard Without Data Wipe ([`src/worker.mjs`](../src/worker.mjs), [`dist/cloud-sync.mjs`](../dist/cloud-sync.mjs), [`dist/app.mjs`](../dist/app.mjs)):**
   - Updated clients attach `X-Aytim-Curriculum-Version: 2` on `GET` and `POST /api/progress`.
   - Once `v2` is active on the Worker, any `GET` or `POST /api/progress` without `X-Aytim-Curriculum-Version: 2` (such as a backgrounded pre-cutover Telegram Mini App or stale offline SW tab) receives **`409 Conflict` (`{ error: 'Client update required', reloadRequired: true }`)** with **zero D1 writes**. Old tabs therefore cannot download a migrated `v2` save, strip `curriculumVersion`, re-upload `level: 6`, and trigger a double migration (`3 → 6 → 13`) or crash on `level > 8`.
2. **Schema & Idempotent `migrateCourseV1ToV2` (`dist/curriculum-version.mjs`, [`dist/progress-data.mjs`](../dist/progress-data.mjs), [`dist/engine.mjs`](../dist/engine.mjs#L41-L43), [`dist/progress-merge.mjs`](../dist/progress-merge.mjs)):**
   - `newCourse()` in `engine.mjs` sets `curriculumVersion: 2` directly so new courses are never migrated.
   - `validateState()` preserves `curriculumVersion: 2`, `legacyUnlockedV1Level` (`1..9`), `practiceBest['legacy-checkpoint-1..8']`, and `skills[s].legacyTests['1'..'8']`, raising `journey.level` & `skills[s].tests` caps to `maxCurriculumLevel = 20` and `vocabProgress` cap to `5000`.
   - When `course.curriculumVersion === undefined` (a `v1` save from D1, `localStorage`, or exported JSON backup):
     1. Compute `oldAccessibleLevel` (`1..8`, or `9` when `(practiceBest['checkpoint-8'] ?? 0) >= 10`) using v1's exact `checkpoint-1..8` walk **before** modifying `practiceBest`.
     2. Build a **fresh** `practiceBest` object copying `'checkpoint-1'..'checkpoint-8'` to `'legacy-checkpoint-1'..'legacy-checkpoint-8'` (preserving historical scores distinctly from redesigned v2 `checkpoint-1..20` tests, with zero in-place key collisions).
     3. Build a **fresh** `skills[s]` object moving v1 `tests['1'..'8']` into `legacyTests['1'..'8']` and initializing `tests: {}` for v2 levels.
     4. Set `legacyUnlockedV1Level = oldAccessibleLevel` and `journey.level = v1ToV2Level[oldAccessibleLevel]` (`{ 1: 1, 2: 4, 3: 6, 4: 8, 5: 11, 6: 13, 7: 14, 8: 17, 9: 19 }`), raised if needed so any contiguous prefix of already-all-completed v2 levels advances naturally.
     5. Stamp `curriculumVersion = 2`.
   - In `progress-merge.mjs`, settle `curriculumVersion` and `legacyUnlockedV1Level` with `Math.max(local, remote)`, and merge `legacyTests` identically to `tests`.
3. **Full Earned-Access Preservation Across Lessons, Luğat, Review & Stories:**
   - **Lessons ([`lessonUnlocked`](../dist/journey.mjs#L57-L64)):** Return `true` whenever `completed(unit, course)` is `true` **OR** `(unit.v1Level && unit.v1Level < (course.legacyUnlockedV1Level ?? 0))` (plus any lesson already unlocked sequentially on `unit.v1Level === oldAccessibleLevel`), before applying the normal v2 rule. Finished lessons that moved above `journey.level` (e.g., `opinions` and `compare` at `L16` for an old-`L6` learner at `L13`) and finished lessons sitting after a newly inserted lesson (`apartment` after `talking-with-friends` in `L4`) stay **100% unlocked**.
   - **Vocabulary & Spaced Review (`entryAccessible` in [`dist/journey.mjs`](../dist/journey.mjs#L119-L124), [`dist/engine.mjs`](../dist/engine.mjs#L110-L114), [`src/telegram-bot.mjs`](../src/telegram-bot.mjs#L130), [`src/telegram-review.mjs`](../src/telegram-review.mjs#L32-L35)):** Treat an entry as accessible when `entry.level <= level`, `course.cards?.[entry.id]`, `course.vocabProgress?.[entry.id]?.introducedAt`, `(entry.v1Level && entry.v1Level < (course.legacyUnlockedV1Level ?? 0))`, or its teaching lesson is completed — so previously learned words/phrases never disappear from Luğat or review queues.
   - **Stories (Web & [`src/telegram-stories.mjs`](../src/telegram-stories.mjs#L123-L170)):** Keep any story unlocked when `story.level <= level`, `storyPassed(story, course.storyBest?.[story.id], course)`, or `(story.v1Level && story.v1Level <= (course.legacyUnlockedV1Level ?? 0))`.
   - **Skipped Lower-Level New Lessons:** Newly inserted lower-level lessons (such as `L10` health for an old-`L5 → L11` learner) unlock immediately (`< journey.level`, showing e.g. `0/5` in `.level-meta` on the path) for optional study while `nextActivity` continues at `journey.level` without forcing a mandatory catch-up block.

---

## Stage 6 — Checkpoint Transfer Sampling, Morphological Word Banks & Final QA

1. **Unseen Transfer Sampling Pool for `Daraja testi` ([`dist/practice.mjs`](../dist/practice.mjs#L169-L191) + new `dist/checkpoint-transfer.mjs`):**
   - Author 3–4 checkpoint-only recombination sentences per level (`60–80` total) built strictly from that level's taught words and grammar in fresh combinations so `checkpointQuestions` includes **2 unseen transfer items** alongside 6 lesson items and 4 POS-matched vocabulary items.
   - Keep the existing `10/12` pass mark: these 2 items **sample transfer** and reduce pure phrase-shape memorization (requiring transfer items specifically to pass remains a separate future grading decision).
2. **Morphological Minimal-Pair Word-Bank Distractors ([`dist/word-bank.mjs`](../dist/word-bank.mjs)):**
   - For `Level 8+`, prefer extra word-bank tiles from the same level that share stem/category or contrast in case/preposition/verb inflection rather than random unrelated nouns.
3. **Hidden Hints Completion & Documentation Sync:**
   - Complete `dist/grammar-hints.mjs` coverage across all 20 levels (still hidden in UI) and update [`README.md`](../README.md), [`docs/curriculum.md`](./curriculum.md), and [`docs/mixed-lessons.md`](./mixed-lessons.md).

---

## Editorial & Automated Release Gates (Every Stage)

1. **Six-Language Native-Speaker Editorial Sign-Off (Hard Gate on Stages 1, 4, 5, 6):**
   - Per [`docs/f03-translation-qa-2026-11-13.md`](./f03-translation-qa-2026-11-13.md) §5 and [`docs/phase-3-curriculum-expansion-plan.md`](./phase-3-curriculum-expansion-plan.md), no new or rewritten lesson phrase, vocabulary entry, curated dialogue + distractors, story passage/question, or checkpoint transfer sentence merges without recorded 6-language native editorial sign-off verifying naturalness, register consistency, unambiguous correct answers, and pragmatically wrong distractors in **all 6 languages**.
2. **Cutover & Rollback Verification Suite (Stage 5):**
   - Automated tests covering: (a) stale `v1` client `GET`/`POST /api/progress` → `409` with zero D1 mutation and zero double-migration; (b) `validateState(validateState(v1))` idempotency; (c) fresh `newCourse()` starting at `level: 1, curriculumVersion: 2`; (d) `mergeProgress(v1Base, v1Local, v2Remote)` convergence; (e) earned-access retention for upward-moved completed lessons (`opinions`, `compare`), reordered in-level lessons (`apartment`), review queues, and stories; and (f) pre-deploy D1 time-travel bookmark verification for rollback safety.
3. **Full Automated Test & Bundle Gate:**
   - `npm test` (validating all **30 language directions × 100 lessons = 3,000 lesson configurations**, global 6-language lexical uniqueness, rescaled `<= minUsed + 4` prerequisite check, MCQ/review punctuation & POS homogeneity, `searchText` option distinctness, option-length balance, Arabic reading-aid alignment on lessons/words/stories/target-prompts, Uzbek 2026 orthography `Ö/Ğ/Ş/Ç`, 0 unstressed multisyllabic Russian tokens, and Worker/D1/Telegram integration tests).
   - `npm run deploy:check`, `git diff --check`, and `node --check` across `dist/*.mjs`, `src/*.mjs`, and `test/*.mjs`.
