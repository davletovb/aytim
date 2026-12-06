# Aytim Content Quality, Curriculum Gaps & Granular Numbered-Level Audit

> [!NOTE]
> **Review Document Only — No Implementation Code Modified Yet (Revision 3).**
> **Date:** 2026-12-05 · **Baseline:** `main` at commit `3f2f6de` · **Companion implementation plan:** [20-Level Curriculum & Exercise-Quality Implementation Plan](./phase-4-20-level-expansion-plan.md)

This audit evaluates the live catalog on `main` (**8 levels · 64 lessons · 384 lesson phrases · 75 word groups · 541 vocabulary words · 31 stories · 69 curated dialogues** across all **30 ordered directions** for Uzbek, English, Russian, Modern Standard Arabic, Turkish, and German).

---

## 1. Content Quality Analysis

### What Is Already Strong
- **Structural & Orthographic Integrity:** Zero missing locale fields across >9,500 localized strings, full 2026 Uzbek Latin orthography (`Ö, Ğ, Ş, Ç`) with dual-spelling input normalization in [`dist/uzbek-spelling.mjs`](../dist/uzbek-spelling.mjs), explicit Russian lexical stress via [`dist/russian-stress.mjs`](../dist/russian-stress.mjs), token-aligned Arabic Latin reading aids, and 237 reviewed alternative word orders in [`dist/word-orders.mjs`](../dist/word-orders.mjs).
- **Adult Pragmatic Realism:** Instead of artificial textbook sentences, lessons and stories model practical situations (rescheduling appointments, pharmacy queues, missed connections, delivery disputes, evaluating survey evidence).
- **Strong Recent Upgrades:** Curated dialogues in [`dist/dialogues.mjs`](../dist/dialogues.mjs) now cover all `64/64` lessons with pragmatically audited distractors; `word-intro` cards split cleanly at `<= 8` words per group in [`dist/lesson-flow.mjs`](../dist/lesson-flow.mjs#L49-L61); and [`dist/vocabulary-review.mjs`](../dist/vocabulary-review.mjs#L66-L98) enforces 5-way objective checks (forward/reverse choice + forward/reverse/listening match).

### Key Quality Weaknesses Found in the Live Catalog

#### 1. Surface-Cue Leakage ("Test-Wiseness") in MCQs & Vocabulary Review
Because [`makeQuestion`](../dist/engine.mjs#L70-L76) draws all 3 distractors strictly from the same 6-phrase lesson or 6–8 word group — and [`fillers`](../dist/vocabulary-review.mjs#L38-L43) in objective vocabulary review only separates `word-` IDs from phrase IDs — surface formatting often gives away the answer without reading comprehension:
- **Punctuation giveaway in 21 / 64 lessons (`20` in Turkish, plus 1 single-`!` lesson):** Twenty-one lessons (`greetings`, `colors` in `uz/en/ru/ar/de` — Turkish `colors-4` is also a question, `where-things-are`, `family`, `apartment`, `free-time`, `outdoors`, `home-chores`, `telling-time`, `cooking`, `changing-plans`, `opinions`, `compare`, `describing-people`, `instructions`, `formal-requests`, `apologising`, `decisions`, `feedback`, `meeting-summary`, `negotiating-priorities`) contain **exactly one question (`?` / `؟`)** among five statements, and `polite-requests` contains **exactly one `!`** (`polite-requests-3`). Simply pulling cross-lesson distractors inside a lesson would trade the punctuation giveaway for a **familiarity giveaway** (one just-previewed phrase vs. three unfamiliar sentences), so affected units need unit-scoped matching-punctuation distractors alongside unlocked-only cross-lesson pooling in practice.
- **Part-of-speech giveaway in 30 / 75 word groups (13 with a singleton POS) & in review rounds:** Groups such as `ordering`, `takeaway-words`, `appointments`, `booking-conditions`, `garden`, `repairs`, `formal-correspondence`, `learning-tools`, `delivery-words`, and `messaging` place **1 verb alongside 5–7 nouns** (while `body-and-rest` has 7 nouns + 1 adjective `tetik / refreshed`, and `plans-and-frequency` has 7 adverbs + 1 noun `die Freizeit`). The same mismatch occurs in Web and Telegram vocabulary review via [`createReviewRound`](../dist/vocabulary-review.mjs#L66-L81) (e.g., offering *to reply* alongside *workload*, *balance*, and *risk*). Across all six languages, morphology exposes the odd item out (`to …` in English, `-moq` in Uzbek, `-mak/-mek` in Turkish, `-ть` in Russian, capitalized `der/die/das` nouns vs. lowercase verb in German).

#### 2. Deterministic, Non-Pedagogical Gap Selection & Single-Word Lesson Gaps
In [`gapQuestion`](../dist/practice.mjs#L68-L69), the gapped token is chosen deterministically as the **longest character-length word** after token 0, and [`buildLessonActivities`](../dist/lesson-flow.mjs#L100) passes `phrases[2]` directly without [`gapCandidates`](../dist/practice.mjs#L35-L38):
- Replaying a phrase always blanks the exact same longest word (often a compound noun or transparent internationalism like `Telefonnummer` or `Sendungsverfolgung`) while skipping high-value verbs, prepositions, case-marked articles, and collocations.
- When `phrases[2]` in a lesson happens to be one of the 19 single-word translations (such as Uzbek `Keçirasiz.` or `Salom!`), blanking it leaves zero sentence context and zero capitalized distractors in `pool`.

#### 3. Cross-Language Register & Headword Asymmetries
- **Informal + formal collisions inside the same scene:** In `greetings` ([`dist/content.mjs`](../dist/content.mjs#L37-L53)), phrase 1 uses casual `Salom! / Привет! / Hallo!` while phrase 3 switches to formal `Qalaysiz? / Как у вас дела? / Wie geht es Ihnen? / Nasılsınız?`. In `hosting-meal-1` ([`dist/more-lessons.mjs`](../dist/more-lessons.mjs#L57)), `uz/ru/tr/de` use polite/plural `siz / вы / Sie` (`Kommen Sie am Sonntag zum Abendessen`), whereas Arabic `تعالَ` (`taʿāla`) uses singular masculine informal.
- **UI vs. Lesson register split & zero informal dialogue practice:** UI instructions address Turkish (`Selam ver…`) and German (`Begrüße jemanden…`) learners informally (`sen`/`du`), while Uzbek and Russian UI copy uses formal `siz`/`вы`. Conversely, **100% of lessons** force formal `siz / вы / Sie` even when speaking to family, close friends, or housemates (`family`, `free-time`, `home-chores`, `cooking`). Learners never practice everyday `sen` / `ты` / `du` verb forms.
- **Dictionary-style explanatory glosses & disambiguation hacks:**
  - `word-pronouns-5` (`they`) renders as `sie (sie sind)` in German ([`dist/lesson-words.mjs`](../dist/lesson-words.mjs#L184)) on vocabulary cards and matching boards; `you` (`sen / siz`, `du / Sie`, `أنتَ / أنتِ`) packs multiple grammatical persons onto one card without showing verb agreement.
  - `word-relatives-11` (`wife`) uses colloquial/traditional Turkish `hanım` ([`dist/lesson-words.mjs`](../dist/lesson-words.mjs#L33)) rather than neutral standard `eş`.
  - Several entries read like dictionary definitions rather than natural headwords: `floor of a building`, `line (of people)`, `die Rechnung im Restaurant`, `paket olarak alınan yemek`, `продлевать срок пользования книгой`.

#### 4. Shallow Reading Comprehension & 100% Native-Language Quizzes
- **85.3% literal detail lookup (`93 / 109` story questions):** Every single story question across Levels 1–5 (`57 / 57` across 17 stories) tests single-sentence factual recall (`detail`). Even at Levels 6–8 (`14` stories), 10 stories are 4–7 lines / `56–95` English words (`survey-decision` is 6 lines / `143` words, and the 3 extended readings are `145–210` words).
- **Zero target-language reading prompts:** Both [`readingQuestions`](../dist/practice.mjs#L210-L214) (`prompt: prompt[base], from: base, to: base`) and [`renderStory`](../src/telegram-stories.mjs#L82-L86) ask and answer **every** story quiz in the learner's `base` language — even at Level 8 — despite all 109 prompts and 327 choices already being translated into all 6 languages (though note those 109 prompts and 327 choices do not yet carry Arabic `romanization` or Russian stress metadata, which must be authored when upper-level quizzes switch to `target`).

#### 5. Hidden Grammar Scaffolding & Memorization-Bound Checkpoints
- **Dead-code alphabet & language notes:** [`alphabetSection`](../dist/app.mjs#L2332-L2354) and [`languageNotesSection`](../dist/app.mjs#L2357-L2366) are implemented (and `alphabet.mjs` is preloaded in [`dist/index.html`](../dist/index.html#L81)), yet [`renderVocabulary`](../dist/app.mjs#L2368-L2399) never calls either function — contradicting [`docs/curriculum.md`](./curriculum.md#L62-L66).
- **Arabic-only inline usage hints:** `94 / 384` phrases carry `usage.ar` addressee hints, while **`0 / 384`** phrases carry usage/formality/grammar micro-notes for `uz`, `en`, `ru`, `tr`, or `de`.
- **Zero unseen transfer items in lessons or checkpoints:** Every lesson previews all 6 phrases and tests those exact 6 strings; [`checkpointQuestions`](../dist/practice.mjs#L169-L191) re-samples only those 48 familiar level phrases, so `Daraja testi` never even samples whether learners can recombine taught words and grammar in an unseen sentence.

> [!IMPORTANT]
> Fixing MCQ and review cue leakage (3-way punctuation & English-verified POS homogeneity without introducing unfamiliar-phrase giveaways in lessons), multi-word curated gap-fills, and checkpoint transfer sampling will raise exercise quality across the **existing** 8 levels even before expanding the level count.

---

## 2. How to Improve Content Quality (Actionable Priorities)

1. **Eliminate MCQ & Review Cue Leakage Without Swapping in Familiarity Giveaways:**
   - Supply 6-language editorially reviewed unit-scoped distractors (`unit.distractors`) for the 22 single-`?` / single-`!` units so in-lesson MCQs match 3-way terminal punctuation (`?`/`؟`, `!`, other) in `to` without contrasting 1 previewed phrase against 3 unfamiliar sentences, and restrict cross-lesson pooling in practice to **already completed or earlier-level unlocked lessons**.
   - Classify vocabulary POS (`vocabShape`) using explicit `entry.pos` or English `'to '` infinitive + German `'der '|'die '|'das '` article checks (avoiding Turkish `-mak/-mek` false positives on nouns like `ekmek`, `yemek`, and `mercimek`), pooling across `group.words` → same-level `wordGroups` → **earlier unlocked levels** (`level < entry.level`, nearest first) in both [`makeQuestion`](../dist/engine.mjs#L70-L76) and [`fillers`](../dist/vocabulary-review.mjs#L38-L43).
2. **Upgrade Gap-Fill Authoring (`gapQuestion` & `lesson-flow`):**
   - Route lesson gap selection in [`dist/lesson-flow.mjs`](../dist/lesson-flow.mjs#L100) through [`gapCandidates`](../dist/practice.mjs#L35-L38) so single-word utterances like `Keçirasiz.` are never blanked into empty prompts, make curated `entry.gaps?.[target]` primary, and cascade distractor selection cleanly with a translation-MCQ fallback whenever `< 3` distinct distractors exist.
3. **Prepare Structured Grammar & Register Hints (Hidden Data Layer First):**
   - Build a dedicated hidden hints module (`dist/grammar-hints.mjs`) alongside [`dist/language-notes.mjs`](../dist/language-notes.mjs) storing 6-language level notes and phrase-level register/morphology explanations (`sen` vs. `siz`, `du` vs. `Sie`, case/suffix shifts) — keeping them hidden in UI while validated by tests until a clean UI surface is chosen.
4. **Graduated Reading Progression & Target-Language Paraphrase Questions:**
   - Replace weak single-line `detail` questions in place on existing upper-level 3-question stories (preserving `2/3` completion credit), and at the 20-level cutover transition upper-level reading quizzes to **paraphrased `target`-language questions** complete with Arabic `romanization` and Russian stress coverage.
5. **Sample Unseen Recombinations in Level Checkpoints (`Daraja testi`):**
   - Author checkpoint-only transfer sentences per level that recombine the level's taught vocabulary and grammar in fresh combinations. Keeping the existing `10/12` pass mark while including `2` unseen transfer items **samples transfer** within checkpoints and reduces pure phrase-shape memorization (requiring transfer items specifically to pass would be a separate grading-policy decision).
6. **Maintain the Six-Language Native Editorial Sign-Off Gate:**
   - Require independent 6-language native-speaker review (per [`docs/f03-translation-qa-2026-11-13.md`](./f03-translation-qa-2026-11-13.md) §5) on all newly authored phrases, unit distractors, words, alternative word orders, dialogue distractors, rewritten/new story questions, and checkpoint transfer sentences, alongside `numberWords` speech-normalization parity in [`dist/skill-lab.mjs`](../dist/skill-lab.mjs#L44-L51).

---

## 3. Content & Curriculum Gaps

### A. Lexical Gaps in the 541-Word Catalog
An automated audit of [`dist/words.mjs`](../dist/words.mjs), [`dist/more-words.mjs`](../dist/more-words.mjs), and [`dist/lesson-words.mjs`](../dist/lesson-words.mjs) reveals sharp imbalances:

| Category | Current State | Specific Missing High-Frequency Items |
| :--- | :--- | :--- |
| **Core Verbs** | Only **41 / 541** words (`7.6%`) are verbs (`L3` has 2, `L5` has 1, `L8` has 1) | `to go`, `to come`, `to eat`, `to drink`, `to buy`, `to pay`, `to give`, `to take`, `to see`, `to want`, `to need`, `to know`, `to think`, `to understand`, `to help`, `to work`, `to live`, `to sleep`, `to find`, `to lose`, `to meet`, `to send`, `to learn` |
| **Question Words** | **0 entries** | `who`, `what`, `where`, `when`, `why`, `how`, `which`, `how much / how many` |
| **Conversational Core** | **0 entries** | `yes`, `no`, `here`, `there`, `very`, `more`, `less`, `again`, `only`, `maybe`, `still / yet` |
| **Numbers, Prices & Dates** | Only `0–10, 15, 20, 30` + `1st–5th, last` | `11–14, 16–19`, `40–90`, `100`, `1,000`, `half / quarter`, currencies, dates |
| **Health & Medical Care** | `body-and-rest` (`8` words) has only **5 anatomical words** (`head, hand, foot, elbow, knee`, plus `sleep, break, refreshed`) + `ill` in `mood` | `doctor`, `dentist`, `medicine`, `pain`, `fever`, `cough`, `stomach`, `eye`, `ear`, `back`, `emergency`, `insurance` |
| **Food & Meals** | Missing staple produce & meal names (even ones used in stories like `carrot`!) | `breakfast`, `lunch`, `dinner`, `fruit`, `tomato`, `potato`, `carrot`, `banana`, `lemon`, `juice`, `beef`, `lamb` |
| **Countries, Languages & Identity** | **0 entries** | Major countries/regions, nationalities, language names, `country`, `city`, `village`, `profession` |
| **Transport & Urban Life** | Missing everyday city mobility | `car`, `taxi`, `metro / subway`, `bicycle`, `driver`, `traffic`, `crosswalk`, `parking` |
| **Digital Life & Everyday Admin** | Only `link, file, subject line, group chat` at L8 | `internet / Wi-Fi`, `password`, `charger`, `battery`, `computer / laptop`, `website`, `email`, `app`, `account`, `contract`, `rent` |

### B. Grammatical & Morphological Progression Gaps
- **No deliberate morphological spiral:** Sentences jump from present-tense statements at Levels 1–2 to passives (`bakery-1`), conditionals (`outdoors-6`, `compare-4`), pluperfects (`story-4`), and relative clauses (`messages-3`) without dedicated practice on **negation**, **plural formation** (crucial in Arabic broken plurals & German/Russian plurals), **past/future tense building**, **modal verbs** (`can / must / should / want`), or **case/suffix patterns** (Uzbek/Turkish agglutinative suffixes; Russian/German cases; Arabic `iḍāfa` and verb patterns).
- **Informal vs. Formal Register Blind Spot:** Learners are told `sen/ты/du` exists in `pronouns`, yet never encounter or build a single informal sentence across 64 lessons.
- **Zero Contrastive / Pair-Specific Guidance:** Uzbek↔Turkish learners get no notes on false friends or suffix differences; Russian/Uzbek/Turkish→English/German/Arabic learners get no targeted practice on definite/indefinite articles (`a/the`, `der/die/das`, `الـ`).

### C. Skill & Discourse Gaps
- **Listening:** 100% isolated single sentences — no short 2–4 turn dialogues, station/airport announcements, or voicemail messages where learners extract key details (time, platform, price, reason).
- **Productive Writing:** 100% full-sentence word-bank reordering — no morphological tile selection (choosing the right inflected form in context), guided prompt responses, or multi-sentence message assembly.
- **Reading Genres:** Almost exclusively third-person narrative vignettes — missing real-world functional genres (chat threads, public notices, schedules, product comparisons, workplace emails, two-perspective discussions).

---

## 4. Developing Granular Numbered Levels Beyond Level 8

Keeping **purely numbered levels (`Level 1, Level 2, … Level 20`)** — with **no** "Beginner / Intermediate / Advanced" buckets — fits Aytim's design philosophy in [`dist/journey.mjs`](../dist/journey.mjs) (`stepDescriptions` framed around *"You're practicing…"*). Numbered levels avoid the demoralizing "Intermediate plateau," give learners a crisp milestone every level, and avoid unvalidated CEFR labels.

### Critical Insight: Smooth Structural Jumps *and* Missing Everyday Domains
Average English phrase length rises steadily (`4.2, 5.5, 5.3, 6.0, 6.8, 8.3, 9.2, 9.4` words from Levels `1` to `8`), **but grammatical and domain jumps between Levels 5 and 8 are abrupt**:
- **Levels 1–5** focus on present/simple-modal survival errands in shops, cafés, town directions, and transit.
- **Levels 6–8** jump directly into past-perfect narrative sequencing (`story-4`), counterfactual conditionals (`compare-4`), formal business correspondence (`formal-requests`), and causal/statistical reasoning (*"The fact that the two occur together does not prove that one caused the other"*) — skipping everyday healthcare, casual friend-to-friend speech (`sen/ты/du`), housing/banking, digital troubleshooting, and cultural life.

```mermaid
flowchart LR
  subgraph S1["Foundations (Levels 1-5)"]
    L1["L1: First Contact & Origins"] --> L2["L2: Classroom, Objects & Core Verbs"]
    L2 --> L3["L3: Numbers, Prices, Time & Weather"] --> L4["L4: Family, Home & Casual Speech"]
    L4 --> L5["L5: Routines, Meals, Hobbies & Wellbeing"]
  end
  subgraph S2["Everyday Independence (Levels 6-10)"]
    L5 --> L6["L6: Markets, Produce & Cooking"]
    L6 --> L7["L7: Cafes, Meals & Dietary Needs"] --> L8["L8: Directions, Transport & Services"]
    L8 --> L9["L9: Plans, Calls & Invitations"] --> L10["L10: Health, Pharmacy & Emergencies"]
  end
  subgraph S3["Events, Travel & Community (Levels 11-15)"]
    L10 --> L11["L11: Shopping, Money & Digital Basics"]
    L11 --> L12["L12: Travel, Hotels & Disruptions"] --> L13["L13: Past Stories, Memories & Milestones"]
    L13 --> L14["L14: Housing, Repairs & Banking"] --> L15["L15: Community, Media, Culture & Study"]
  end
  subgraph S4["Professional & Analytical Mastery (Levels 16-20)"]
    L15 --> L16["L16: Opinions, Trade-offs & Instructions"]
    L16 --> L17["L17: Workplace Tasks & Formal Requests"] --> L18["L18: Meetings, Feedback & Troubleshooting"]
    L18 --> L19["L19: Evidence, Data, Risk & Negotiation"] --> L20["L20: Register Switching, Nuance & Synthesis"]
  end
```

*(Note: The group boxes above are curriculum-planning clusters for authors only — in the app UI, learners see a continuous numbered list `1-daraja` through `20-daraja` with each level's concrete "You're practicing…" summary.)*

### Rollout Comparison (`Append 9–16+` vs. `Re-Indexed 1–20`)

| Strategy | How It Works | Pros | Trade-offs |
| :--- | :--- | :--- | :--- |
| **Option A — Append-Only (`Levels 9–16+`)** | Keep Levels 1–8 topics in place and add Levels 9–16+ upward. | Zero `journey.level` migration needed for existing D1/browser users. | Leaves foundational gaps (`numbers`, `casual speech`, `health`) out of order or unaddressed at their natural difficulty. |
| **Option B — Re-Indexed 20-Level Granular Ladder (Selected)** | Unpack missing everyday themes into dedicated middle levels (`5 lessons/level = 100 lessons` total) so grammar and domain complexity rise smoothly from `L1` to `L20`, extending `L18–L20` into advanced nuance & synthesis. | Smooth progression from zero to advanced; resolves foundational lexical gaps natively at the exact level learners need them. | Requires a forward-compatible rollback release before cutover, versioned browser storage keys (`v3`), a `GET`/`PUT /api/progress` version guard, and earned-access preservation. |

---

## 5. Complete Codebase Readiness Checklist for Scaling (`8 → 20` Levels, `8 → 5` Lessons/Level)

1. **Forward-Compatible Validation, `PUT /api/progress` Guard & Versioned Browser Keys ([`dist/progress-data.mjs`](../dist/progress-data.mjs#L65-L117), [`dist/account-data.mjs`](../dist/account-data.mjs#L4-L28), [`src/worker.mjs`](../src/worker.mjs#L25-L77), [`dist/cloud-sync.mjs`](../dist/cloud-sync.mjs#L166-L183)):**
   - Ship a forward-compatible pre-cutover release (Stage 2) accepting `journey.level` and `skills[skill].tests` up to `20`, `vocabProgress` up to `5000`, and preserving `curriculumVersion`, `legacyUnlockedV1Level`, `legacy-checkpoint-1..8`, and `legacyTests` without migrating or capping saved `journey.level` downward in [`journeyFor`](../dist/journey.mjs#L46-L55) — making Stage 2 a safe rollback target.
   - At cutover (Stage 5), stamp `curriculumVersion: 2` in [`newCourse`](../dist/engine.mjs#L41-L43), migrate when `(course.curriculumVersion ?? 1) < 2`, bump browser storage keys to `aytim.progress.v3.*` (seeded non-destructively from `v2`), and guard `GET` and `PUT /api/progress` with `X-Aytim-Curriculum-Version: 2` (`409` without touching `progressEpoch`).
2. **Earned-Access Preservation Across Lessons, Luğat, Web/Telegram Review & Stories ([`dist/journey.mjs`](../dist/journey.mjs#L57-L124), [`dist/engine.mjs`](../dist/engine.mjs#L110-L114), [`src/telegram-bot.mjs`](../src/telegram-bot.mjs#L122-L132), [`src/telegram-review.mjs`](../src/telegram-review.mjs#L28-L38), [`src/telegram-stories.mjs`](../src/telegram-stories.mjs#L123-L170)):**
   - Preserve Luğat's lesson-by-lesson reveal on the active level in [`entryRevealed`](../dist/journey.mjs#L119-L124) while adding grandfathered access for completed/unlocked v1 items (`(v1Level, v1Order)`), and normalize D1 state on read in [`startGradedReview`](../src/telegram-review.mjs#L226) and [`stateOf`](../src/telegram-bot.mjs#L122-L126) using the same `reviewEntryPermitted` predicate at both review start and [`saveCompletedReview`](../src/telegram-review.mjs#L295-L297).
3. **5-Lesson-Per-Level Exercise & Checkpoint Guards ([`dist/practice.mjs`](../dist/practice.mjs#L169-L191), [`dist/skill-lab.mjs`](../dist/skill-lab.mjs#L23-L37)):**
   - Guard [`checkpointQuestions`](../dist/practice.mjs#L172-L186) top-up slots `5..7` with `gapCandidates` and `writingPhrases`.
   - Sample randomly across all reviewed multi-word `writingPhrases` in [`createSkillRound`](../dist/skill-lab.mjs#L29-L31), and derive the open-ended speaking onset level from `units.find(u => u.id === 'directions').level`.
4. **Level Descriptions, Explicit Word IDs, Tones, Story Metadata & Telegram Copy ([`dist/journey.mjs`](../dist/journey.mjs#L8-L33), [`dist/catalog.mjs`](../dist/catalog.mjs#L12-L18), [`dist/words.mjs`](../dist/words.mjs#L5-L8), [`dist/extended-stories.mjs`](../dist/extended-stories.mjs#L426-L431), [`src/telegram-copy.mjs`](../src/telegram-copy.mjs#L33)):**
   - Author 20 six-language `stepDescriptions`, preserve explicit `entry.id ??= ...` on relocated vocabulary entries, switch `catalog.mjs` tones to modulo indexing, attach explicit `kind` tags in `extended-stories.mjs`, and update Telegram's `{level}/8` status copy to `{level}/{total}`.
5. **Adaptive Placement & Path UX ([`dist/journey.mjs`](../dist/journey.mjs#L149-L187), [`dist/practice.mjs`](../dist/practice.mjs#L155-L159), [`dist/copy.mjs`](../dist/copy.mjs#L37)):**
   - Replace the `2 × maxLevel` (`40`-question) linear scan and hardcoded *"16 questions"* copy with a bracketed 2-stage placement (`<= 14` questions without a slip, `<= 15` with a 1-slip tie-breaker), and auto-collapse completed earlier levels in the path UI.
