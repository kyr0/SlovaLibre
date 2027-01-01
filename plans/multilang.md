# Teach German and English too

Status: step 1 is done, and step 7 except for the last item. Written on 2027-01-01 against commit `9f8f85a`.

## Goal

SlovaLibre teaches Russian to people who speak German or English. It shall also teach German and English to people who speak Russian. The learner picks two languages: the one to learn and the one for translations. Letters, rules, numbers, clock, prices, vocabulary, exercises, dialogues, tests, tutors, voices and speech recognition follow that choice.

The structure must also carry 20 more languages later. Adding one means adding files, not changing code.

The Russian course and everything a learner has stored for it stay as they are.

## Decisions for you

Each open one has a recommendation, so a plain "yes" is enough.

| # | Question | Recommendation |
| --- | --- | --- |
| 1 | Which pairs come first? | Russian speakers learn German and English. German for English speakers and the reverse come later. The dialogues would already fit, but all explanations would need another language. The structure allows every pair. |
| 2 | Which course first? | German. You can judge its texts yourself. English follows with the same code. |
| 3 | Which English? | American. The current translations already say "Mom" and "neighbor". |
| 4 | Names of the new tutors? | Decided: Marie and Michi for German, Mary and Max for English. |
| 5 | Who makes the new characters? | I build them in Blender from the free base model of Masha and Maxim and show you pictures first. If you have models of your own, they need the format described in step 7. |
| 6 | May I download two dictionaries? | Yes: WikDict German-Russian (18 MB) and English-Russian (22 MB), CC BY-SA. They give the meanings under words that have no card. |

## What the code looked like before step 1

- VERIFIED: Every phrase already has three fields, `ru`, `en` and `de` (`src/learning/scene.ts:Phrase`). All 136 dialogues with 816 lines exist in all three languages. Only their direction is fixed.
- VERIFIED: "Russian" is written into the logic. About 120 places read `.ru`, 25 lines look for Cyrillic letters, and more than 100 lines name the language `"ru"`.
- VERIFIED: The interface calls `t(en, de)` 443 times with 362 different texts, 26 of them with values inside. There is no Russian interface. With 23 languages each call would need 23 arguments, and every visitor would load all of them.
- VERIFIED: The vocabulary cannot simply be turned around. Its 2,001 cards are Russian word forms. Turned around, 360 of them share only 170 German texts, and 582 of the 1,249 German word forms in the dialogues have no card. English is similar: 393 cards share 176 texts, and 464 of 1,071 forms have none.
- VERIFIED: The pictures hold no text, so all 2,116 word pictures and 141 scenes fit every course.
- VERIFIED: Worksheets (133 with 479 tasks), rules, letters and tests explain Russian grammar. They must be written anew. The code that draws and checks them can stay.
- VERIFIED: Voices for all three languages exist for a woman and a man. `src/local/speech.ts` picks them by tutor, but it assumes that the main voice is Russian.
- VERIFIED: Speech recognition takes the language as an option (`src/local/asr.ts:Recognizer`). Only the default is Russian.
- VERIFIED: The chat model speaks English and German, but not Russian. A short test with LFM2.5-350M gave usable answers in both, without the translator of the browser. With an instruction in English, six of seven German answers fitted and one only repeated the greeting. With an instruction in German, two more were odd. So chat in these courses gets simpler than in Russian. Only the translation under a message still needs the browser.
- VERIFIED: `src/local-data.ts` runs as a worker and imports all phrases to check card names. A worker cannot read localStorage, so it could not know the chosen course.

## The central idea: one course per page load

The page reads the chosen course once, at the start. Everything else is derived from it as today. Changing the learning language stores the choice and reloads the page. Changing the translation language needs no reload. The page fetches one small file, about 30 KB.

```mermaid
flowchart LR
  choice["Language dialog"] -->|stores and reloads| chosen["courses/chosen.ts"]
  chosen -->|loads one| ru["courses/ru"]
  chosen --> de["courses/de"]
  chosen --> en["courses/en"]
  shared["136 dialogues, pictures"] --> content["learning/content.ts"]
  chosen --> content
  content --> views["Views, workbook, tests"]
  lang["Files of the translation language"] --> content
  lang --> views
  chosen --> tutors["Tutors and voices"]
  tutors --> speech["Speech output"]
  chosen --> asr["Speech recognition"]
```

| Design | For | Against |
| --- | --- | --- |
| Reload (chosen) | 25 modules use lists that are built when the page loads. They keep working unchanged. No state of the old course can leak into the new one. | The page starts anew, about as fast as today. An open chat is lost, but it was in another language. |
| Switch while running | No reload. | All these lists become functions, and more than 60 state fields need a reset. One forgotten field mixes two languages. |

