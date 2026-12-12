# Stage 4 curriculum

The Stage 4 catalog follows the approved map for Levels 1–10. Each level has five lessons, a six-language description, a grammar target, five to seven vocabulary groups, and at least two readings. The new lessons add 108 phrases with reading aids, dialogue exchanges, and reviewed word orders. The readings include a timetable, a fare table, a chat thread, voicemail and texts, a clinic intake dialogue, and a pharmacy leaflet with fictional directions.

`index.mjs` assembles the candidate from the existing catalog and the new content. `levels.mjs` records the approved order through Level 20. Each existing lesson keeps its original level and within-level position in `v1Level` and `v1Order`. The word and story records retain their original IDs and `v1Level`, including individual words moved into earlier groups. The revised Russian library gloss `продлевать срок возврата` keeps the due-date meaning explicit.

`register.mjs` records the register of the reused lessons. The lower-level dialogue review checked the form of address in each cue and response, including the familiar and polite exchanges in the same invitations lesson. The existing exercise instructions use polite address in Uzbek and Russian and familiar address in Turkish and German. The greetings and Arabic hosting examples keep their established register.

Run `node --test test/stage4-curriculum.test.mjs` for a rehearsal of all 50 lessons in all 30 directions, plus checkpoint, vocabulary, writing, reading-aid and legacy-ID checks. The rehearsal uses the app's exercise engine with the candidate catalog. Independent six-language editorial sign-off is pending.

Stage 5 completes Levels 11–20 and activates the new catalog, reading bands, bracketed placement, and progress migration together. The application continues to use the published eight-level catalog in Stage 4.

The vocabulary audit's remaining digital terms belong to `internet-and-devices` in Level 11. That lesson covers internet and Wi-Fi, passwords, chargers, batteries, computers and laptops, websites, email, apps, and online accounts. Rent and contracts belong to `renting-an-apartment` in Level 14.

[Approved plan](../../docs/phase-4-20-level-expansion-plan.md)
