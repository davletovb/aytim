# Aytim Content Quality, Curriculum Gaps & Granular Numbered-Level Audit

> [!NOTE]
> **Review Document Only — No Implementation Code Modified Yet.**
> **Date:** 2026-12-05 · **Baseline:** `main` at commit `3f2f6de` · **Companion implementation plan:** [Phase 4: Exercise Quality Fixes & Re-Indexed 20-Level Plan](./phase-4-20-level-expansion-plan.md)

This audit evaluates the live catalog on `main` (**8 levels · 64 lessons · 384 lesson phrases · 75 word groups · 541 vocabulary words · 31 stories · 69 curated dialogues** across all **30 ordered directions** for Uzbek, English, Russian, Modern Standard Arabic, Turkish, and German).

---

## 1. Content Quality Analysis

### What Is Already Strong
- **Structural & Orthographic Integrity:** Zero missing locale fields across >9,500 localized strings, full 2026 Uzbek Latin orthography (`Ö, Ğ, Ş, Ç`) with dual-spelling input normalization in [`dist/uzbek-spelling.mjs`](../dist/uzbek-spelling.mjs), explicit Russian lexical stress via [`dist/russian-stress.mjs`](../dist/russian-stress.mjs), token-aligned Arabic Latin reading aids, and 237 reviewed alternative word orders in [`dist/word-orders.mjs`](../dist/word-orders.mjs).
- **Adult Pragmatic Realism:** Instead of artificial textbook sentences, lessons and stories model practical situations (rescheduling appointments, pharmacy queues, missed connections, delivery disputes, evaluating survey evidence).
- **Strong Recent Upgrades:** Curated dialogues in [`dist/dialogues.mjs`](../dist/dialogues.mjs) now cover all `64/64` lessons with pragmatically audited distractors; `word-intro` cards split cleanly at `<= 8` words per group in [`dist/lesson-flow.mjs`](../dist/lesson-flow.mjs#L49-L61); and [`dist/vocabulary-review.mjs`](../dist/vocabulary-review.mjs#L66-L98) enforces 5-way objective checks (forward/reverse choice + forward/reverse/listening match).

### Key Quality Weaknesses Found in the Live Catalog

#### 1. Surface-Cue Leakage ("Test-Wiseness") in MCQs
Because [`makeQuestion`](../dist/engine.mjs#L70-L76) draws all 3 distractors strictly from the same 6-phrase lesson or 6–8 word group, surface formatting often gives away the answer without reading comprehension:
- **Punctuation giveaway in 21 / 64 lessons (33%):** Twenty-one lessons (`greetings`, `colors`, `where-things-are`, `family`, `apartment`, `free-time`, `outdoors`, `home-chores`, `telling-time`, `cooking`, `changing-plans`, `opinions`, `compare`, `describing-people`, `instructions`, `formal-requests`, `apologising`, `decisions`, `feedback`, `meeting-summary`, `negotiating-priorities`) contain **exactly one question (`?` / `؟`)** among five statements (and `polite-requests` has **one `!`**). Whenever that item is tested in forward or reverse translation, it is the **only** choice with `?` — and when it appears as a distractor for a statement, learners eliminate it immediately.
- **Part-of-speech giveaway in 30 / 75 word groups (13 with a singleton POS):** Groups such as `ordering`, `takeaway-words`, `appointments`, `booking-conditions`, `garden`, `repairs`, `formal-correspondence`, `learning-tools`, `delivery-words`, and `messaging` place **1 verb alongside 5–7 nouns** (while `body-and-rest` has 7 nouns + 1 adjective `tetik / refreshed`, and `plans-and-frequency` has 7 adverbs + 1 noun `die Freizeit`). Across all six languages, morphology instantly exposes the odd item out (`to …` in English, `-moq` in Uzbek, `-mak/-mek` in Turkish, `-ть` in Russian, capitalized `der/die/das` nouns vs. lowercase verb in German).

#### 2. Deterministic, Non-Pedagogical Gap Selection
In [`gapQuestion`](../dist/practice.mjs#L68-L69), the gapped token is chosen deterministically as the **longest character-length word** after token 0:
- Replaying a phrase always blanks the exact same longest word (often a compound noun or transparent internationalism like `Telefonnummer` or `Sendungsverfolgung`) while skipping high-value verbs, prepositions, case-marked articles, and collocations.
- Distractors are pulled from arbitrary tokens in the lesson's other 5 phrases without matching part of speech or grammatical slot, so 2–3 choices are often syntactically impossible.

#### 3. Cross-Language Register & Headword Asymmetries
- **Informal + formal collisions inside the same scene:** In `greetings` ([`dist/content.mjs`](../dist/content.mjs#L37-L53)), phrase 1 uses casual `Salom! / Привет! / Hallo!` while phrase 3 switches to formal `Qalaysiz? / Как у вас дела? / Wie geht es Ihnen? / Nasılsınız?`. In `hosting-meal-1` ([`dist/more-lessons.mjs`](../dist/more-lessons.mjs#L57)), `uz/ru/tr/de` use polite/plural `siz / вы / Sie` (`Kommen Sie am Sonntag zum Abendessen`), whereas Arabic `تعالَ` (`taʿāla`) uses singular masculine informal.
- **UI vs. Lesson register split & zero informal dialogue practice:** UI instructions address Turkish (`Selam ver…`) and German (`Begrüße jemanden…`) learners informally (`sen`/`du`), while Uzbek and Russian UI copy uses formal `siz`/`вы`. Conversely, **100% of lessons** force formal `siz / вы / Sie` even when speaking to family, close friends, or housemates (`family`, `free-time`, `home-chores`, `cooking`). Learners never practice everyday `sen` / `ты` / `du` verb forms.
- **Dictionary-style explanatory glosses & disambiguation hacks:**
  - `word-pronouns-5` (`they`) renders as `sie (sie sind)` in German ([`dist/lesson-words.mjs`](../dist/lesson-words.mjs#L184)) on vocabulary cards and matching boards; `you` (`sen / siz`, `du / Sie`, `أنتَ / أنتِ`) packs multiple grammatical persons onto one card without showing verb agreement.
  - `word-relatives-11` (`wife`) uses colloquial/traditional Turkish `hanım` ([`dist/lesson-words.mjs`](../dist/lesson-words.mjs#L33)) rather than neutral standard `eş`.
  - Several entries read like dictionary definitions rather than natural headwords: `floor of a building`, `line (of people)`, `die Rechnung im Restaurant`, `paket olarak alınan yemek`, `продлевать срок пользования книгой`.

#### 4. Shallow Reading Comprehension & 100% Native-Language Quizzes
- **85.3% literal detail lookup (`93 / 109` story questions):** Every single story question across Levels 1–5 (`47 / 47`) tests single-sentence factual recall (`detail`). Even at Levels 6–8, 11 of the 14 stories remain 4–7 lines long (56–95 words).
- **Zero target-language reading prompts:** Both [`readingQuestions`](../dist/practice.mjs#L210-L214) (`prompt: prompt[base], from: base, to: base`) and [`renderStory`](../src/telegram-stories.mjs#L82-L86) ask and answer **every** story quiz in the learner's `base` language — even at Level 8 — despite all 109 prompts and 327 choices already being translated into all 6 languages.

#### 5. Hidden Grammar Scaffolding & Memorization-Bound Assessment
- **Dead-code alphabet & language notes:** [`alphabetSection`](../dist/app.mjs#L2332-L2354) and [`languageNotesSection`](../dist/app.mjs#L2357-L2366) are implemented (and `alphabet.mjs` is preloaded in [`dist/index.html`](../dist/index.html#L81)), yet [`renderVocabulary`](../dist/app.mjs#L2368-L2399) never calls either function — contradicting [`docs/curriculum.md`](./curriculum.md#L62-L66).
- **Arabic-only inline usage hints:** `94 / 384` phrases carry `usage.ar` addressee hints, while **`0 / 384`** phrases carry usage/formality/grammar micro-notes for `uz`, `en`, `ru`, `tr`, or `de`.
- **Zero unseen transfer in lessons or checkpoints:** Every lesson previews all 6 phrases and tests those exact 6 strings; [`checkpointQuestions`](../dist/practice.mjs#L169-L191) re-samples those exact 48 level phrases, allowing learners to pass `Daraja testi` via sentence-shape recognition rather than recombining words and grammar.

> [!IMPORTANT]
> Fixing MCQ cue leakage (punctuation & POS homogeneity), randomized/targeted gap-fills, and unseen checkpoint transfer will raise real learning gains across the **existing** 8 levels even before adding a single new level.

---

## 2. How to Improve Content Quality (Actionable Priorities)

1. **Eliminate MCQ Cue Leakage (Catalog + Question Builder):**
   - Ensure every lesson has either `0` or `>= 3` questions (`?`), or allow [`makeQuestion`](../dist/engine.mjs#L70-L76) to draw same-sentence-type distractors (question vs. statement) from sibling lessons in the same level when a unit has `< 4` questions.
   - Make vocabulary MCQ distractors **POS-matched** across the level's word pool (verbs compete against verbs, nouns with articles against nouns with articles, adjectives against adjectives) while keeping thematic `wordGroups` intact for lesson intros and matching boards.
2. **Upgrade Gap-Fill Authoring (`gapQuestion`):**
   - Support an optional curated `gaps` array per phrase (or POS-aware candidate selection) targeting **pedagogical pivots**: conjugated verbs, case endings/prepositions (`в/на`, `mit/nach/zu`, `-da/-ga/-ni`), connectors, and collocations — plus plausible morphological/lexical distractors (e.g., `bin / bist / ist` or `am / im / um` in German).
3. **Prepare Structured Grammar & Register Hints (Hidden Data Layer First):**
   - Build a dedicated hidden hints module (`dist/grammar-hints.mjs`) alongside [`dist/language-notes.mjs`](../dist/language-notes.mjs) storing 6-language level notes and phrase-level register/morphology explanations (`sen` vs. `siz`, `du` vs. `Sie`, case/suffix shifts) — keeping them hidden in UI while validated by tests until a clean UI surface is chosen.
4. **Graduated Reading Progression & Target-Language Paraphrase Questions:**
   - Complete the pending reading-depth pass: add cause-effect and inference questions starting at middle levels, expand short 4-line upper-level stories (`team`, `meeting-notes`, `leaking-tap`, `rain-barrel`), and transition upper levels from `base`-language questions to **paraphrased `target`-language questions** (using synonyms rather than verbatim text lifting).
5. **Unseen Recombination Pool for Level Checkpoints (`Daraja testi`):**
   - Author checkpoint-only transfer sentences per level that recombine the level's taught vocabulary and grammar in fresh combinations (swapping subjects, times, quantities, or locations). Passing a level test then proves genuine comprehension and sentence building rather than memorized phrase recognition.
6. **Complete Native Editorial & Audio/Number Polish:**
   - Standardize register tags (`formal` vs. `informal`) per lesson scene; replace explanatory glosses (`sie (sie sind)`, Turkish `hanım` → `eş`, `floor of a building` → natural headwords); and align [`numberWords`](../dist/skill-lab.mjs#L44-L51) across `uz`, `ar`, and `tr` for teens and compound numbers in speech matching.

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
| **Health & Medical Care** | Only 6 body/rest words (`head, hand, foot, elbow, knee`) + `ill` | `doctor`, `dentist`, `medicine`, `pain`, `fever`, `cough`, `stomach`, `eye`, `ear`, `back`, `emergency`, `insurance` |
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

### Critical Insight: Smooth the Mid-Course Slope *and* Raise the Ceiling
Right now, the 8-level ladder has a **steep mid-course cliff**:
- **Levels 1–4** average `4.2 → 6.0` English words/phrase (survival & basic town errands).
- **Levels 6–8** jump abruptly to `8.3 → 9.4` words/phrase — counterfactual conditionals, past perfect, and causal/statistical reasoning (*"The fact that the two occur together does not prove that one caused the other"*) — skipping over everyday health, social friendships (`sen/ты/du`), housing/banking, digital troubleshooting, school/study, and cultural life.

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
| **Option A — Append-Only (`Levels 9–16+`)** | Keep Levels 1–8 topics in place and add Levels 9–16+ upward. | Zero `journey.level` or `checkpoint-N` migration needed for existing D1/browser users. | Leaves the L5→L8 complexity jump steeper than L9–L11 and cannot place foundational gaps (`numbers`, `casual speech`, `health`) at their natural difficulty. |
| **Option B — Re-Indexed 20-Level Granular Ladder (Selected)** | Unpack missing everyday themes into dedicated middle levels (`5 lessons/level = 100 lessons` total) so complexity rises smoothly from `L1` to `L20`, extending `L18–L20` into advanced nuance & synthesis. | Genuinely smooth progression from zero to advanced; resolves foundational lexical gaps natively at the exact level learners need them. | Requires a one-time idempotent `v1 → v2` progress migration in [`dist/progress-data.mjs`](../dist/progress-data.mjs) remapping `journey.level` & `checkpoint-N` while keeping 100% of `unit.id`, `word.id`, and `story.id` scores intact. |

---

## 5. Codebase Readiness Checklist Before Scaling Beyond 8 Levels

[`dist/journey.mjs`](../dist/journey.mjs#L23-L41) already derives `maxLevel = path.length` dynamically, **but five places currently hardcode `8` (or `16`) and must be updated as part of the expansion**:

1. **Save & Worker State Validation ([`dist/progress-data.mjs`](../dist/progress-data.mjs#L65-L106)):**
   - Lines 81 & 89: `if (!/^[1-8]$/.test(level))` and dictionary cap `8` on `skills[skill].tests` reject Level 9+.
   - Line 105: `level: number(journey.level, 1, 8)` rejects cloud sync and local import once a learner unlocks Level 9+.
   - Line 65: `vocabProgress` dictionary cap is `1000` (`541` words already exist at 8 levels; raise to `5000`).
2. **Catalog Tone Lookup ([`dist/catalog.mjs`](../dist/catalog.mjs#L12)):**
   - `['mint', 'sky', 'peach', 'lilac', 'sand', 'rose', 'sky', 'lilac'][level - 1]` returns `undefined` for `level >= 9`. Use modulo indexing `tones[(level - 1) % tones.length]`.
3. **Placement Test Length & Copy ([`dist/journey.mjs`](../dist/journey.mjs#L149-L187), [`dist/practice.mjs`](../dist/practice.mjs#L155-L159), [`dist/copy.mjs`](../dist/copy.mjs#L37)):**
   - Linear 2-questions-per-level placement grows to 40 questions at 20 levels, and `copy.mjs:37` hardcodes *"16 questions"*. Switch to an **adaptive stepping placement** (`<= 12–14` questions) with dynamic copy.
4. **Extended Story Metadata Assignment & Telegram Copy ([`dist/extended-stories.mjs`](../dist/extended-stories.mjs#L426-L431), [`src/telegram-copy.mjs`](../src/telegram-copy.mjs#L33)):**
   - Replace `story.level === 6 / 7 / else` ternaries with explicit per-question `kind` tags, and change Telegram's hardcoded `{level}/8` status string to `{level}/{total}`.
5. **Path Navigation UX on Mobile:**
   - Keep the flat numbered list (`Level 1 … Level 20`) with zero coarse tier labels and auto-collapse completed earlier levels.