VERIFIED: A test with Bun 1.5.0 built a page that awaits `import()` of the chosen course. The browser loaded only that course, and all constants worked. The texts of three courses therefore do not triple the download.

## Many languages

One rule keeps the work and the download small: every language has files of its own, and the page loads only the two that the learner chose.

| Text | Today | Then |
| --- | --- | --- |
| Interface | `t("Level", "Niveau")` | `t("Level")`, with `src/i18n/de.ts`, `ru.ts` and so on |
| Dialogues | one row with three languages | one file per language with the same line names. It is the text to learn in one course and the translation in another. |
| Words | card with three languages | card in the course, meanings in one file per translation language |
| Rules and exercises | `say(en, de)`, 944 times | instructions in one file per course and translation language |

VERIFIED: All phrases of the Russian course take about 20 KB per language when compressed, the interface about 9 KB before compression. A visitor therefore loads the same amount with 3 or with 23 languages.

**English is the key.** The views stay readable, and `t("{name} is speaking…", { name })` fills in values. VERIFIED: Only four English texts have two different German ones, such as "Continue". They get one wording or a note in the key. For German and Russian, TypeScript refuses to build when a text is missing. A later language may be incomplete and shows English in the gaps. A test reports how much is missing.

**Phrases have one text and one meaning.** `Phrase` loses its fields `ru`, `en` and `de`. `phrase.text` is what the learner studies, and `meaning(phrase)` looks up the chosen translation by name.

**Explanations mark the words to learn.** Today the app finds Russian words in an explanation by their letters, to read them with the right voice. German and English share an alphabet, so this fails for them. The marks make every pair possible.

### defuss-i18n

Recommendation: use its core, `defuss-i18n/core`, but not its HTML templates.

| Need with many languages | What the core offers |
| --- | --- |
| Load one language on demand | `loadLocale`. VERIFIED: Of two quick choices only the last one counts. |
| Plural forms | `plural`. VERIFIED: It gives three forms in Russian and four in Arabic for the tested numbers. |
| Arabic or Hebrew from right to left | `direction` |
| "de-AT" should find German | `resolveLocale`, with fallbacks |
| Numbers and dates | `formatNumber`, `formatDate` |

VERIFIED: The core works beside our versions of defuss-morph and defuss-query and adds about 2 KB. The full package asks for older versions of both, `^0.1.1` and `^0.1.0`. As its author you may want to widen them.

The templates do not fit. The views are strings built from the current state, so each text would have to move away from the place that uses it. The design page of the library also recommends a catalog for thousands of short texts. Our function `t` on top of the core is such a catalog in a few lines.

### What one more language costs

| | Translation language | Learning language |
| --- | --- | --- |
| Texts | 362 for the interface, plus dialogues and word meanings. Explanations show English until they are translated, if the course has them in English. | A course of its own: letters, rules, words, exercises, tests |
| Code | One entry in `src/languages.ts` | One entry and one folder in `src/courses/` |
| Speech | No speaker buttons on translations if no voice exists | Needs a voice, recognition and tutors |

The voices are the real limit, not the texts. VERIFIED: Our voices speak Russian, German and English only. The recognizer supports 75 languages and the chat model nine, according to their model pages. Every further learning language first needs a voice that runs in the browser. Arabic, Chinese or Hindi also need another font, because Manrope has no such letters.

## Contracts

| Concern | Owner | Others get | Checked by |
| --- | --- | --- | --- |
| Which course is open | `src/courses/chosen.ts` | `course`, fixed for the page | Type, browser part `courses` |
| What a course contains | `src/courses/types.ts:Course` | id, levels, letters, rules, tables, words, worksheets, tests, chat, tutors, sceneries | Type, `test/courses.test.ts` for each course |
| How a language works | `Course.target` | split into words, compare speech, numbers, names of letters, keyboard. What only a voice or the recognizer needs is in `src/local/habits.ts`. | Unit tests per language |
| What a language can do | `src/languages.ts` | name, voice, recognition, font | Type, `test/courses.test.ts` |
| Interface text | `t` in `src/i18n/index.ts` | text of the chosen language, else English | TypeScript for German and Russian, a test for the others |
| Text and meaning of a phrase | `src/learning/scene.ts` | `phrase.text`, `meaning(phrase)` | Rule in `.vae/VERIFY.py`: no `.ru`, `"ru"` or Cyrillic pattern outside `src/courses/ru/`, the language files and the list of languages. A test compares the line names of all languages. |
| Tutor to voice | `src/local/speech.ts` | a voice for each language and gender | Test: every course has a voice for both tutors |
| Names of stored data | `src/stored.ts:stored` | Russian keeps today's names, others get the course in front | Unit test with today's names as fixture |

