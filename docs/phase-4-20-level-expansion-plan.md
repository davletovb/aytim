# 20-Level Curriculum & Exercise-Quality Implementation Plan

> [!NOTE]
> **Review Document Only — No Implementation Code Modified Yet (Revision 4).**
> **Date:** 2026-12-05 · **Baseline:** `main` at commit `3f2f6de` · **Parent audit:** [Content Quality, Curriculum Gaps & Granular Numbered-Level Audit](./content-quality-audit-2026-12-05.md)
> **Revision 4 updates:** Closes the remaining 4 audit-to-plan coverage gaps while preserving all PR #90 Rev 2–3 safeguards — (1) adds unit `register` metadata, dialogue/UI register audits, and preserves test-locked renderings (`greetings-1` `Привет!`, `hosting-meal-1` `تعالَ`, `word-pronouns-5` `sie (sie sind)`), (2) expands in-place `detail → inference/cause-effect` question rewrites to all 7 remaining all-`detail` upper stories + 7 middle-band stories, expands ultra-short 4–5 line upper stories (`rain-barrel`, `leaking-tap`, `meeting-notes`, `team`) to `110–145` words, and assigns non-narrative functional genres across the 11 new stories, (3) adds pair-specific contrastive `pairGrammarNotes[base>target]` in `dist/grammar-hints.mjs` (hidden in UI) and explicit morphological targets for all 20 levels, and (4) adds guided prompt-response word-bank tasks (`task: 'respond'` at `Level 8+`) plus full data/question preparation for **20 multi-turn listening comprehension scenes** (`dist/listening-scenes.mjs`), explicitly deferring multi-voice SSML audio generation (`src/speech.mjs`) to a separate follow-up.

---

