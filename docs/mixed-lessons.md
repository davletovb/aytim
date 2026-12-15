# Mixed-skill lessons (Darslar)

The 100 lessons across 20 numbered levels share `dist/lesson-flow.mjs`. Starting a
lesson opens a continuous mixed-skill sequence in one stable lesson panel.

The sequence previews **all six phrases**, with translations and audio.
Every subsequent exercise is based on those familiar examples. There is no
special two-phrase holdout, separate hidden subscore or additional requirement
beyond the normal lesson pass score.

`lessonVocabularyGroups` and `lessonVocabulary` in `dist/journey.mjs` give each lesson the word groups of
its topic, listed in `lessonTopics` in `dist/lesson-words.mjs`; every group of a
level belongs to exactly one of its lessons, so every word is taught once
(`test/lesson-words.test.mjs`). That file also holds the word groups written for
topics no earlier group covered, such as greetings, phone calls and apologies. Unscored `word-intro` cards present each topic group's words on its own card (splitting any group with more than eight words into balanced cards of at most eight words)
immediately before the scored `word-meaning` question that asks about one of
them. Advancing from each card **schedules every introduced word on that card** for
delayed review after one day; exposure alone never counts as a correct answer.
Spaced review advances after the learner passes both translation and matching checks in both directions.

## Questions and scoring

- **Every answerable question counts exactly once.** Standard lessons contain
  eight graded questions, and any adaptive bonus question increases the displayed
  total (for example, nine). There are no hidden "main" versus "practice" scores.
- The pass threshold is **80%, rounded up**: 7/8 for standard lessons, 8/9
  when adaptation adds a question. Both the introduction and any recovery
  review cards are unnumbered, ungraded instruction screens.
- The introduction shows the question total. The progress indicator and result
  screen use the same total. Failing results explain the pass requirement in all
  six interface languages.
- Meaning choice, audio-first listening choice, fill-the-gap, word-bank
  writing, reverse translation, word-bank dictation, a vocabulary question
  and the final choice each contribute to the lesson score.
  **Listening counts**: both the listening choice and the dictation are scored.
- The correct option is marked directly in each choice question. A missed
  word-bank question shows the expected sentence. The result screen lists each
  missed phrase with its translation.
- Speaking is a separate, unnumbered, ungraded **speech-only practice** screen,
  with no meaning choice. With consent, the page records the phrase and Aytim's
  Worker transcribes it (Azure for Uzbek, Whisper on Workers AI for the other
  languages). Supported browsers can provide speech recognition as a fallback.
  A check or cross shows whether the recognized text matches the target phrase.
  It is a textual match, not a phonetic pronunciation-quality assessment. See
  [speaking checks](speaking-checks.md).
- Without a usable voice (or when the learner reveals the prompt),
  the listening choice shows its transcript, which makes it a reading
  question, and the dictation shows the sentence's meaning in the base language,
  which makes it a writing question. Both still count, but neither can be answered
  by copying, and they are recorded as reading/recall evidence, not listening.
- Writing/dictation word banks are never one-word tap tasks: phrases with two or
  more target-language words are selected, and a meaningful choice task replaces
  a word bank when no such phrase exists. Writing uses the lesson's longest phrase
  (ties in lesson order); dictation uses the next one.
- Word banks add two extra words that must be left out, so the check button does not
  reveal the answer length. At Level 8+, extra tiles prioritize morphological minimal
  pairs (contrasting case endings, verb person/tense, prepositions, or determiners)
  from the same level before falling back to other lesson words. Tiles carry no
  punctuation, and the first word is shown in lowercase unless it is always
  capitalized (names, German nouns, formal *Sie*, English *I*). Writing, guided
  prompt-response tasks (`task: 'respond'` at Level 8+ in standalone Writing), and
  the meaning-based dictation fallback accept the reviewed orders in
  `dist/word-orders.mjs`. Audio dictation matches the recorded order.
- When the same phrase is tested twice in one lesson, a miss on either question
  keeps it due for review.
- An incorrect answer may add an unscored recovery card immediately after it,
  at most twice per lesson. Recovery and speaking practice cards do not alter
  the question denominator or lesson pass threshold.

## Progress storage

Each lesson stores its highest **percentage correct** (0–100) in `course.best`.
Optional `vocabProgress` stores item-level vocabulary metrics without
invalidating existing saved courses. The retired `transferBest` subscore is
no longer calculated, displayed, or stored when progress is normalized.
A score of at least 80% unlocks the next lesson. New attempts display the
correct/total score and pass outcome; unsuccessful attempts also show the
threshold for retrying. The result page no longer shows implementation details
about review cards or a separate two-phrase score. The personal best is stored
as a percentage to handle eight- and nine-question lessons fairly.

The next lesson unlocks sequentially on completion; an independently passed
`Daraja testi` (6 lesson items, 2 unseen transfer items from `dist/checkpoint-transfer.mjs`,
and 4 vocabulary items) unlocks the next level at 10/12 (80%, rounded up). Lesson and vocabulary
items retain their explicit level metadata. An interrupted lesson in the same tab,
whether reloaded or opened again from the home page or the path, resumes from its
saved seed, sequence signature and answers (`restoreLesson` in
`dist/app.mjs`), restarting cleanly whenever that lesson's activity sequence
changes (for example after a release or when its adaptive question changes)
while unaffected lessons continue to resume.

## Adaptation and limitations

Recent listening, recall or reading difficulties can add one extra scored
question from the lesson's curriculum. This changes both the denominator
and the rounded-up threshold, and it cannot silently alter the result.

Word-bank reconstruction is a constrained task with supplied tiles/audio;
it is not free-form writing, spontaneous speaking, or validated proficiency.

Audio quality depends on the browser/device. Speaking lesson transcript checks
send the recorded phrase to a recognizer through Aytim's Worker (Microsoft Azure or
Cloudflare Workers AI), falling back to the Web Speech API (SpeechRecognition or
webkitSpeechRecognition), which can call the browser's own service. Aytim does
not store speech recordings or transcript results. The separate speaking skill
practice retains optional local MediaRecorder playback. No reliable phonetic
pronunciation scoring or AI correction is claimed. Word-bank sentence building
is not free-form writing.

## Checks

Run `npm test` and `npm run deploy:check` when a Node environment is available.
Exercise a standard 8-question lesson and an adaptive 9-question lesson,
including a failed attempt at 6/8 or 7/9, a passed attempt at 7/8 or 8/9,
recovery cards, and loading a saved percentage score. Check RTL Arabic,
small screens, Aytim's speech check available/unavailable, browser speech
recognition supported/unsupported, microphone permission granted/denied, and missing browser voices. Verify Cloudflare's deployment follows the merged `main` commit.