Two parts deserve a closer look.

**Tutors and voices.** A tutor belongs to a course and is `female` or `male`. The files move to `public/avatar/ru/female.glb.br`, `ru/male.glb.br` and so on for `de` and `en`. The stored values `anya` and `maxim` still work. Every voice model has a woman and a man, so the language and the gender of the tutor are enough to choose one. A list of voices per tutor was planned first. It would have repeated the same three entries for each of them.

The name stands in the language of the course. Its spelling in other languages belongs to the language files. So Marie reads German with a Kartoffel voice and the Russian translation with a Vanya voice. Speech recognition listens for the learning language, and while **Translate** is on for the translation language. The models that load by themselves follow the same two languages.

**Separate progress.** The dialogue line `cafe-l0` exists in every course. In the German course its review is stored as `de:cafe-l0`. The progress file gets version 2 with one section per course. Files of version 1 count as Russian.

## Steps

Every step ends with the full check and leaves the published app usable. A course appears in the dialog once its first part is complete, and it offers only the levels that are done.

### 1. Prepare the code, with no visible change

- [x] `test/fixtures/ru-ids.txt`: all names of cards, lines, worksheets and storage from today. Proof: a test compares them, so no progress can get lost.
- [x] `src/courses/types.ts`, `chosen.ts`: the contract above. Move letters, rules, tables, words, worksheets, tests, praise, gender and stress to `src/courses/ru/`. The dialogues stay shared, one file per language in `src/dialogues/`.
- [x] `src/learning/token.ts`, `content.ts:glossary`, `practice.ts`, `exercises/sheet.ts`, `exercises/aloud.ts`, `tests/questions.ts`: ask `course.target` instead of looking for Cyrillic letters.
- [x] `src/learning/scene.ts`: `text`, and `meaning` in `src/i18n/index.ts`. A script splits the rows of the dialogues, words and explanations into one file per language. Proof: the split texts put together again equal the old ones, letter by letter, and the rule in `.vae/VERIFY.py` holds.
- [x] `src/i18n/`: `t` with English keys on `defuss-i18n/core`. A script rewrites the 443 calls and creates `de.ts`. Proof: TypeScript, and the browser parts in German and English as today.
- [x] `src/local-data.ts`: the page checks card names, the worker only stores. Proof: `test/local-data.test.ts`, `test/reviews.test.ts`.
- [x] `src/stored.ts`, `src/learning/backup.ts`: names per course and version 2 of the file. Proof: `test/backup.test.ts` reads a file of version 1.
- [x] `src/learning/dialogue.ts:teachers`, `src/avatar/`, `src/local/speech.ts`, `src/local/kartoffel/`, `src/local/packs.ts`, `src/local/downloads.ts`: `Tutor` and `Voice`. The names of the praise clips get the course and `female` or `male`.
- [x] `src/local/tutor.ts`, `chat.ts`, `src/learning/level.ts`, `followup.ts`, `rehearsal.ts`: prompts, small talk and suggestions come from `course.chat`. Russian keeps its way over English and the translator.
- [x] Proof for the whole step: all existing browser parts pass without a change to what they expect. Only names inside the page and the path of the praise clips changed in them. All texts, worksheets, tests and prompts equal the version before in both languages, except for one corrected accent. 22 views in four combinations of language and size have the same content, and their pixels differ by at most 4 of 255 steps.

### 2. Russian interface and the language dialog

- [x] `src/i18n/ru.ts`: 362 texts plus roles, licenses and the workbook. TypeScript lists what is missing. `src/dialogues/ru.ts` exists already.
- [x] `src/ui.ts:dialogs`, "language": two groups, **Learning language** and **Translation language** (Lernsprache, Übersetzungssprache). Both lists come from `src/languages.ts`, so 23 entries need no new code. A pair is offered once the course has explanations in that language or in English. A button applies both. The button in the header shows both, such as "DE / RU".
- [ ] First visit with a Russian browser: the dialog opens by itself with Russian as translation language.
- [x] Settings, title of the page and description no longer say that the app only teaches Russian.
- [ ] Proof: new browser part `courses`: switch, reload, tutor, voice, recognition language, separate progress and back. The part `redraw` also runs in Russian. A check at 390, 860 and 1280 pixels finds no cut text, because Russian words are longer.

### 3. German course, A0 and A1

