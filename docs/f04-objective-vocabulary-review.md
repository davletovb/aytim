# F04 — Objective, bidirectional vocabulary review

**Date:** 2026-11-13  
**Replaces:** The reveal/“Got it”/“Needs practice” flashcard flow on the Lug‘at vocabulary page.  
**Scope:** All existing words and saved phrases in any of Aytim’s 30 base-target directions.  
**Progress:** The current catalog contains 541 vocabulary entries. All are assigned to existing lessons.

## Learner experience

- **One round:** up to **ten due entries** at a time, most overdue first, in the Mini App and the Telegram bot. A review may be started from Lug‘at, the Home quick-review action, or the next-activity path. (Rounds held four entries until 2026-12-01.)
- **Multiple choice in both directions:** e.g. **Uzbek → Arabic** *and* **Arabic → Uzbek*. Choosing an answer submits it immediately, shows the correct answer, then advances using the existing Next control.
- **Pair matching in both directions:** select an item on the left and its translation on the right. The sides reverse for the other direction. Each direction splits the round's entries into boards of at most **five pairs**, as evenly as possible (10 → 5 + 5, 7 → 4 + 3), and each direction groups them afresh. A board shows at least four pairs whenever distinct distractors are available, even if only one entry is due. Every entry is graded on exactly one board per direction.
- **Listening boards (Mini App), in addition to the written boards:** every round also has listening boards, after the written forward boards and before the written reverse boards. They never replace written matching. The left column holds up to five speaker cards (icons only; screen readers hear “Sound 1”, “Sound 2”…) and the right column the meanings in the base language. Tapping a speaker plays that entry in the target language and selects it; tapping it again replays it and keeps it selected. A matched speaker stays a speaker: the written word is never shown on a listening board. The header shows the Listening chip.
  - If no voice can play (neither Aytim's audio service nor a device voice), the current listening board is skipped and not graded, the round's other listening boards are skipped too, and the learner is told why. Those entries are scored on their four written checks.
  - The Telegram bot has no listening boards, since chat buttons cannot play sound: its rounds have four checks per entry.
- **Round length:** a full ten-entry round in the Mini App is 20 multiple-choice questions and 6 matching boards: 2 written forward, 2 listening and 2 written reverse (26 screens, 50 scored checks).
- **One result:** correct attempts / total attempts (five scored checks per reviewed entry, four where listening was not possible). No disclosure of technical submetrics or subjective “I know it” buttons.
- **Spaced repetition:** the learner must correctly complete **every** check on the reviewed entry (both directions × both written formats, and listening) to advance that entry to its next review interval. Missed entries return later.
- A learner may voluntarily test saved entries early. A **correct** answer does not accelerate an existing review schedule, while an objectively **incorrect** result resets that entry to a sooner retry.
- Manually saving a word or phrase **does not count as a wrong answer**.

## Evidence and terminology

- **Exposure:** seeing a word in a lesson. This schedules review but cannot earn correctness.
- **Tested:** answering a scored vocabulary question (including lessons), regardless of whether it is correct.
- **Bidirectionally verified:** the **most recent** answer in each of forward/reverse choice and forward/reverse matching is correct. Listening is recorded separately and is not part of this status. A subsequent incorrect attempt removes the verification until that mode is passed again. This is objectively scored recognition/association, **not independent recall or speech**.
- **Retained:** the entry also reaches spaced-review step 3 after multiple due-date intervals. Due-date spacing and repeated objective tests are stronger evidence than self-rating; however, this still does **not** prove free-form language production or long-term mastery outside the tested formats.

## Data and migration

- `reviewAssessmentVersion: 2` marks the objective-review system.
- Legacy progress is accepted. On the first course load, entries previously promoted by the old self-rated flashcards are requeued for objective review (`step: -1, due: now`); existing lesson scores, introduced vocabulary, and practice history are preserved.
- Optional legacy `recallAttempts/recallCorrect` are **read-only compatibility fields**; they do not count toward objective review evidence, status, or displayed progress.
- New word evidence is saved under `vocabProgress[word.id].reviewEvidence` with five bounded counters: `forwardChoice`, `reverseChoice`, `forwardMatch`, `reverseMatch` and `listenMatch` (attempts, correct, and latest-correct status). Counts are validated on import and Worker sync.
- `listenMatch` was added on 2026-12-01. App versions from before then reject progress that contains it: a tab left open from before the update stops syncing (its saves are refused, so nothing in the cloud is overwritten) until it is refreshed, and its unsaved progress is then merged.
- The original review interval ladder (1/3/7/14/30 days) and ten-minute retry rule remain.
- Existing save format limits and language-pair isolation remain unchanged.

## Implementation

- [Review builder and legacy upgrade](../dist/vocabulary-review.mjs)
- [Objective review evidence](../dist/vocabulary-progress.mjs)
- [Review scheduling](../dist/engine.mjs)
- [UI and interaction](../dist/app.mjs)
- [Save validation](../dist/progress-data.mjs)
- [Translated UX copy](../dist/vocabulary-copy.mjs)
- [Tests](../test/vocabulary-review.test.mjs)

## Verification and limitations

Source-level tests exercise all **30 language directions**, ten-, seven- and four-entry batches, board splitting, listening boards, mixed phrase/word catalog, and single-entry reviews. They check forward/reverse choices, both matching boards, distinct answer options, correct scoring, failure handling, spaced scheduling, legacy migration, and saving four objective evidence counters.

**Needs live verification:** full `npm test`, browser interactions on desktop/mobile (including RTL Arabic matching layout), accessible keyboard/focus behavior, Cloudflare deployment, and real TTS availability. None is claimed complete from a source-level check.

**Further pedagogical work:** delayed free-form retrieval, usage in new contexts, synonyms/ambiguous meanings, audio recognition and independently scored production remain stronger possible signals for later levels.
