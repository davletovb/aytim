# Curriculum catalog

Aytim has eight numbered learning levels for all 30 directions between Uzbek,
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

The November 2026 expansion adds 16 lessons (96 phrases), 128 vocabulary entries,
eight stories with 32 comprehension questions, and a repeatable 12-question test
at every level, followed by 52 foundational Level 1–4 vocabulary entries (pronouns,
object adjectives, personal items, expanded relatives, months, seasons, plans and
frequency, and ordinals; with `weather` aligned to Level 2 `outdoors`). The complete
catalog now contains 64 lessons, 384 lesson phrases, 541 vocabulary entries across
75 word groups, and 31 stories.

Vocabulary is taught no later than two levels after the lessons that use it:
everyday school words, pronouns, basic feelings, weather and basic linking words
(and, or, but, because, also) sit at Levels 1–2, while Levels 6–8 teach
level-appropriate emotions, linking phrases and work vocabulary. No two entries at
the same level share an answer in any language, every topic word group in
`dist/lesson-words.mjs` stays globally unique across all six languages, every word
group holds at least five entries for matching practice, and no lesson phrase is
repeated. `npm test` checks these rules.

| Level | New lessons | New vocabulary themes | New story |
| --- | --- | --- | --- |
| 1 | Please and thank you; My belongings | Everyday objects; Positions (plus In class) | The red notebook |
| 2 | Chores at home; How do you feel? | Household chores; Body and rest (plus Mood and wellbeing, Basic linking words) | A quiet evening |
| 3 | Asking about food; Having guests for dinner | Ingredients; At the table | Dinner together |
| 4 | Services in town; Changing plans | Public services; Scheduling | A new meeting time |
| 5 | Getting help at the airport; Travel choices | Airport; Booking conditions | The missing suitcase |
| 6 | Memories and change; Reporting news | Memory and change; News and sources | The street in an old photo |
| 7 | Making a formal request; Improving how you learn | Formal correspondence; Learning tools | A clear request |
| 8 | Evaluating evidence; Negotiating priorities | Evidence and reasoning; Negotiation | A decision after a survey |

Every level has eight lessons. The eighth of each comes from
`dist/extra-lessons.mjs`, added so that a level holds forty-eight phrases rather
than forty-two: positions, telling the time, food to go, finding a room in a
building, paying, describing people, apologizing, and giving a short update.
Other catalog modules are `dist/more-lessons.mjs`,
`dist/more-words.mjs`, and `dist/more-stories.mjs`; `dist/catalog.mjs` supplies their
data factories. Every lesson, vocabulary group, word, phrase, and story has one explicit numbered
level. `dist/journey.mjs` groups them by level without maintaining a separate
legacy vocabulary-level mapping. All existing lesson IDs remain unchanged.
Arabic phrases, words, and story lines include Latin-script reading aids,
written by hand because the script leaves short vowels out. A hyphen can separate
adjacent consonants that look like a single sound in Latin script, as in
`as-hal` (أسهل). Final case vowels can be omitted at a pause. Russian gets the
same help without stored data: `dist/reading-aid.mjs` romanizes it letter for
letter (BGN/PCGN) and marks lexical stress using `dist/russian-stress.mjs`. Both appear
under the text, on word-bank tiles and on gap options, and **Settings** turns
them off. The alphabet primer in `dist/alphabet.mjs`, language reference notes
in `dist/language-notes.mjs`, and curriculum grammar hints in
`dist/grammar-hints.mjs` are hidden in the app. The curriculum hints describe
the planned 20 levels and selected lesson phrases in all six interface
languages. Guidance for all 30 ordered language pairs is written in the
learner's base language.

Level tests are available immediately at the learner's current unlocked level,
including before completing any lessons. A score of 10/12 or better (80%, rounded
up, the same standard as a lesson) unlocks the next level directly. Lessons still unlock sequentially, and learners can follow
that guided route and then pass the test; completion of lessons alone does not
advance a level. Earlier levels remain available to revisit. Users may optionally take an
onboarding placement assessment of up to 16 questions (two questions per level, drawn from
any two of its lessons) to start at a higher level. A level is passed with both
answers right; one slip in the whole assessment is forgiven if the next level is
then answered perfectly. The assessment stops as soon as later answers could no
longer change the result (`placementSettled` in `dist/journey.mjs`), so a beginner
answers only a few questions. A placed learner can access every lower level. Placement
is a separate operation and does not fabricate completed lesson scores.