## Locked Product Decisions
1. **Execution Order:** Ship **exercise-engine quality fixes first** (Stage 1) against the unchanged 8-level catalog so existing and future content immediately gets leak-free MCQs and review rounds, multi-word curated gap-fills, middle/upper reading inference, and speech number normalization.
2. **Progression Shape:** Transition from `8 levels × 8 lessons` (`64` lessons) to a **granular re-indexed `20 levels × 5 lessons` (`100` lessons, `600` phrases, `42` stories)** numbered `Level 1` through `Level 20` — with **no** "Beginner / Intermediate / Advanced" labels in the UI.
   - `5 lessons + 1 checkpoint = 6 stops` per level fits cleanly in a 2-row path on desktop, keeps `skillRoundSize = 5` in [`dist/skill-lab.mjs`](../dist/skill-lab.mjs#L13) intact, satisfies `>= 4` word groups per level in [`dist/practice.mjs`](../dist/practice.mjs#L187), and makes each numbered level a brisk ~35–45 minute milestone (with [`dist/app.mjs`](../dist/app.mjs#L711) opening only the active level's `<details class="unit-group">` and [`dist/bright.css`](../dist/bright.css#L306-L311) cycling level colors modulo 6).
3. **Forward-Compatible Rollback Target & Atomic Cutover:** Stage 2 ships forward-compatible save validation (accepting levels `1..20` and preserving `curriculumVersion` + legacy fields without migrating or capping `journey.level` downward) on `main` while `path.length` is still `8`, establishing **Stage 2 as the minimum safe rollback target**. Nothing writes `curriculumVersion` into saves before Stage 5. **`v1 → v2` migration activates atomically in Stage 5** alongside all 20 levels, versioned `v3` browser storage keys, and the `GET`/`PUT /api/progress` version guard.
4. **Foundational Lexical, Register, Morphological & Genre Gaps:** Resolved natively inside the 20-level map via dedicated lessons, explicit per-level morphological targets, unit `register` metadata, expanded upper-level stories, and functional reading genres.
5. **Hints Visibility & Multi-Turn Audio Scope:**
   - Keep [`alphabetSection`](../dist/app.mjs#L2332-L2354), [`languageNotesSection`](../dist/app.mjs#L2357-L2366), and new `dist/grammar-hints.mjs` (including `pairGrammarNotes[base>target]`) **hidden in the UI** while validated by automated tests; existing Arabic addressee hints in [`dist/arabic-address.mjs`](../dist/arabic-address.mjs) remain active.
   - Prepare and test-validate all **20 multi-turn listening scenes** (`dist/listening-scenes.mjs`, transcripts, per-turn speaker/voice tags, and comprehension questions) in Stage 6.3 while **deferring multi-voice SSML audio synthesis and UI exposure** in [`src/speech.mjs`](../src/speech.mjs#L41-L56) to a dedicated audio task.

---

## Staged Execution Overview

```mermaid
flowchart LR
  S1["Stage 1: Engine, Review & Reading Inference Fixes (8L)"] --> S2["Stage 2: Forward-Compatible Infra & Safe Rollback Target (8L)"]
  S2 --> S3["Stage 3: Hidden Target, Phrase & Pair Hints (8L)"]
  S3 --> S4["Stage 4: Author L1-L10 + Register Audit (+18 Lessons)"]
  S4 --> S5["Stage 5: Author L11-L20 + Story Expansion + v2 Cutover (+18 Lessons)"]
  S5 --> S6["Stage 6: Transfer Sampling, Guided Writing & Multi-Turn Prep"]
```

*(Stages 1, 2, and 3 ship independently to `main` on the 8-level catalog. Stage 4 builds `Levels 1–10` on the 20-level integration branch, and Stage 5 completes `Levels 11–20` and flips `path.length = 20` + `curriculumVersion = 2` atomically on merge.)*

---

## Stage 1 — Exercise-Engine, Review & Story Inference Fixes (Ships First on Current 8-Level Catalog)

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

### 1.3 In-Place Middle & Upper Story Question Rewrites (Completion Credit Preserved)
- **`[MODIFY]` [`dist/stories.mjs`](../dist/stories.mjs), [`dist/more-stories.mjs`](../dist/more-stories.mjs), [`src/telegram-stories.mjs`](../src/telegram-stories.mjs):**
  - Rewrite one single-sentence `detail` question **in place** into a genuine multi-clue `inference`, `analysis`, or `evidence` question across **all 7 remaining all-`detail` upper stories** (`keys`, `route-home`, `rain-barrel`, `leaking-tap`, `team`, `shelf-pilot`, `meeting-notes`) **and 7 middle-band stories** (`quiet-evening`, `shared-dinner`, `library-card`, `pharmacy-queue`, `new-meeting-time`, `platform`, `baggage-report`) — keeping every story's `questions.length` unchanged (`3` or `4`) so existing saved `2/3` and `3/4` passes remain 100% valid.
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
  - All 14 upper stories and the 7 middle-band stories contain at least 1 tagged higher-order (`!=='detail'`) question with valid `telegram-stories.mjs` evidence indices.

---

## Stage 2 — Forward-Compatible Multi-Level Infrastructure & Safe Rollback Target (Ships on 8-Level Catalog)

> [!IMPORTANT]
> **Why Stage 2 Is the Safe Rollback Target for Stage 5:**
> Rolling back from Stage 5 to today's `3f2f6de` code would reject `level > 8` saves (causing `loadAccountProgress` + `CloudSync` `knownCopy` to overwrite D1 with a fresh state) and strip `curriculumVersion` on `level <= 8` saves (causing double-migration on roll-forward). Stage 2 ships forward-compatible validation **without** writing `curriculumVersion` or running migration, making **Stage 2 the minimum safe rollback target** once Stage 5 deploys (rolling back earlier than Stage 2 is unsupported).

### 2.1 Forward-Compatible Save Validation & Non-Capping Level Reads
- **`[NEW]` `dist/curriculum-version.mjs` & `[MODIFY]` [`dist/progress-data.mjs`](../dist/progress-data.mjs#L65-L117), [`dist/progress-merge.mjs`](../dist/progress-merge.mjs), [`dist/journey.mjs`](../dist/journey.mjs#L46-L83):**
  - `progress-data.mjs` accepts `journey.level` (`1..20`), `skills[skill].tests` (`1..20`, cap `20`), and `vocabProgress` (cap `5000`), and **preserves** optional `curriculumVersion` (`1..2`), `legacyUnlockedV1Level` (`1..9`), `practiceBest['legacy-checkpoint-1..8']`, and `skills[s].legacyTests['1'..'8']` whenever present — while **never adding `curriculumVersion` to `newCourse()` and never migrating anything in Stage 2**.
  - `progress-merge.mjs` settles `curriculumVersion` and `legacyUnlockedV1Level` with `Math.max(local, remote)` and merges `legacyTests` identically to `tests`.
  - In [`journeyFor`](../dist/journey.mjs) and [`accessibleLevel`](../dist/journey.mjs), limit the effective level to the active catalog while preserving the saved level. On rollback, use the highest old level whose `v1ToV2Level` mapping is at or below the saved expanded level, up to old Level 8. Take the higher of that level and `legacyUnlockedV1Level`, then apply legacy checkpoint credit. A saved expanded Level 13 opens old Level 6 by default and keeps 13 in the save.
- **`[MODIFY]` [`dist/cloud-sync.mjs`](../dist/cloud-sync.mjs#L70-L82) and [`src/worker.mjs`](../src/worker.mjs):**
  - Teach `CloudSync.fail()` to recognize `error.status === 409 && error.data?.reloadRequired` by stopping background sync retries and surfacing a clean refresh-required status. The Worker sets that flag when a stale tab tries to write after a curriculum reset.

### 2.2 Dynamic Tones, Explicit Word IDs, 5-Lesson Guards & `word-orders.mjs` Audit
- **`[MODIFY]` [`dist/catalog.mjs`](../dist/catalog.mjs#L12-L18) & [`dist/words.mjs`](../dist/words.mjs#L5-L8):**
  - Switch `catalog.mjs` lesson tones to modulo indexing `tones[(level - 1) % tones.length]`.
  - Change `entry.id = 'word-' + ...` to **`entry.id ??= 'word-' + id + '-' + (index + 1)`** so individual words relocated to better-fitting groups in Stage 4 keep their exact historical `word-<oldGroup>-<oldIndex>` IDs.
- **`[MODIFY]` [`dist/extended-stories.mjs`](../dist/extended-stories.mjs#L426-L431), [`src/telegram-copy.mjs`](../src/telegram-copy.mjs#L33), [`src/telegram-bot.mjs`](../src/telegram-bot.mjs#L82):**
  - Move `kind` labels onto each `q(...)` call in `extended-stories.mjs`, and change Telegram's `{level}/8` copy to `{level}/{total}` (`total: path.length`).
- **`[MODIFY]` [`dist/practice.mjs`](../dist/practice.mjs#L169-L191), [`dist/skill-lab.mjs`](../dist/skill-lab.mjs#L23-L37), [`dist/word-orders.mjs`](../dist/word-orders.mjs):**
  - Guard `checkpointQuestions` top-up slots `5..7` (when `step.units.length < 8`) with `gapCandidates`. Use an unused established writing prompt from the lesson's `writingPhrases(...)[0]`, with a translation question when none is available.
  - Keep the established prompt in `createSkillRound` (`skill === 'writing'`) while the **six-language native editorial audit of `word-orders.mjs`** reviews phrases beyond `candidates[0]`. The wider writing pool can sample randomly from the multiword phrases approved in that audit.
  - Derive the open-ended speaking threshold in `skill-lab.mjs:37` dynamically from `units.find(unit => unit.id === 'directions').level` (`4` on 8 levels, `8` on 20 levels, valid for any path length).

---

## Stage 3 — Hidden Target, Phrase & Pair-Contrastive Grammar Hints (UI Remains Unchanged)

> [!TIP]
> Per decision #5, `entry.usage` on non-Arabic languages is **not** populated (because [`promptRows`](../dist/app.mjs#L1325) renders `entry.usage[target]` automatically). All new hints live in dedicated modules and stay hidden in the UI until a future UI surface is chosen.

- **`[NEW]` `dist/grammar-hints.mjs` & `[MODIFY]` [`dist/language-notes.mjs`](../dist/language-notes.mjs):**
  - **`levelGrammarNotes[target][level]`:** `20` levels × `6` target languages (localized across all `6` interface languages), tracking the morphological/syntactic target introduced at each level (see Stage 4.1 table).
  - **`phraseGrammarHints[entryId][target]`:** Localized 6-language phrase micro-notes explaining register choices (e.g., why `greetings` mixes casual `Salom! / Привет! / Hallo!` with polite `Qalaysiz? / Как у вас дела?`, and why MSA `hosting-meal-1` uses polite singular `تعالَ`), case/suffix shifts, German V2/verb-final clauses, Russian aspect/case agreement, Turkish vowel harmony & accusative `-i`, Uzbek `-ni/-ga/-da`, and Arabic root/plural/dual forms.
  - **`pairGrammarNotes[base + '>' + target]`:** Pair-specific contrastive guidance across all **30 ordered directions** (written in `base`) highlighting high-frequency transfer traps and false friends — e.g., `uz>tr` & `tr>uz` false friends and suffix differences (`-yapman` vs. `-iyorum`), article-less `uz/ru/tr` → article-using `en/de/ar` definite/indefinite article framing, `en/de` → `uz/tr` SOV word-order shifts, and shared Arabic-origin loanwords in `uz`/`tr` vs. MSA.
  - Keep `alphabetSection()` and `languageNotesSection()` uncalled in [`renderVocabulary`](../dist/app.mjs#L2368-L2399), update [`docs/curriculum.md`](./curriculum.md#L62-L66) to reflect their hidden status, and validate 6-language/30-pair completeness in [`test/translation-quality.test.mjs`](../test/translation-quality.test.mjs).

---

## Stage 4 & Stage 5 — Complete 20-Level (`100`-Lesson, `42`-Story) Curriculum & Atomic `v2` Cutover

### 4.1 Complete Level-by-Level Map (`64` Existing + `36` New = `100` Lessons) With Morphological & Genre Spine

Every existing lesson, phrase, word, dialogue, and story **keeps its exact stable ID**. The 64 existing units record static `(v1Level, v1Order)` (`1..8`, `0..7`), existing word groups and stories record `v1Level` (`1..8`), and every unit carries explicit `register: 'polite' | 'casual' | 'mixed'` metadata. Each of the 20 levels has a localized 6-language description in `stepDescriptions` ([`dist/journey.mjs`](../dist/journey.mjs#L8-L17)), an explicit **morphological target**, **5 lessons (`30` phrases)**, **`5–7` topic-matched word groups (`>= 5` words each)**, **`>= 2` stories** (spanning narrative and functional genres), and **1 level checkpoint (`12` questions)**.

| Level | "You're practicing…" Theme | Morphological & Structural Target | 5 Lessons (`*` = New) | Stories (`*` = New; Functional Genre Noted) |
| :---: | :--- | :--- | :--- | :--- |
| **1** | Greetings, polite basics & origins | Copula / nominal sentences, `yes/no` & `wh-` questions, `1sg/2sg` polite pronouns | `greetings`, `polite-requests`, `yes-no-questions`*, `introductions`, `countries-and-languages`* | `chairs`, `new-classmate`* *(intro dialogue)* |
| **2** | Classroom, objects & core actions | Articles/definiteness, possessive pronouns/suffixes, basic imperatives & spatial locatives | `classroom-phrases`, `belongings`, `colors`, `where-things-are`, `everyday-actions`* | `blue-cup`, `red-notebook` |
| **3** | Numbers up to 1,000, prices, time & weather | Cardinal/compound numerals, noun-number agreement, time expressions & impersonal weather | `numbers`, `counting-and-prices`*, `telling-time`, `days-and-dates`*, `seasons-and-weather`* | `morning-train-time`* *(timetable notice)*, `ticket-prices`* *(fare table)* |
| **4** | Family, home & casual speech (`sen/ты/du`) | Casual `2sg` (`sen/ты/du` & Arabic masc/fem friend address), present negation & regular/broken plurals | `family`, `talking-with-friends`*, `apartment`, `home-chores`, `helping-at-home`* | `quiet-evening`, `saturday-at-home`* *(casual chat thread)* |
| **5** | Routines, meals, hobbies & wellbeing | Habitual present, frequency adverb placement, basic connectors (`and/but/because`) & state predicates | `routine`, `meals-of-the-day`*, `free-time`, `outdoors`, `wellbeing` | `walk`, `riverside` |
| **6** | Markets, produce, baking & hosting | Count vs. mass quantities, direct-object case/accusative marking (`-ni`, `-(y)i`, `den`) & polite imperatives | `market`, `fruits-and-vegetables`*, `bakery`, `cooking`, `hosting-meal` | `gift`, `last-loaf`, `shared-dinner` |
| **7** | Cafés, meals, dietary needs & issues | Polite request modals (`would like / could / may`), `without` / negation of ingredients & partitives | `cafe`, `meal`, `dietary-needs`, `takeaway`, `restaurant-problems`* | `rain`, `soup` |
| **8** | Directions, city transport & services | Motion vs. location cases/prepositions (`to/at/from`), ordinals (`1st–5th`) & `which` questions | `directions`, `city-transport`*, `inside-a-building`, `city-services`, `library-visit` | `library-card`, `pharmacy-queue` |
| **9** | Plans, calls, appointments & invitations | Future intention, causal clauses (`because`), polite vs. casual invitations & indirect object pronouns | `plans`, `phone-call`, `appointment`, `changing-plans`, `invitations-and-replies`* | `new-meeting-time`, `missed-call-plan`* *(voicemail + texts)* |
| **10** | Health symptoms, doctors & emergencies | Duration (`since / for`), obligation & prohibition modals (`must / should / do not`) & bodily expressions | `symptoms-and-pain`*, `doctor-visit`*, `at-the-pharmacy`*, `emergencies-and-help`*, `healthy-habits`* | `clinic-checkup`* *(intake dialogue)*, `pharmacy-instructions`* *(dosage leaflet)* |
| **11** | Shopping, payments, returns & digital tools | Comparative adjectives (`smaller / cheaper`), conditional requests (`if it doesn't work…`) & purpose clauses | `shopping`, `paying-for-things`, `returns-and-exchanges`*, `post-office`, `internet-and-devices`* | `receipt-and-exchange`* *(return policy)*, `wifi-at-the-cafe`* *(login guide)* |
| **12** | Travel choices, hotels & disruptions | Passive announcements (`was canceled / is included`), real future conditionals & indirect `when/where` clauses | `travel-options`, `coach-trip`, `hotel`, `airport-help`, `travel` | `platform`, `missed-coach`, `baggage-report` |
| **13** | Past stories, memories & milestones | Narrative past vs. ongoing background aspect (`while…`), `used to` past habits & anterior sequence (`had closed`) | `story`, `memories`, `describing-change`, `describing-people`, `personal-milestones`* | `keys`, `old-photo` |
| **14** | Housing, repairs, deliveries & banking | Resultative passives (`was delivered`), contractual conditions & polite escalation (`if you cannot…, could you…`) | `renting-an-apartment`*, `maintenance`, `delivery-problem`, `banking-and-bills`*, `neighborhood-life`* | `leaking-tap` *(expanded ~120w)*, `missing-delivery` |
| **15** | Community, media, culture & study habits | Reported claims & source attribution (`according to…`), concessive clauses (`although…`) & `the more…, the more…` | `community-garden`, `news-reports`, `cultural-traditions`*, `reflection`, `learning-strategies` | `rain-barrel` *(expanded ~120w)*, `mistake-notebook` |
| **16** | Opinions, trade-offs & instructions | Hypothetical conditionals (`would choose if…`), sequential/temporal subordinators (`before / once`) & stance framing | `opinions`, `compare`, `weighing-pros-and-cons`*, `instructions`, `problems` | `route-home`, `clinic-route` |
| **17** | Workplace tasks, updates & formal requests | Formal epistolary register, participial/relative modifiers (`agreed date / attached copy`) & deadline framing | `work`, `messages`, `short-update`, `apologising`, `formal-requests` | `team` *(expanded ~125w)*, `clear-request` |
| **18** | Meetings, feedback, interviews & debugging | Softened critique (`would be easier if…`), collaborative proposals (`what if we…`) & reproducible `whenever` chains | `meeting-summary`, `feedback`, `decisions`, `interviews-and-experience`*, `technical-troubleshooting`* | `meeting-notes` *(expanded ~130w)*, `shelf-pilot` |
| **19** | Evidence, data trends, risk & negotiation | Epistemic hedging (`may not / does not prove`), conditional concessions (`provided that…`) & trend quantification | `evaluating-evidence`, `trends-and-data`*, `negotiating-priorities`, `assessing-risk`*, `policy-and-community-debate`* | `survey-decision`, `library-hours-pilot` |
| **20** | Register switching, diplomacy, idioms & synthesis | Cross-register reformulation (`casual ↔ colleague ↔ formal`), indirect disagreement, collocations & multi-source synthesis | `register-switching`*, `diplomatic-disagreement`*, `idiomatic-expressions`*, `synthesizing-viewpoints`*, `making-a-case`* | `three-ways-to-ask`* *(register dossier, ~280w)*, `two-reports-one-recommendation`* *(memo + critique, ~360w)* |

### 4.2 Verified 75-Group Vocabulary Map, Register Audit & Lexical Polish
All 75 existing word groups (`70 + 5 = 75`) and all 541 existing words keep their exact stable IDs:
- **70 existing groups** stay with the existing lesson that currently teaches them in [`lessonTopics`](../dist/lesson-words.mjs#L245-L275).
- **5 whole existing groups** attach to earlier matching lessons in the 20-level map:
  1. `days` (`8w`) → **`L3 days-and-dates`**.
  2. `months` (`12w`) → **`L3 days-and-dates`** (relieving `routine` of its 20-word load).
  3. `seasons-and-time` (`6w`) → **`L3 seasons-and-weather`**.
  4. `weather` (`8w`) → **`L3 seasons-and-weather`** (`L5 outdoors` keeps `outdoors` `6w`).
  5. `plans-and-frequency` (`8w`) → **`L5 routine`** (`L9 plans` receives a new `making-plans` group).
- **8 individual words relocated with preserved explicit IDs (`entry.id ??= …` from Stage 2.2):**
  - `word-comparison-1` (*cheap*) & `word-comparison-2` (*expensive*) → **`L3 counting-and-prices`**.
  - `word-comparison-7` (*near*) & `word-comparison-8` (*far*) → **`L8 directions`** (`city`).
  - `word-comparison-5` (*convenient*) → **`L9 changing-plans`** (`scheduling`).
  - `word-travel-1` (*train*), `word-travel-2` (*bus*), & `word-travel-8` (*map*) → **`L8 city-transport`** (`+ 5` new urban transit words = `8w`; `L12 travel` keeps `5w`; `L16 comparison` keeps `fast, slow, reliable` with explicit IDs + `3` new trade-off words = `6w` `>= 5`).
- **Rescaled Prerequisite Test ([`test/catalog.test.mjs`](../test/catalog.test.mjs#L198-L206)):**
  - Evaluates the **422** single-word English headwords (`!english.includes(' ')`); rescaled from `+ 2` (`16` lessons on 8 levels) to **`+ 4` (`20` lessons on 20 levels)** with `0` violations (`school`, `elevator`, `earlier` at `+4`; `goal`, `plan` at `+3`).
- **Register Audit & Test-Safe Lexical Polish (`Stages 4 & 5`):**
  - **Preserve test-locked renderings:** Keep `greetings-1` (`Привет!`, [`test/dialogues.test.mjs:153`](../test/dialogues.test.mjs#L153)), `hosting-meal-1` (`تعالَ`, [`test/translation-quality.test.mjs:159`](../test/translation-quality.test.mjs#L159)), and `word-pronouns-5` (`sie (sie sind)`, [`test/lesson-flow.test.mjs:510`](../test/lesson-flow.test.mjs#L510)).
  - **Audit all 100 lessons, dialogues & UI prompts for register consistency:** Tag every unit's `register` (`polite` / `casual` / `mixed`), verify every `[cue, reply]` exchange in [`dist/dialogues.mjs`](../dist/dialogues.mjs) keeps consistent addressee formality/number across all 6 languages, and align UI instruction formality per language (`uz`/`ru` polite `siz`/`вы`; `tr`/`de` consistent `sen`/`du`).
  - **Concise, collision-safe headwords:** Review `word-relatives-11` (`wife`) with the Turkish native editor (`eş (kadın)` vs. `hanım` + register hint, avoiding bare gender-neutral `eş` colliding with `husband` in `tr → *` MCQs), tighten verbose glosses (`floor of a building` → `building floor`, `line (of people)` → `waiting line`, `paket olarak alınan yemek` → `paket yemek`, `продлевать срок пользования книгой` → `продлевать возврат книги`), and keep `word-menu-8` (`restaurant bill / die Rechnung im Restaurant`) qualified so it stays distinct from `bill / die Rechnung` in `L14 banking-and-bills`.

### 4.3 Upper-Story Length Expansion, Target-Language Reading Bands & Reading Aids (Stage 5 Cutover)
- **Expand Ultra-Short Upper-Level Stories (`Stage 5`):**
  - Expand the four 4–5 line (`56–61` word) upper-level stories (`leaking-tap` at `L14`, `rain-barrel` at `L15`, `team` at `L17`, `meeting-notes` at `L18`) to **7–9 lines (`110–145` English words)** by keeping existing `story-<id>-1..4/5` line IDs intact (preserving cached audio URLs) and appending lines `5..8`, keeping `questions.length === 3` (`2/3` completion credit preserved) and updating [`src/telegram-stories.mjs`](../src/telegram-stories.mjs#L10-L42) supporting-sentence indices.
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
   - **Versioned browser storage keys (`v2` → `v3`):** Bump [`guestKeys` and `accountKeys`](../dist/account-data.mjs#L4-L28) to `aytim.progress.v3.guest` / `aytim.cloud.v3.guest` and `aytim.progress.v3.telegram.<id>` / `aytim.cloud.v3.telegram.<id>` / `aytim.import.v3.telegram.<id>`. When `v3` is absent on first load, `loadAccountProgress` seeds `v3` by migrating the existing `v2` entry in memory **without deleting the `v2` key** — isolating open pre-cutover tabs to `v2` locally while keeping `v2` intact if Stage 5 ever rolls back to Stage 2.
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
     - Use one shared `reviewEntryPermitted(course, entry)` (`Boolean(course.cards?.[entry.id]) && (entry.level <= accessibleLevel(course) || entryRevealed(course, entry))`) across `reviewQueue`, `buildChatRound`, `questionFor`, **and** [`saveCompletedReview`](../src/telegram-review.mjs#L295-L297).
   - **Stories (Web & [`src/telegram-stories.mjs`](../src/telegram-stories.mjs#L123-L170)):** Keep any story unlocked when `story.level <= level`, `storyPassed(story, course.storyBest?.[story.id], course)`, or `(story.v1Level && story.v1Level <= (course.legacyUnlockedV1Level ?? 0))`.

---

## Stage 6 — Checkpoint Transfer Sampling, Guided Writing & Multi-Turn Listening Prep

### 6.1 Unseen Transfer Sampling Pool for `Daraja testi`
- **`[MODIFY]` [`dist/practice.mjs`](../dist/practice.mjs#L169-L191) & `[NEW]` `dist/checkpoint-transfer.mjs`:**
  - Author 3–4 checkpoint-only recombination sentences per level (`60–80` total) built strictly from that level's taught words and grammar in fresh combinations so `checkpointQuestions` includes **2 unseen transfer items** alongside 6 lesson items and 4 POS-matched vocabulary items. Keeping the `10/12` pass mark **samples transfer** without changing advancement policy.

### 6.2 Morphological Word-Bank Distractors & Guided Prompt-Response Writing (`Level 8+`)
- **`[MODIFY]` [`dist/word-bank.mjs`](../dist/word-bank.mjs), [`dist/word-orders.mjs`](../dist/word-orders.mjs), [`dist/skill-lab.mjs`](../dist/skill-lab.mjs#L23-L41), [`dist/app.mjs`](../dist/app.mjs):**
  - **Morphological minimal-pair tiles:** For `Level 8+`, prioritize extra word-bank distractor tiles from the same level that contrast in case ending, verb person/tense, or preposition rather than random unrelated nouns.
  - **Guided prompt-response writing (`task: 'respond'`):** In `Level 8+` standalone Writing rounds (`createSkillRound('writing', ...)`), alternate standard base-to-target sentence building with **target-language prompt-response building** — showing a target-language conversational cue + base-language communicative intent (drawn from the audited `exchanges` in [`dist/dialogues.mjs`](../dist/dialogues.mjs) across unlocked/completed lessons) and having the learner construct the reply from word tiles (with reviewed alternative orders in `word-orders.mjs`), using the existing unified word-bank card with zero free-text grading ambiguity.

### 6.3 Multi-Turn Listening Comprehension Scenes (Data & Builder Ready; Audio Generation Deferred)
- **`[NEW]` `dist/listening-scenes.mjs` & `test/listening-scenes.test.mjs`:**
  - Author **20 short multi-turn listening scenes** (`1` per level across `Levels 1–20`: 2–4 speaker turns with explicit speaker role + `voice: 'f' | 'm'` tag per turn, transit/service announcements, and voicemails, localized in all 6 languages with Arabic `romanization` and [`dist/russian-stress.mjs`](../dist/russian-stress.mjs) coverage) plus `2` comprehension questions per scene (`1` `detail` + `1` `inference`, following Stage 4.3's `base`/`target` quiz-language bands) and pure question-builder helpers (`buildListeningSceneQuestions`).
  - **Explicit audio boundary:** Keep `listening-scenes` **excluded from [`src/speech.mjs`](../src/speech.mjs#L19-L23) `entries` and hidden in UI** in this plan because `speech.mjs` currently synthesizes single-voice `<voice>` clips per single `entry.id` under a `350,000` chars/month Azure F0 budget; multi-voice SSML turn concatenation, caching, and budget accounting will be designed in a separate audio follow-up before enabling the UI mode.

### 6.4 Hidden Hints Completion & Documentation Sync
- Complete `dist/grammar-hints.mjs` (`levelGrammarNotes`, `phraseGrammarHints`, `pairGrammarNotes`) across all 20 levels and 30 pairs (still hidden in UI) and update [`README.md`](../README.md), [`docs/curriculum.md`](./curriculum.md), and [`docs/mixed-lessons.md`](./mixed-lessons.md).

---

## Editorial & Automated Release Gates

1. **Six-Language Native-Speaker Editorial Sign-Off (Hard Gate on Stages 1, 2, 4, 5, 6):**
   - Per [`docs/f03-translation-qa-2026-11-13.md`](./f03-translation-qa-2026-11-13.md) §5 and [`docs/phase-3-curriculum-expansion-plan.md`](./phase-3-curriculum-expansion-plan.md), independent 6-language native editorial sign-off is required across **Stages 1, 2, 4, 5, and 6** — covering Stage 1's `unit.distractors` and 14 story question rewrites, Stage 2's expanded `word-orders.mjs` entries, Stages 4–5's 36 new lessons, register harmonization, vocabulary, dialogues/distractors, 4 expanded upper stories, and 11 genre-diverse new stories + target-language reading prompts, and Stage 6's checkpoint transfer sentences, `task: 'respond'` reply word orders, and 20 `listening-scenes.mjs` scripts/questions.
2. **Cutover, Storage & Rollback Verification Suite (Stages 2 & 5):**
   - Automated tests covering: (a) already-open `v1` tab receiving `409` on `GET` and `PUT /api/progress` before any D1 write, while its local writes stay isolated in `aytim.progress.v2.*` without touching `aytim.progress.v3.*`; (b) `validateState` idempotency on `(curriculumVersion ?? 1) < 2` and fresh `newCourse()` isolation; (c) simulated rollback from Stage 5 (including after an offline `v3` save and after a synced `level: 13` D1 save) back to Stage 2 preserving `level: 13`, `curriculumVersion: 2`, and all progress without overwriting D1 or double-migrating on roll-forward; (d) Telegram graded review starting from raw `v1` D1 JSON on an upward-moved word (`opinions` at `L16` for a `L13` learner) and committing cleanly in `saveCompletedReview`; and (e) Luğat lesson-by-lesson reveal still hiding unreached `L1 colors` words for new learners while keeping grandfathered lessons/words/stories unlocked for returning learners.
3. **Full Automated Test & Bundle Gate:**
   - `npm test` (validating all **30 language directions × 100 lessons = 3,000 lesson configurations**, global 6-language lexical uniqueness, rescaled `<= minUsed + 4` check across all 422 single-word English headwords, 3-way punctuation & English-verified POS homogeneity, `searchText` option distinctness, option-length balance, Arabic reading-aid alignment, Uzbek 2026 orthography `Ö/Ğ/Ş/Ç`, 0 unstressed multisyllabic Russian tokens, 20 `listening-scenes.mjs` schema/reading-aid checks, and Worker/D1/Telegram integration tests).
   - `npm run deploy:check`, `git diff --check`, and `node --check` across `dist/*.mjs`, `src/*.mjs`, and `test/*.mjs`.
