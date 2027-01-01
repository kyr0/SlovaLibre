# SlovaLibre

Practice spoken Russian with Masha (Маша) or Maxim (Максим). SlovaLibre includes an illustrated alphabet with 99 words, tables for numbers, times and prices, 277 first words with a simple sentence each, 136 illustrated dialogues from A1 to B2, 133 worksheets to solve or print, tests for the levels A0 to B2 and 2,001 illustrated cards in all. Choose a teacher on the portrait. Each has a separate 3D model, facial expressions and voices for Russian, English and German. The voices run in the browser and read every line live.

SlovaLibre is a website without a server program. All speech and language models run in the browser, and your progress stays there. A static host such as GitHub Pages serves the same files as your own computer.

## Run it locally

Install [Bun](https://bun.sh/) 1.5.0 or newer. Older versions cannot unpack the voice archives. With [mise](https://mise.jdx.dev/), `make setup` installs the pinned version and the dependencies. Clone the repository and run the following commands in it.

```sh
bun install --frozen-lockfile
bun run dev
```

Open [SlovaLibre](http://127.0.0.1:4318). The first command installs dependencies. The second builds the site into `dist/`, serves it and watches the source. After each change it builds again and reloads the page. Stop with Ctrl+C.

`bun run build` only builds. `bun run start` serves the finished `dist/` as a static host would: files, 404 for everything else and nothing more. To run that in the background, use `make start` and `make stop`. `make start` builds first and prints the address. `make log` shows the output. `PORT` in `.env` changes the port 4318. Only your own computer can reach this server.

## Static hosting

The workflow `.github/workflows/pages.yml` publishes the site on GitHub Pages. It runs on every push to `main`, checks and tests the code, builds `dist/` and uploads it. Switch it on once in the settings of the repository: under **Pages**, choose **GitHub Actions** as the source.

For another host, run `bun run build` and publish the contents of `dist/`, including `.nojekyll`, to an HTTPS address. The site also works under a project path such as `/volna/`. Any static server can serve it, but opening the files via `file://` will not work. Use a current browser with OPFS and Web Locks.

To show the logo when someone shares a link, set `SITE_URL` in `.env` to the public address before building. The workflow uses the address of GitHub Pages, or the repository variable `SITE_URL` if you have your own domain. Chats and social networks only load the preview picture from a complete address. The site has a web manifest, so browsers can install SlovaLibre as an app. It still needs its website to start.

## Scenery

Behind the page lies a pale scenery from Russia, another one after each reload and every 30 seconds. There are 38: all 16 cities with more than a million people, such as Moscow with Red Square and Kazan with its mosque, places such as Lake Baikal, Mount Elbrus and Kizhi, animals such as bears, a tiger and reindeer, and a table with a samovar and matryoshkas. If your system asks for less motion, the scenery changes only when you reload.

## Basics

SlovaLibre starts in **Basics**, called **Grundkurs** in German. Its five tabs are Alphabet, Special rules, Numbers, Time and Prices. The table of the alphabet shows all 33 letters, each with three short words, a picture for every word and a hint on the sound.

- **Listen.** Tap the speaker next to a word and the teacher says it. The arrows show the other words of the letter.
- **Speak or type.** Tap the microphone once and say words from the table, one after another. The microphone stays on and waits while the teacher speaks. You can type a word instead. After two tries without a recognized word, a short tip suggests speaking a little slower.
- **Praise.** After a right word you hear a short mallet sound at once. Then the teacher praises you aloud, each time with another of 40 short Russian phrases, and says the word again, then its translation. A pause of half a second separates them. The card shows the phrase with its translation. Masha and Maxim each have their own recordings, so praise needs no download. In Basics the teacher repeats the word only if the voice is already stored, so an answer never starts a download. Then the letter shows its next word. If you tap something in the meantime, the word stays.
- **Points.** A right word turns green and scores a point. Three repetitions of a word count per day, and the goal is 21. The whole challenge therefore takes at least seven days. The page header shows how many words of the open table you have got right at least once, for example 12 / 99 for the alphabet. Beside it stand your points of today and the days that are left. SlovaLibre notes the day of your first repetition and derives your pace from it: all repetitions so far, divided by the days since then. With fewer than 20 repetitions it shows the shortest time possible. Point at the days to see your first day and your pace. The points stay in this browser.
- **Numbers, time and prices.** These three tables work like the alphabet. They have 31 numbers from 0 to 1000, 15 ways to ask for and tell the time, and 16 rows on rubles and paying. The pictures show the amount, the clock or the money. A line above each group gives its rule, for example when час turns into часа or часов. The Russian text and its translation each have a speaker. Type numbers in words. Each table counts its own points and has its own score.
- **Special rules.** The second tab explains stress, soft and hard consonants, silent letters and other exceptions in English or German, with examples. Each example and its translation have a speaker.

## Choose a situation

Each dialogue has two named roles and six alternating turns. A Russian turn has at most seven words, or nine at B1 and B2. New learners start with the easiest dialogue. In the first twelve you say one or two short sentences at a time, and many words come back. Tap **All dialogues** and filter by topic, or search for a title, line or expression in Russian, English or German. Russian search accepts е in place of ё. With German selected, for example, searching for Klavier finds the piano dialogue.

| Topic | Level | What you can practice |
| --- | --- | --- |
| First steps | A1 | Your name, how you are, where you are from, where you live, your age, your job, brothers and sisters, tea or coffee, what something is, speaking Russian, a polite hello and saying goodbye |
| First conversations | A1 | Introductions, a café, directions, a market, weekend plans, tickets |
| Children and parents | A1 and A2 | Hunger, thirst, the toilet, feeling cold, fear, sadness, anger, play, a fall, school, apologies, boundaries, permission and bedtime |
| Teen life and friends | A2 | Homework, tests, a phone charger, meeting friends, dance, gaming, a crush, making up, photo privacy and pocket money |
| Life as a couple | A2 | Waking up, work, coming home late, quiet time, dates, keys, misunderstandings and affection |
| Home and hygiene | A1 and A2 | Getting up, clothes, washing hands, teeth, showers, baths, laundry, cleaning, tidying and rubbish |
| Meals and groceries | A1 and A2 | Breakfast, lunch, dinner, tea, groceries, checkout, bakery, restaurant, payment, pizza delivery, cooking, setting the table and washing up |
| Hobbies and free time | A1 and A2 | The park, weather, relaxing, guitar, piano, television, radio, dog walks and inviting friends |
| Work and errands | A1 and A2 | Trying on clothes, sending a parcel, haircuts, office email, neighbors and asking someone to repeat a phrase |
| Transport and vacations | A1 and A2 | Bus, tram, taxi, train, metro, vacation plans, packing, flights, luggage, hotels, the beach and sightseeing |
| Health and doctor visits | A1 and A2 | Feeling ill, appointments, reception, symptoms, allergies, pharmacy, dentist and asking for help |
| Problems and plans | B1 | A job interview, finding a flat, returning goods, good habits, and telling what happened |
| Opinions and arguments | B2 | Agreeing, disagreeing and finding a compromise on work, city life, the climate, media and school |

## Your level

The page header of **Dialogues**, **Vocabulary** and **Chat** has a selector for the level: A1, A2, B1 or B2. It counts for the whole app.

- **Dialogues** shows the dialogues of that level: 40 at A1, 72 at A2 and 12 each at B1 and B2.
- **Vocabulary** shows only the cards of that level: 676, 889, 193 and 243. A word belongs to the lowest level that needs it, and the first words of level A0 belong to A1. The order stays the same. Cards that you have already started still come back when they are due.
- **Exercises** opens the tab of that level. You can still open every other tab.
- **Chat** uses easier or harder words.

## Dialogues

- **Title.** The Russian title sits under the English or German heading. A speaker button beside each reads it aloud.
- **Dialogue.** Starting a dialogue reads its first line aloud. The conversation starts with one teacher message on the left and the reply to practice on the right under **Repeat exactly**. Tap the teacher's line to hear it. Tap your line to write it into the text field, and send it from there. The suggestion stays until you send, and then it disappears at once. The next one appears after the teacher has spoken. The speakers at the right end of the Russian text and of its translation read them aloud. Under each Russian word is its one meaning in this sentence, and below the sentence its usual translation. The **Translation** switch hides both.
- **Pictures.** A picture for each word of the latest line stands beside the level, in the order of the sentence. The next line replaces them. In a window under 1200 pixels they stand at the top of the conversation instead. The enlarged portrait covers both, so it shows the pictures itself. Small words such as **и** or **не** have none. Point at a picture to read the word and its meaning. The chat does the same with the latest message.
- **Words.** The list shows the vocabulary of the dialogue with pictures and starts practice with it. Each word and each translation there has a speaker.
- **Your reply.** Type in Russian and press Enter, or speak. Matching the suggestion advances the scene and plays the next teacher line. The chat preserves earlier attempts. A different reply lets you try again or choose **Continue**.
- **Score.** The page header shows how many dialogues of your level you have completed. A dialogue counts once, as soon as you got every line right. You may need several tries, but a line skipped with **Continue** does not count. At the end the teacher praises you, as after a right word.
- **Goal.** In every view the number in the page header waits for the end of the praise. Then it counts up and glows for a moment. If your device is set to reduce motion, the number changes at once.
- **Roles.** Masha plays female roles and Maxim male ones. Choose in Settings under **About you** whether you are a woman or a man. This sets your roles, your voice and your picture. You can enter your name there too, otherwise the app calls you **You**. The Russian endings and forms of address follow both choices, for example устал or устала. The browser remembers your choice.
- **Volume.** The speaker button in the portrait opens a slider from 0 to 150%. 0% is silent. Above 100% a compressor holds the peaks, so speech gets louder without crackling. The browser remembers the volume.
- **Sound.** Complete lines play equally loud, without the high tone of the Russian voice model and with a hint of room. The Russian voices speak about 15% slower than their library, and the player calls this pace 1×. The microphone gets a low cut, a gentle noise gate and a fixed gain for quiet speech.
- **Microphone.** One microphone serves every view. Switch it on in the header, beside a text field or with the key **M**, and it stays open while you change views. The same buttons and **M** switch it off again. While you type in a text field, M is a letter.
- **Speaking.** Switch the microphone on in Dialogues or Chat and wait until the text field asks you to speak. The app shows it when sound really arrives from the device. A pause ends your sentence, and its text appears in the field. Press Enter to send it, or correct it. If the cursor stands in the field, your next sentence appears there and replaces what you selected. Otherwise it replaces the text that waits. Text that you typed yourself is never replaced or sent automatically. Switching the microphone off during a sentence ends the sentence, and its text still arrives. In dialogues the app does not listen while the teacher speaks. Switch on **Send spoken messages automatically** in Settings to talk without Enter. While the portrait is enlarged, spoken messages in Dialogues and Chat always go automatically, because it covers the text field. A text that you had typed waits there until you shrink the portrait. **Pause to end a turn** sets how long the pause must be: 0.8, 1.3 or 1.9 seconds.
- **Speech.** Once you have finished a sentence, the text field shows what the recognizer understood. Until then an animation shows that your words are being recognized. If you send while it runs, the sentence goes as soon as its text is there. Below each Russian word you say or type is its translation, from its card or from the built-in dictionary with about 250,000 word forms. Sounds without recognizable words are ignored. In dialogues your reply shows the waveform of your recording at once, and its play button replays it. The recording starts with your first sound and ends with your last one. A long pause between your words becomes a short one. The comparison checks the words, without grading pronunciation. Recordings and transcripts stay in memory until you restart or change the dialogue, or reload the page.
- **Vocabulary.** Use the previous and next buttons beside **All cards** or under the portrait to move through due cards without grading them. The teacher reads the new card aloud. In the list of all cards the buttons beside **Review** move through the list. Tap the picture next to the title of a dialogue to see the scene and to practice the words of its dialogue. Choose **Vocabulary** to review across dialogues. **All cards** opens a searchable list with audio. Bookmarked lines share their scene's illustration. Use **Words only** for single forms, including short words and the actual Russian endings you heard.
- **Audio.** The voices on this device read by default. They load by themselves when you open SlovaLibre. If a voice is still on its way when you want to hear a line, the portrait shows its progress. After that they work offline. Each time a line gets a slightly different pace, and in Russian and German also a different pitch and melody, so it never sounds exactly the same twice. You can play both roles for imitation: Masha reads your lines if you chose a female role, and Maxim if you chose a male one. Translations follow the same rule. The teachers' speech is synthetic everywhere.

## First words

Choose **Vocabulary** after the basics. It starts with 277 words of level A0, enough to follow a simple conversation: greetings, I, you and we, family, food and drink, wishes and needs, places and directions, the numbers from 1 to 10, the clock, yesterday, today and tomorrow, shopping and paying, charging a phone, signs, feeling ill, reasons and conditions. Each word has one short sentence, such as "Можно зарядить телефон?". It uses only words from the same group or an earlier one, so you never meet an unknown word in it.

The card shows the sentence with a gap while you look for the word, and in full after your answer. **All cards** shows it below the word. Every sentence can be heard. Choose the topic **Basic words · A0** to practice only these words. They share their cards and their schedule with the dialogues.

## Illustrated review

The cards cover the first words, every one of the 1,400 word forms in the dialogues and 548 expressions and dictionary entries. The first words and the dialogues have 1,453 distinct word forms. A form such as рублей has its own card alongside the dictionary entry рубль. Identical spellings share one schedule everywhere. Images for abstract or ambiguous words serve as memory cues. Use the sentence for context. New cards come in the order of the first words and then of the dialogues.

Open **Vocabulary** and choose a practice mode in the tabs. **Mixed** is the default. It cycles through multiple choice, typing and speaking after each saved rating. You can also keep one mode throughout a session. The browser remembers the selected mode and the next mixed exercise. The page header shows how many cards of your level you know. A card counts if your last answer was right. All modes share the same review history.

After a right answer you hear a short mallet sound, then the teacher praises you aloud and says the phrase, then its translation. A pause of half a second separates them. A picture with the praise pops up for two seconds and counts your right answers of the day, as in Basics. A wrong answer can be tried again. After the second one a tip appears, and after the third the card shows the solution without praise. If you needed several tries, **Hard** is preselected instead of **Good**.

| Mode | How to answer |
| --- | --- |
| Choice | Hear any of the four choices with its speaker button. Choose an answer or press 1 through 4. Press Enter or **Check answer**. |
| Write | Type the Russian word, expression or completed example sentence. The Russian keyboard is always open. You can switch it off in Settings. Press Enter or **Check answer**. |
| Speak | Select **Speak**, wait for **Speak now** and say the word, expression or completed example. The microphone stays on for the next card. A noise without words costs no try. Silero detects when you finish. A check mark indicates that the recognizer understood the expected words. |
| Read | Read the Russian, recall the meaning and choose **Show answer**. |

Typing and speaking show the Russian below the prompt, and its speaker button lets the teacher read it aloud. In multiple choice the Russian is one of the answers, so only the portrait shows it. Switch **Translation** off when you want to recall it yourself. SlovaLibre remembers that choice separately from dialogues and chat. The speaker button stays. A sentence with a gap shows a meaning under each word, also under the gap, and its speaker button reads the whole sentence.

The answer includes separate playback buttons for the Russian example and its English or German translation. A blank in a dialogue line helps distinguish inflections when a longer example is available. Typing and speech checks accept capitalization, punctuation and stress differences, and е for ё. Short words can be misheard. Listen to the reference, review the complete example or try speaking again.

**Show answer** also works when you cannot use a microphone or do not know the answer. A wrong or skipped written answer highlights **Again**. Only an explicit rating sets the next review. **Again**, **Hard**, **Good** and **Easy** preview the interval. Checking an answer, playing audio or changing modes never grades a card.

## Exercises

Choose **Exercises** for worksheets: 27 on the alphabet and reading, 31 for level A1 and 25 each for A2, B1 and B2. Every level has its own tab. You trace letters with a finger or the mouse, hunt for lookalikes, match, sort, fill gaps, put sentences and conversations in order, read messages and write a few lines of your own.

- **Solve.** Tap a word and then its gap, or type. **Check** marks every answer and counts the points. With four of five points a sheet is done, and the teacher praises you. Then **Next** takes the place of **Check** and opens the next sheet, until you change an answer. **Show solution** gives the key. Free writing and drawings are not checked.
- **Listen.** Everything on a sheet can be heard: each Russian word, choice and sentence, and with a smaller button each translation, explanation and picture in your language. A single letter is read by its name. At an empty gap the voice pauses, and once you have filled it, it reads the whole sentence. In listening exercises the portrait keeps the answer to itself.
- **Score.** The overview shows your best result on every sheet, and the page header how many of the 133 are done. The frame marks the next one. Your answers stay on the sheet in this browser.
- **Print.** **Workbook** opens all sheets in a new window, with a title page, the contents and one page of A4 per sheet. Choose one level or everything, and print it with your answers, empty or with the solutions. The printer button on a sheet opens only that one. You can also fill in the sheets there. The window shares answers and points with the app and reads aloud as well. On paper the speaker buttons are gone.

## Chat

### Voice in the browser

After loading the chat model, switch the microphone on and wait until the text field asks you to speak. Speak Russian. Speak over the teacher to interrupt. With automatic sending the app waits for the teacher to finish. Headphones help prevent echo. Tap the speaker behind a message or its translation to hear it again. The round arrow above the chat restarts the chat and leaves a scene. Turn off **Read chat replies automatically** in Settings for manual playback only.

- **Voice input** defaults to TinyASR INT4 after local Silero detection. It listens for Russian, in the chat too, never guesses the language and writes Cyrillic letters only. Only while **Translate** is on does it listen for your own language. It can mishear very short phrases and names. Type the message if needed, or if you want to ask something in your own language.
- **Speech models.** Voices, voice detection and recognition for Russian and for your language load by themselves when you open SlovaLibre, one after the other in the background. If you change the language, its models follow. Settings lists all of them under **AI models**, where you can also download each one separately. The list shows the size of every model in megabytes and what all stored models take up together. The bin next to a stored model deletes that one, chat models included. **Remove all downloads** deletes everything, voice detection too. What the app needs loads again at the next visit.
- **Voices.** Each teacher has one voice per language. Scripted lines use their own language. For generated replies defuss-lid chooses among Russian, German and English for each sentence. In Basics and in Vocabulary Masha reads German 10 percent slower.
- Use HTTPS or localhost with WebAssembly SIMD and microphone permission. Models download directly from Hugging Face when needed. The browser caches them where supported. First use needs network access and enough storage. Clearing site data removes caches and local progress.

| First use | Approximate transfer | Masha | Maxim |
| --- | ---: | --- | --- |
| Silero, voice detection | 2 MB | | |
| TinyASR, Russian and English | 33 MB | | |
| TinyASR, German, for quick translations | 32 MB | | |
| Tiny Vanya INT8, Russian | 58 MB | F1 | M1 |
| Kartoffel TinyVoca Nano, German | 30 MB | s13 | m07, 15% faster |
| Kitten TTS 2 Nano INT4, English | 23 MB | Eleanor | Otis |
| LFM2.5-350M, chat | 219 MB | | |

A second Russian speaker adds about 44 MB, so the list in Settings shows 102 MB for Russian. Voice packs share some resources. See [model and runtime notices](ASSETS.md) before redistribution.

### Quick translation

Choose **Translate** above a dialogue or the chat when you do not know how to say something. The text field turns blue and puts your draft aside. Type or say your sentence in your own language and send it. The teacher does not answer it. A blue bubble shows the Russian with a meaning under every word and your own text below it, and the teacher reads both aloud. Then your draft comes back, and the conversation goes on. The speakers in the bubble read each text again. Tap **Translate** a second time to leave the mode without translating. The microphone stays on all the time and only changes the language it understands.

The words and first sentences of the app have a checked translation, which works in every browser. Everything else needs the translator of Chrome 138 or later on a computer. Text that you enter in Russian is translated into your language. The teacher reads your own language only if its voice is stored in this browser.

### The chat model

Choose **Chat**, then **Load model**. Use HTTPS or localhost and a browser with WebGPU and graphics acceleration. The browser downloads LFM2.5-350M QAD Q4_0 (219 MB) and its WebGPU runtime from Hugging Face on demand. Once downloaded, the model loads from the cache by itself whenever you open SlovaLibre. The bin in Settings under **AI models** deletes it. Browsers can evict cached data.

Type in your language. In Chrome 138 or later each reply gets its translation and a meaning under every word by itself. Chrome translates on this device and downloads its language packs on first use. The model speaks English much better than Russian, so with this translator it answers in English and Chrome turns the answer into Russian. Masha and Maxim chat with you at the level of the app: one short sentence with easy words at A1, up to two at A2 and B1, up to three with harder words at B2. The suggested answers follow the level too. A new level counts from the next answer. They tell you about themselves and usually ask something back. The model invents what they tell, so do not take facts from it. Other browsers have no such translator. There the model answers in Russian itself, with more mistakes. The words still get meanings from the dictionary, and the model translates the reply. The **Translation** switch above the chat shows or hides all of it, as in a dialogue. Change the language in the top bar to see the other translation.

Select **Practice** with the title of a dialogue to rehearse a scene. The teacher opens with one simple sentence, such as "Do you want to meet today?", and you agree on a time and a place. **You could say** suggests your next line, with the same role, word meanings and translation as in a dialogue. Tap it to write it into the text field, and send it from there. The speaker buttons beside the Russian text and the translation read them aloud. While you follow the scene, the script answers and suggests. For anything else the model does. A suggestion always answers the last message of the teacher, so it follows you to a new topic. Chat without a scene has suggestions too.

Chat is experimental on this small model. It can misunderstand the input or answer beside the point. Chrome often translates "you" formally. If the model produces no usable Russian, SlovaLibre labels a prepared response **Practice phrase**.

- **Voice.** Choose **Start voice chat** in the chat or under the portrait. What you say appears in the message field, as described under **Speaking** above. Speech never overwrites text that you typed or corrected.
- **Russian keyboard.** It has the standard layout and appears above the message field while you type in a dialogue or in chat. Its keys show capital letters and write small ones. The comma and the question mark sit beside the space bar. A switch in Settings turns it off.
- **Reading aloud.** A speaker button follows each message and each translation, your own included.
- **Change of teacher.** The conversation continues with the new name and voice.
- **Words.** Tap **Words** to see the words from both speakers that have a card, in the same list as in a dialogue. Confirm to study them. The **This chat** selection lasts until you restart the chat or reload.
- **History.** The conversation stays in memory only. Translations are made on this device.

## Tests

**Tests** finds out which level you have reached: A0 for the alphabet, then A1, A2, B1 and B2. Start with A0 and take one test after another until you no longer pass. If you already speak some Russian, start with A1 or a higher level. A passed level counts for all easier ones as well.

- **Questions.** Each test draws 20 questions from a larger pool, so another try differs. Words come as in **Vocabulary**: choose, write, speak and read. In the dialogue part you listen, pick a fitting reply and answer the teacher. The exercises ask for gaps, forms, word order and a short text. A0 asks for letters, sounds and spelling instead.
- **Speaking.** The microphone writes down what it understood, and you can say it again before you go on. **Write instead** turns the question into a written one.
- **Result.** With 14 right answers you pass. The result shows your points for each part, the right answers to what you missed, and where to practice. If you pass a higher level than the app is set to, you can switch the whole app to it there. **I don't know** counts as wrong. During the test nothing is marked.
- **Pause.** You can leave a test at any time. **Continue** takes you back to the same question.

The result is an estimate and no official certificate. The tests do not check free writing or long conversations.

## Development

- `make setup` installs the pinned Bun and the locked dependencies.
- `make verify` runs TypeScript, oxlint, the Bun test suite, coverage and Chromium against a fresh copy of the build. Set `CHROMIUM_PATH` to a Chromium executable or install the Playwright browser with `bunx playwright-core install chromium`. The browser test in `scripts/e2e.ts` has twelve parts and runs several side by side: lessons, Basics, vocabulary, exercises, the workbook, the tests, chat, conversations, quick translation, settings, redrawing and the local server. They use the real models and speak into a microphone made for the test. The first run downloads about 440 MB from Hugging Face into `tmp/models/`. The two chat parts need a graphics chip. Without one they say so, and only the avatars are tested.
- `make gate` runs the pinned defuss-vae verifier with the same checks, including source and documentation checks. Use a Git working tree for change tracking. The verifier requires Python 3.9 or later.
- `sh tutor_models/make.sh` builds the tutors for German and English, which no course uses yet. [tutor_models](tutor_models/README.md) explains the steps.
- `bun scripts/scenery.ts` draws the sceneries in `public/scenery` and writes the list of their names. The parts, such as domes, trees and animals, are in `scripts/scenery-art.ts`.
- `bun scripts/illustrate.ts` rebuilds the SVGs in `public/pictures` and `public/scenes` from the pinned local vector package. `scripts/header-art.ts` draws the header pictures of all views but the dialogues, `scripts/sheet-art.ts` the numbers, clocks and money. Artwork is bundled. The app never contacts an image service. Add new word forms and image cues in `src/courses/ru/lexicon/`, alphabet words in `letters.ts` beside it, and numbers, times and prices in `tables.ts`. Their meanings stand in `told/`, one file per language. The curriculum test rejects uncovered forms, missing images and duplicate cards.
- `src/courses/ru/sheets/` holds the worksheets, one file per level: `letters.ts`, `a1.ts`, `a2.ts`, `b1.ts` and `b2.ts`. Each line names an exercise and its words or sentences, and `src/exercises/sheet.ts` turns it into a page. Keep the ID of a sheet and the order of its answers, because stored answers belong to them. The instructions are in English, and `told/de.ts` has the German ones. *Stars* mark Russian words in them.
- `src/courses/ru/bank.ts` holds the questions of the level tests, one per line. A test checks that each line is complete and that its own solution counts as right.
- `src/dialogues/` holds the dialogues: `scenes.ts` lists topics, roles and moods, and `ru.ts`, `en.ts` and `de.ts` the lines. A new line needs the same name in all three. Keep the names of lessons and lines, because stored reviews belong to them. If the local Russian voice stresses a word of a new line wrongly, add the line with an accent mark to `src/courses/ru/stress.ts`.

- `src/i18n/de.ts` holds the German interface. The key is the English text in `t("…")`. TypeScript reports a missing one.
- A further language of the learner needs an entry in `src/languages.ts`, a file in `src/i18n/`, one in `src/dialogues/` and two in `src/courses/ru/told/`. A further course needs a folder in `src/courses/` that fits `types.ts`. [The plan](plans/multilang.md) describes the next steps.

## Local data and limits

Your cards, points, worksheets, test results and settings stay in this browser. Every address and every browser profile has its own. Clearing site data removes them.

**Progress** in Settings keeps a copy. **Save to a file** writes the review dates of your cards and the points of Basics, the completed dialogues, the worksheets with your answers and the test results to a JSON file. Files from earlier versions still load. **Load from a file** adds such a file to what is there. For each card the state with more repetitions wins, for each word in Basics the higher score and for each worksheet and test the better result. Answers that already stand on a worksheet stay.

Earlier versions kept the cards in `var/volna/` on the computer that ran the server. This version does not read that folder. SlovaLibre was called Volna then, and the service in `make` still has that name.

WebGL2 enables live expressions and speech animation. Without it, a still render remains visible. AudioWorklet and microphone access require a supported secure browser context, including loopback. Timing, transcription quality, and physical echo cancellation depend on your device and language.

See [Architecture](ARCH.md) and [asset provenance](ASSETS.md).

## License

SlovaLibre is free software under the [GNU General Public License, version 3](LICENSE) (`GPL-3.0-only`). Works of others keep their own licenses: the voice and chat models, the 3D models, the illustrations, the dictionary, the font and the libraries. [Assets and provenance](ASSETS.md) lists them, and so does Settings under **Licenses**.