Levels 4 and 7 include the seven-line stories `pharmacy-queue` and
`mistake-notebook`, each with four questions and a pass mark of three. Three
extended readings at Levels 6–8 bring the catalog to 31 stories. They are also
available in Telegram chat with one comprehension question per reading.

The beginner numbers lesson opens with a complete spoken phone number for
practice. Its vocabulary includes zero, fifteen, and thirty.

Each level's vocabulary is also shared out over its eight lessons, so the guided
route teaches every word before the level test asks about it. See
[mixed-lesson details](mixed-lessons.md).

Vocabulary (including phrasebook search, filters, and review), stories, and all
practice generators only access content at or below the learner's unlocked level.
Luğat contains no locked-word previews or future-level word counts. On the
learner's current level it shows a lesson's words and phrases once that lesson is
finished, or once the learner has met them on a word card, in practice or in a
test (`entryRevealed` in `dist/journey.mjs`); earlier levels show everything. The
level test and practice still draw on the whole level. Access is
per language-pair and is retained in the existing browser/D1 progress format.

Home and the learning path show eight lessons
followed by the level test on one connected route: four stops per row on wider
cards, a vertical trail on narrow cards. Test stops use an amber rounded square
and flag, turning green with a check after passing. Lesson counts still exclude
the test, whose best score is displayed on its own stop.

Each test samples all eight lessons, with eight
phrase questions and four words from distinct groups. Phrase questions are four
translation choices, two missing-word choices and two sentence-building word banks
(the lesson's writing sentence, with extra tiles); no keyboard typing is required.
Passing requires ten of twelve correct answers. Best scores
are stored per language pair in `practiceBest['checkpoint-N']`, using the existing
browser and D1 save format. Incorrect items enter spaced repetition. Passing a checkpoint unlocks the next
level without manufacturing lesson completion scores. A failed checkpoint
retains the current level. Passing the final Level 8 checkpoint completes the path.

New story quizzes have four questions and require three correct answers for reading
completion. Original three-question stories still require two. Wrong options are
plausible and drawn from the story, and option length does not reveal the answer:
in every language no length position (longest, middle, shortest) is right in more
than 55% of questions, and within each level the longest option is right in at most
60% (about a third in practice), which `npm test` checks. Arabic questions end with
the Arabic question mark (؟). Story cards show
their level; the existing guided flow continues to recommend reading adaptively.

Each of the 64 lessons in **Darslar** now runs a unified mixed-skill activity
sequence. Eight scored questions, including listening and word-bank writing,
determine lesson completion (at least seven correct). Introductions, speaking and
mistake-recovery cards are unscored. The lesson can be completed without a device
voice or microphone: listening falls back to the transcript or the sentence's meaning. Task contexts use each lesson's existing translated phrases and
descriptions for all 30 language directions. Extra formative practice is added
when recent skill observations indicate difficulty. The standalone 12-question
level test needs 10/12 and still bypasses incomplete lessons when passed;
keyboard-based spelling questions have been replaced by selectable answers and word banks.

See [mixed-lesson details](mixed-lessons.md) for scoring and fallbacks.

In **Maşqlar**, listening, writing, speaking, translation, vocabulary, gap
selection, listening comprehension, matching and the level checkpoint all appear
in one unified grid. Each skill card offers practice and a diagnostic check,
without altering checkpoint-based level advancement. The old keyboard-based
Imlo testi was removed because a separate selectable missing-word exercise
already exists. Standalone writing builds sentences from word tiles; higher
levels can include original spoken responses. Listening uses device speech
synthesis, so answers without usable audio are unscored, and speaking is
self-reviewed.
The limitations and the optional saved `skills` progress format are specified in
[the skills document](skills.md).

Run `npm test` to validate catalog completeness and exercise generation across all
30 directions and eight levels, alongside the Worker and D1 integration tests.
`npm run deploy:check` verifies the Cloudflare deployment bundle without publishing.