- [ ] `src/courses/de/target.ts`: words with ä, ö, ü and ß, numbers such as "fünfundzwanzig", names of letters, keyboard with umlauts.
- [ ] Nouns are cards with their article: "das Haus". Writing needs the article. Speaking does not, because recognition often drops it. The lookup in a sentence uses "haus".
- [ ] Alphabet, reading rules, numbers, clock and prices in euros.
- [ ] 277 first words with one sentence each, and cards for all words of the 40 dialogues. A row names an existing picture or a new one.
- [ ] Dialogues: replace what only fits Russia. 19 lines name Russian cities, roubles or the Russian language. The tutor says their own name. Both voices must pronounce "Marie" and "Michi" correctly, checked by listening through the recognizer.
- [ ] 58 worksheets and the tests for A0 and A1, with explanations in Russian.
- [ ] Chat in German without the translator. The translator only adds the Russian meaning. 40 praise clips per tutor from the German voice.
- [ ] Dictionary from WikDict with `scripts/dictionary.ts`.
- [ ] Proof: `test/courses.test.ts` (every word has a card, every text exists in each supported language, every answer passes its own check), and the browser parts for alphabet, vocabulary, exercises, dialogues, chat and tests run once more in German.

### 4. German course, A2 to B2

- [ ] 96 dialogues, 75 worksheets, three tests, chat levels. Same proof.

### 5. English course, A0 to B2

- [ ] As steps 3 and 4, in `src/courses/en/`. Words with apostrophes such as "don't" are one word, and "I am" counts as "I'm".
- [ ] Alphabet and rules stress what is hard for Russian speakers: articles, "th", silent letters and vowel length.

### 6. Sceneries for the new courses

- [ ] `scripts/scenery.ts`: places in Germany, Austria and Switzerland, and in the United States and Great Britain. No text in the pictures, as you asked. Proof: `test/backdrop.test.ts` for each course.

### 7. New tutors

- [x] Four characters from the CC0 base: new hair, clothes, skin texture and face shape. No brands. Scripts, portraits and sources are in `tutor_models/`, one command builds all four.
- [x] Each model keeps the skeleton with 67 joints and the 24 face shapes, and has a still picture in the same frame. Proof: `test/tutors.test.ts`.
- [x] You looked at the pictures of all four in `tutor_models/preview.webp`.
- [ ] The app shows them as soon as step 1 lets a course name its tutors. None of the special values for Masha and Maxim in `src/avatar/index.ts` apply to them.

### 8. Finish

- [ ] README, ARCH, ASSETS, licenses in the app, preview picture, then publish.

Steps 3 to 7 write to separate folders once step 1 is done, so they can run side by side: `src/courses/de/`, `src/courses/en/`, `public/avatar/` and the sceneries. Steps 1 and 2 must come first, one after the other.

## Size

One new course is about as much text as the Russian one without the dialogues, roughly 400 KB. I count on about 150,000 tokens per course and 120,000 for the code, language files included. Writing that takes me about an hour in total. Checks, corrections and the four characters come on top. I cannot estimate those yet.

## Open points and how to settle them

| Assumption | Would be wrong if |
| --- | --- |
| HYPOTHESIS: Recognition understands short German and English sentences of learners well enough. | Our own voices read 100 sentences per language and fewer than 90 come back right. Real Russian accents need a test by a person. |
| HYPOTHESIS: The German chat asks a question in most answers once it has examples like the Russian one. The first test had few. | Fewer than 60% of the answers end with a question in the part `talk`, the limit that Russian has today. |
| HYPOTHESIS: Marking the words to learn can be done by a script for the Russian course, because their letters tell them apart. | The marked explanations are read aloud differently from today in the test of `src/exercises/aloud.ts`. |
| HYPOTHESIS: Chrome translates German into Russian on the device. | `Translator.availability` says no for this pair. Then English serves as a bridge, as it does today. |
| HYPOTHESIS: WikDict also covers inflected forms such as "ging". | Fewer than 90% of the word forms in our own texts are found. Then a list of forms from Wiktionary is added. |
| HYPOTHESIS: The level of a dialogue in Russian fits German and English too. | A reading of the A1 dialogues finds grammar of a higher level. Then the list of levels becomes part of the course. |

The two on recognition and chat and the one on Chrome are tested before step 3 starts.

## Risks

- **Stored progress.** The largest risk is a changed name in the Russian course. The fixture in step 1 comes first for that reason.
- **Russian explanations.** No native speaker has read them. Before the new courses are announced, somebody should read at least A0 and A1.
- **Going back.** Each step is a commit of its own. A course can be hidden with one line in `src/courses/chosen.ts`.
