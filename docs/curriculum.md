# Curriculum catalog

Aytim has twenty numbered learning levels for all 30 directions between Uzbek,
English, Russian, Modern Standard Arabic, Turkish, and German. These are internal
learning stages, not CEFR certifications.

Uzbek is written in the revised Latin alphabet of Law O‘RQ-1184 (signed
21 October 2026, in force from 22 April 2027): **Ö, Ğ, Ş, Ç** replace O‘, G‘, Sh,
Ch; *ng* is still two letters, and the apostrophe (tutuq belgisi, ’) is unchanged.
This covers lessons, stories, vocabulary, the interface and the Telegram bot. The
hidden Uzbek reference notes explain the new letters and their earlier spellings.
Because keyboards, recognizers and older texts still use the earlier spelling,
everything that compares a learner's Uzbek with Aytim's (typed and spoken answers,
Luğat search, typed bot words) accepts both, with any apostrophe glyph
(`dist/uzbek-spelling.mjs`). `test/uzbek-spelling.test.mjs` fails if Uzbek in the
earlier spelling returns to the catalog or the interface.

## Twenty-level catalog structure

The complete catalog contains **100 lessons** (5 per level), **600 lesson phrases**,
**862 vocabulary entries** across **111 word groups** (5–7 groups per level, at least
5 words per group), **42 stories** (at least 2 per level, including expanded upper-level
stories and 2 Level 20 synthesis/register dossiers), **80 checkpoint-only unseen transfer
sentences** (`dist/checkpoint-transfer.mjs`, 4 per level), and **20 multi-turn listening
comprehension scenes** (`dist/listening-scenes.mjs`, 1 per level; data and pure question
builders ready while multi-voice audio generation remains deferred and hidden in UI).

Catalog modules are `dist/content.mjs`, `dist/more-lessons.mjs`, `dist/extra-lessons.mjs`,
`dist/v2-lessons.mjs`, `dist/v2-levels.mjs`, `dist/words.mjs`, `dist/more-words.mjs`,
`dist/lesson-words.mjs`, `dist/v2-words.mjs`, `dist/stories.mjs`, `dist/more-stories.mjs`,
`dist/extended-stories.mjs`, `dist/v2-stories.mjs`, `dist/checkpoint-transfer.mjs`, and
`dist/listening-scenes.mjs`; `dist/catalog.mjs` supplies their data factories. Every
published lesson, word group, word, phrase, and story preserves its stable ID.

Vocabulary is taught no later than four levels (`<= minUsed + 4`, 20 lessons across 20
levels) after the lessons that use it. No two entries at the same level share an answer
in any language, every topic word group in `dist/lesson-words.mjs` stays globally unique
across all six languages, every word group holds at least five entries for matching
practice, and no lesson phrase is repeated. `npm test` enforces all of these rules.

| Levels | Focus & progression | Stories & quiz-language band |
| --- | --- | --- |
| **1–7** | Foundations: greetings, classroom, numbers/time/weather, home & family, daily routines, shopping/bakery/cooking, cafes & dietary needs | 14 short stories; comprehension questions in `base` (Web and Telegram) |
| **8–12** | Everyday navigation & services: city transit, library, scheduling/phone calls, symptoms/doctor/pharmacy/emergencies, shopping/returns/post/devices, travel & airport help | 12 stories (Bridge Band); Web asks Q1 in `base` and Q2+ in paraphrased `target`, Telegram asks in `base` |
| **13–20** | Narrative, civic & professional fluency: memories/milestones, renting/maintenance/banking/neighbors, garden/news/traditions/learning strategies, opinions/trade-offs/instructions, work/updates/apologies/formal letters, meetings/feedback/interviews/debugging, data trends/risk/policy debate, register switching/diplomatic disagreement/idioms/synthesis | 16 stories including 4 expanded upper stories and 2 Level 20 long readings; 100% paraphrased `target`-language questions on both Web and Telegram |

Arabic phrases, words, story lines, target-language reading prompts, checkpoint transfer
items, and listening-scene turns include manually aligned Latin-script reading aids
(`dist/reading-aid.mjs`). Russian receives letter-for-letter BGN/PCGN romanization and
lexical stress from `dist/russian-stress.mjs` with zero unstressed multisyllabic tokens.
Both appear under the text, on word-bank tiles, and on gap options, and **Settings**
turns them off. The alphabet primer in `dist/alphabet.mjs`, language reference notes in
`dist/language-notes.mjs`, and curriculum grammar hints in `dist/grammar-hints.mjs`
(covering all 20 levels, all 30 ordered pairs, and selected phrases across every level)
remain hidden in the app UI.

## Placement, earned access, and level checkpoints

- **Two-stage bracketed placement (`dist/journey.mjs`, `dist/practice.mjs`):** Stage 1
  probes coarse anchors at Levels 1, 5, 9, 13, and 17 (2 questions per anchor from 2
  distinct lessons). Stage 2 binary-searches the resulting 3-level bracket. A single
  one-slip tie-breaker asks 1 confirmation question from a third lesson of the probed
  level. Across all 20 placements, placement settles in **at most 14 questions** without
  a slip (**15 maximum** with the tie-breaker). Placement never fabricates lesson scores.
- **Earned access (`dist/journey.mjs`):** Vocabulary (Luğat search, filters, and review),
  stories, and practice generators only expose content at or below the learner's unlocked
  level (or grandfathered items for returning pre-cutover learners via
  `legacyUnlockedV1Level`). On the current level, `entryRevealed` reveals a lesson's
  vocabulary once introduced or once the lesson is completed.
- **Level checkpoints (`Daraja testi`):** Repeatable 12-question tests available
  immediately at the learner's current unlocked level; passing requires **10/12**
  (80%, rounded up). Each checkpoint samples:
  - **6 lesson items** covering every lesson of the level (2 translation choices, 2
    missing-word gap choices, and 2 word-bank sentence-building prompts);
  - **2 unseen transfer items** drawn from `dist/checkpoint-transfer.mjs` (fresh
    recombinations of the level's taught words and grammar, one `target → base` and one
    `base → target`), sampling transfer without altering the `10/12` advancement mark;
  - **4 POS-matched vocabulary items** from four distinct word groups of the level.
  Best scores are stored per pair in `practiceBest['checkpoint-N']`. Missed items
  (including unseen transfer items) enter spaced repetition. Passing Level 20 completes
  the path.
- **Curriculum cutover & rollback compatibility:** Stage 5 atomically migrates v1 saves
  (`curriculumVersion: 2`), bumps browser keys to `v3` while retaining `v2` for Stage 2+
  rollback safety, and guards `GET`/`PUT /api/progress` with `X-Aytim-Curriculum-Version: 2`
  (`409 reloadRequired` before touching D1) without modifying `progressEpoch`.

## Lessons, stories, and skills

Each of the 100 lessons in **Darslar** runs a unified mixed-skill sequence (8 scored
questions, 7/8 to pass; 9 when adaptive support adds 1 question, 8/9 to pass). See
[mixed-lesson details](mixed-lessons.md).

Stories require 2/3 (3-question stories) or 3/4 (4-question stories) to pass, with
balanced option lengths across all six languages. They are also available in Telegram
chat with one comprehension question per reading.

In **Maşqlar**, listening, writing, speaking, translation, vocabulary, gap selection,
listening comprehension, matching, reply, and the level checkpoint appear in one unified
grid:
- **Word-bank writing & morphological distractors:** Word banks mix in 2 extra tiles
  that must be left out. At **Level 8+**, `dist/word-bank.mjs` prioritizes morphological
  minimal-pair distractors (contrasting case endings, verb person/tense, prepositions,
  or determiners) from the same level over random unrelated words.
- **Guided prompt-response writing (`task: 'respond'`):** At **Level 8+**, standalone
  Writing rounds (`dist/skill-lab.mjs`) alternate standard base-to-target sentence
  building with target-language prompt-response tasks showing a conversational cue (with
  audio) plus base-language intent, graded with the unified word-bank card and reviewed
  alternative word orders in `dist/word-orders.mjs`.
- **Multi-turn listening comprehension prep (`dist/listening-scenes.mjs`):** 20 scenes
  (Levels 1–20, 2–4 turns with speaker role and `f`/`m` voice tags, plus 1 detail and 1
  inference question following the Stage 4.3 quiz-language bands) are validated in
  `test/listening-scenes.test.mjs` and kept excluded from `src/speech.mjs` and UI until
  multi-voice SSML audio support is added.

See [the skills document](skills.md) for skill diagnostics and saved progress fields.

Run `npm test` to validate catalog completeness and exercise generation across all 30
directions and 20 levels, alongside Worker, D1, Telegram, cutover, and listening-scene
tests. `npm run deploy:check` verifies the Cloudflare deployment bundle without
publishing.
