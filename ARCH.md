# Architecture

SlovaLibre is a static website. The browser records, recognizes, answers, speaks and stores the progress. A host only delivers files.

Until 31 December 2026 a Bun server kept the review database and could connect to paid speech and chat services. It was removed, because every voice, the recognizer and a chat model run on the device. Keeping it for local use was rejected: two storage paths and two ways to speak had to be built and tested, and the local app behaved differently from the published one.

## Browser

```mermaid
flowchart TD
  M["Microphone"] --> W["Resampler and cleaning"]
  W --> V{"Silero hears a voice?"}
  V -- "no" --> W
  V -- "yes" --> R["TinyASR"]
  R --> F["Message field, card or table of Basics"]
  F --> A["Lesson script or chat model"]
  A --> S["Local voice"]
  S --> P["Player and avatar"]
```

The UI uses semantic defuss-shadcn components and a local token theme. defuss-query handles selections and events. defuss-morph updates the controls and transcript while the 3D renderer retains its canvas. Keyed SVGs keep icons in the SVG namespace through changes in shape.

A view returns its complete next state, and defuss-morph changes what differs. `src/draw.ts` holds the two ways to do this and the places of the views. Emptying an area first and filling it afterwards would create everything again, with a blank frame, new entrance animations and a lost scroll position. Three rules follow:

- A morph removes every attribute that the new markup leaves out, including the ones that a component of defuss-shadcn sets on its own element. The component then started a second time, and the dialogue jumped to its end. Windows and an open dialogue therefore change through the diff mode of defuss-morph. It patches the named parts, merges their attributes and leaves the rest alone. Diff mode never removes anything, so all other areas get their complete state.
- Each view and each tab of the alphabet keeps its elements when another one takes its place. A single area for all views would be smaller, but buttons of one view would turn into buttons of the next one and fade between two meanings.
- Only a message that joins a dialogue on the screen slides in.

In recorded frames, a tap on a tab of the vocabulary, the alphabet or the settings took 130 to 240 ms to settle before and at most 20 ms now. The next dialogue creates a third of the elements. `scripts/e2e/redraw.ts` checks that elements, scroll position and windows survive a redraw and that no view fades in.

A microphone AudioWorklet feeds a windowed-sinc resampler. `src/voice/clean.ts` then applies a low cut at 80 Hz and a noise gate to each frame. Every 32 ms it sends aligned 512-sample frames at 16 kHz to Silero through defuss-vad and 768 samples at 24 kHz for the recording to the capture gate. The app serves the WASM runtime. The browser downloads Silero weights from Hugging Face on first use and verifies the SHA-256 even on cache hits. A confirmed onset stops playback first, then sends up to 640 ms of pre-roll followed by speech. By default, forty quiet frames close the turn after 1280 ms, so a learner can pause to think. The learner can select 24 or 60 frames instead. Browser echo cancellation, noise suppression and automatic gain are requested. Recordings stay in memory.

Quiet speech is raised to about -20 dBFS with one gain per turn, set from its first 320 ms. An automatic level that moved during the sentence made TinyASR lose first words and raised its character errors on quiet speech from 4 to 11 percent. On 99 synthetic Russian sentences the final chain lowered character errors from 7.7 to 5.7 percent for quiet speech and from 16.3 to 13.4 percent with loud fan noise. Normal speech stayed at 3.4 and 3.3 percent. The gate alone made no measurable difference for recognition. It lowers pauses by at most 15 dB, because a hard gate can swallow soft consonants.

The microphone belongs to the app, not to a view. `src/voice/mic.ts` keeps the device open, and `tune` in `src/app.ts` gives each view its own listener. A microphone per view was rejected, because loading the recognizer alone took more than a second in a test. `src/local/asr.ts` hands the loaded model to the next listener instead, so a change of the view takes about 0.15 seconds. Switching off closes the device, so the sign in the browser disappears. Without a listener, for example in the list of all cards, no frame is processed. An open dialog pauses listening. A failed recognition by a provider switches the microphone off, since the next word would fail again. A failed voice or chat reply does not.

Lessons, chat and the spoken cards share one way to listen, `listenForSpeech` in `src/app.ts`. Voice detection ends the sentence, and the text waits in the message field. Voice messages that the learner stops by hand were rejected, because their text only appeared after sending. This way a wrong transcript can be corrected first. The enlarged portrait is the exception: it hides the field, so `sendsSpeech` in `src/ui.ts` sends without asking there and leaves the setting alone. While the teacher speaks, lessons and cards ignore the microphone, and so does chat with automatic sending. Otherwise an echo could answer for the learner. If the learner starts before the teacher has finished, the sentence counts from 200 ms after the last word of the teacher. In lessons a transcript that differs from the suggestion gets a second reading, as in the vocabulary. The recording keeps 512 ms before and 320 ms after speech and drops the rest.

While a finished recording becomes text, a veil with moving bars covers the whole page. On an Apple computer this took 0.6 to 0.7 seconds for a word of the alphabet and 1.6 to 2.0 seconds for a sentence. Before that, only a small line in the message field showed it, and every button could still be pressed. `veil` in `src/ui.ts` follows `s.checking`, so no view can forget it. It blocks at once and fades in after 0.12 seconds. Keys wait as well. Enter in a message field still sends the text as soon as it is there. Escape gives up the sentence, and so does a button that appears after four seconds. A modal dialog was rejected, because it takes the focus out of the message field, and the microphone ignores speech while a dialog is open.

`src/voice/mic.ts` asks the learner to speak only after the first frame with a non-zero sample. An opened device can deliver digital zeros first, and speech would be lost there. After 1.6 seconds of zeros it stops waiting, since a muted microphone sends nothing else.

The player schedules mono PCM on one AudioContext. Complete lines from local synthesis and the recorded praise first pass through `src/voice/polish.ts`. Each mood takes effect at the scheduled start of its clip. Four continuously blended visemes follow the energy and frequency balance of playing audio. The speech shapes of the model pull the corners of the mouth down, so the avatar raises a smile with every open shape. They are acoustic estimates. Seven facial poses also drive brows, eyes and head motion. Software renderers skip idle movement. Replaying a learner recording skips the tutor analyser.

The volume goes up to 150%. `src/voice/loudness.ts` puts the sidechain compressor of defuss-audio-processors behind the gain of the player. It works as a peak limiter with 2 ms of lookahead at -1 dB, so up to 100% nothing changes. On 25 synthetic lines a gain of 2 made speech 1.47 times as loud with no peak above -0.4 dB. A plain gain of 1.5 clipped all 25. The live mode of the library needs shared memory and so an isolated page. A static host cannot send those headers, so `src/voice/volume-worklet.ts` runs the same engine in a small worklet of our own. If it does not load, the volume stops at 100%.

Tiny Vanya adds a steady tone at 12 kHz, half its sample rate, to every Russian line. In Chromium it reached -50 dBFS, up to 52 dB above its surroundings. At 0.7× speed it moves down to 8.4 kHz. `polish.ts` therefore works on the clip before playback changes its speed: a low cut at 70 Hz and a high cut at 10.5 kHz, a compressor, one gain to -14 LUFS and a limiter at -1 dBTP. The tone falls below -100 dB. A room of about half a second, 32 dB below the voice, plays beside it and bypasses the analyser, so the avatar closes its mouth on time.

`src/local/speech.ts` asks the Russian voice model for 0.85 of its pace. Both voices then take 17 to 18% longer. The model stretches the speech itself, so the voice keeps its natural pitch. A slower playback rate would lower it.

The voice library lowers both Russian voices by three semitones. For Masha's voice F1 this made 7.5% of the loud frames rough in 36 lines of the app. At its own pitch it is 3.6%, and a slower pace lowers the share too. `src/local/speech.ts` therefore leaves Masha's pitch unchanged and keeps the lower one for Maxim. The options `pitch` and `range` were added to `vendor/speech` for this and for the variation below.

The voice models deliver 24 kHz and the player runs at 48 kHz. Chrome connects the samples with straight lines, which left false treble above 12 kHz at -29 dB relative to the voice. `src/voice/double.ts` doubles the rate with a windowed sinc first. The false treble falls to -90 dB for about 2 ms of work per second of speech.

Lessons and cards have no recordings, only the praise does. The app had 8,134 clips before. They were dropped because they took 84 MB, two of their voices came with unclear terms, and a repeated line always sounded the same. In exchange the first line needs a voice download.

The voice models read the same text the same way every time. `src/local/delivery.ts` therefore draws a pace, a pitch, a width of the melody and a seed for each line. The pace differs by up to 5%, the pitch by 0.4 semitones. The Russian voices take the first three, the English ones only the pace and the seed. In a check with 24 Russian lines TinyASR understood 22 to 23 at both ends of the range and 23 in the middle.

Every line has a mood, and the voice follows it like the face does. `tones` in `src/local/delivery.ts` lists what each mood means. The German model has learned anger, joy and sadness and takes one of them at a time, with a strength. `styled()` uses joy for happy lines and sadness for sad ones. The Russian model knows no emotions, so its voices get higher and livelier, or lower and flatter. The speech library refuses a melody that is more than 1.5 times as wide, and such a line stayed silent in the browser test. `test/motion.test.ts` therefore checks every mood against the limits of the library.

The emotions are weaker than the model allows. In 36 German sentences per voice the recognizer understood 33 plain ones of Marie, 33 happy ones, and 29 with sadness at 0.75. The app stays at 0.65 and below. Michi was understood in 32 or 33 of 36 each time. Two emotions at once were not built, because the published model has one input for the emotion.

The English voices read every mood alike. Tags such as `[joyful]` or `<laugh>` belong to Kitten TTS 2, a different model of 469 MB or more. The Nano model of the app has 8.8 MB, its inputs are a style and a pace, and its list of symbols has no tags.

The English woman is Martha, one of six female voices of the model. The user chose her. She speaks at about 158 Hz, and Eleanor, the first voice, at 209 Hz. `src/local/habits.ts` names her, so she also reads English translations. All English voices share their files, so the change needs no download.

Both text rules, the English and the German, took a name at the end of a sentence for an abbreviation. "Your dog is called Max." was spoken as "maximum", "Ihr Hund heißt Max." as "maximal", and "Jan." as the month. `src/local/names.ts` finds such words in front of the end of a sentence. Before a number or a small letter, as in "max. 10 people", they stay abbreviations. For English the app only puts a space before the full stop, which the library removes after its search for abbreviations. Changing the library itself was rejected, because it is a pinned copy. In the built app the recognizer heard "Max" and "Jan" in three English and two German sentences, and "maximum" and "January" in the English ones without the change.

The German and the English model have no useful seed of their own. The random numbers of the German one only change a noise that nobody hears, and the English one repeats rhythm and melody exactly. The seed of the app picks something that both models have learned instead. For German, `src/local/kartoffel/style.ts` adds or takes away up to 15% of joy. The English voices hold one style per length of text, and the seed takes that of a text up to six sounds shorter or longer. Both change rhythm, melody and stress, and the voice stays the same. The pace is corrected, because Marie speaks a third slower with full joy and Michi 40% slower with full sadness. With 20 single words per voice the recognizer understood 18 or 19 of Marie and 19 or 20 of Michi at every seed.

The Russian model knows two readings of some words and picks one by context. In 23 lines and cards it picked the wrong one, such as `ка́кая` instead of `кака́я`. `src/courses/ru/stress.ts` lists these texts with the right accent. Only a whole text matches, because in another sentence the same letters can have the other reading.

The Russian voice takes a question for one with "yes" or "no" unless the question word comes first. It then makes sure that the last word rises. "Пап, где мыло?" therefore ended like "Is it soap?". `src/courses/ru/questions.ts` turns a call or an answer in front into a sentence of its own. Where the question word or a choice stands inside, it puts `^` before the word that the question is about. This changes 39 lines of the dialogues. The voice raised the wrong word in 3 of them as a woman and in 5 as a man, and now in none. The last word rises by 6.5 semitones instead of 8.4, and by 4.5 instead of 6.1. Only the voice gets these marks.

The voice restores a missing ё by itself, except in "всё". Of 97 lines with ё it misread 10 without the dots, all with this word. The translator of the chat writes "Все хорошо" for "It's all good", and the voice then says "everybody". `informal()` of the Russian course puts the dots back, unless the English sentence speaks of people or of several things.

`src/learning/praise.ts` chooses what the teacher says after a right answer, a finished sheet, a passed test or a completed dialogue. The clips are recorded with the local voices F1 and M1. Live synthesis was rejected, because praise must come at once, also before a voice is downloaded. A phrase returns after 18 others at the earliest. A sound comes first, because a clip still has to load. `src/voice/chime.ts` renders it once from sine partials of a wooden bar, through the equalizer and plate reverb of defuss-audio-processors. It costs about 30 ms and no download. The praise starts 0.45 seconds later over the last note. After the praise, `say()` in `src/app.ts` schedules the word and then the translation, each 0.5 s after the end of the line before. In the alphabet both lines need voices that are already stored, so a right answer never starts a download.

A wrong vocabulary answer stays on the card for two more tries. `tryAgain` in `src/app.ts` checks it before the questionnaire moves on, so the rating never appears for an answer that can still be corrected. Recognition can mishear a right answer, so spoken answers get the same three tries, and the learner chooses the rating in any case.

The processors come from defuss-audio-processors. Its live mode needs SharedArrayBuffer and thus cross-origin isolation headers, which a static host such as GitHub Pages cannot send. SlovaLibre drives the same WebAssembly engines directly. If they fail to load, voices and microphone work unprocessed.

## Languages

```mermaid
flowchart LR
  L["languages.ts: the list"] --> C["courses/chosen.ts: the open course"]
  C --> R["courses/ru: words, rules, worksheets, tests, chat, tutors"]
  D["dialogues/: one file per language"] --> P["Phrase: text and name"]
  R --> P
  T["i18n/ and told/: one file per language of the learner"] --> M["t() and meaning()"]
  P --> V["Views"]
  M --> V
```

The app knows two languages at a time: the one of the course and the one that explains it. Each course lists the languages that explain it in `src/courses/chosen.ts`.

- `src/courses/types.ts` lists everything that a course consists of. All of it is data, except for a few functions on the letters, numbers and forms of the language. Asking "is it Russian?" in the code was rejected, because each further language would touch every module. `.vae/checks/languages.py` fails if a module outside the course looks for Cyrillic letters or names the language.
- One course is open per page, chosen at the start. Lists such as the cards are built once from it. Switching while the app runs was rejected, because more than 60 values of its state would need a reset. So the dialog "language" stores the new pair and reloads the page if the course changes. Another explaining language appears at once.
- A dialogue has the same line names in each language, one file each in `src/dialogues/`. The same file can be the text to learn or the translation. `test/languages.test.ts` compares the names.
- A phrase has a text and a name. `meaning()` in `src/i18n/index.ts` looks up what it means. The page starts with the files of the chosen language. German takes about 100 KB when compressed, and the start takes no longer than with all languages in one file. English follows in the background, about 40 KB, because the search finds English words too and the chat model needs them.
- The English text is the name of each text of the interface. The views stay readable, and TypeScript refuses a text that German lacks. Two English texts that are the same but need two German ones carry a note, such as `Friend#woman`. defuss-i18n loads the language, and of two quick choices only the last one counts. Its templates were rejected, because the views are strings.
- The interface speaks German, English and Russian. On the first visit it takes the language of the browser, if that one explains the course.
- A card can have a note that its text lacks, such as the article of a German noun. `headword` in the course names the word that a sentence contains. So "das Haus" is found in "Mein Haus", and the card still teaches the article.
- Courses share the pictures of the dialogues, because their words mean the same. A card of the German or the English course names a picture of the Russian one in `public/pictures/` or an emoji, for which `scripts/illustrate.ts` writes a file.
- The three courses share 136 dialogues and have 133 worksheets, 26 to 33 letters and five tests each. `changes.ts` in the German and the English course replaces the lines that only fit Russia, such as prices in roubles. A second set of dialogues was rejected, because nearly all lines fit every country.
- `scripts/check-course.ts` reads a course as the app does and reports every gap: a word without a card, a missing meaning or picture, a worksheet or test that rejects its own answer, missing clips and sceneries. `test/courses.test.ts` runs it for each course.
- The worksheets contain listening tasks with similar words, such as "ship" and "sheep". Both tutors read all of them to the recognizer, 176 takes in German and English. It never understood the other word of a pair.
- In an explanation, stars mark the words of the course, so that the right voice reads them. The app once told them apart by their letters. That fails for two languages with the same alphabet.
- `src/start.ts` loads the texts first and the app afterwards. Both wait for files at the top level of a module, and WebKit can run a module too early if several others wait for it. The build started 16 of 16 times in WebKit 27.2 and in Firefox 159.

The Russian course was rewritten into this form by scripts. All texts, translations, worksheets, tests and prompts were compared with the version before. They are the same except for one line: "Здорово!" in a dialogue now gets the accent that the praise already had.

## Browser speech

The gate retains both sample rates through pre-roll. TinyASR uses normalized 16 kHz frames. The replay uses the 24 kHz samples. Models and detector initialization precede opening the microphone. Each onset starts a fresh utterance in the prepared workers. A turn ID and cancellation signal fence off late events.

TinyASR needs a language before decoding, and the app always knows it: the language of the course, or the one that explains it while a quick translation is on. Decoding the chat in Russian, English and German and picking the most likely text was rejected. Learners speak the language of the course here, so that choice could only go wrong on short words. One decoder also saves two workers. The German model has 32 MB and loads only for the first spoken quick translation in German. The Russian model includes English. Typed messages and the voice for generated replies still use text detection. The UI language is independent of speech recognition. If the model for the language of the learner does not load, only the quick translation stays deaf. The microphone belongs to the whole app, so it stays on and hears the language of the course again afterwards. While the translation is open, the key M writes a letter and does not switch the microphone.

Choosing Russian was not enough to keep Latin letters out. The model file gives every language the English word pieces as well. In a test, 65 of 96 English and German recordings came back in Latin letters although Russian was set. The vendored runtime therefore drops all pieces with letters of another script when it loads Russian. The same 96 recordings now give Cyrillic letters or nothing, and 220 Russian recordings read as before, with 0.21% wrong characters. Transliterating Latin text afterwards was rejected, because it would keep English words that nobody said.

Only the finished text of a sentence reaches the page. The text of the running sentence changes several times and draws the eye away from speaking. `Recognizer` in `src/local/asr.ts` keeps it for one purpose: the final pass can stay blank on short words that the running text already had.

Voice chat writes its transcript into the message field and focuses it, so Enter sends it. Sending each final transcript at once is faster, but only an option in Settings. Short learner sentences are often misheard, and a wrong transcript costs a whole exchange. A new utterance changes the text only once it contains words, so noise cannot delete anything. If the cursor stands in the field when the learner starts to speak, `src/insert.ts` puts the words there. This lets the learner add a missing word by voice. Without focus the utterance replaces a waiting transcript, because a second attempt usually means the first was wrong. Typed or corrected text belongs to the learner: without focus the app ignores speech until the field is empty, and it never sends such text by itself.

A sentence buffer consumes cumulative response text once, queues complete sentences in order and flushes the tail at completion. Local speech uses a worker with its own matching ONNX Runtime. Known lesson and translation languages bypass inference. Generated sentences use the verified three-language defuss-lid pack. An unidentified sentence never silently switches to the interface language. The sound goes through the avatar player. Interruption aborts active work and invalidates queued playback.

Kartoffel-TinyVoca-Nano v0.3.3 reads German, in `src/local/kartoffel/`. A worker of its own runs the two published ONNX graphs in the ONNX Runtime WASM build that the other voices already use. Both teachers share one loaded model. In Chrome on an Apple computer it spoke ten times faster than real time, and TinyASR transcribed six test sentences per voice with 2.8% wrong characters. The browser demo it is based on ships v0.1 in three converted files. The app loads the unchanged files of v0.3.3 from Hugging Face, so a checksum can prove what runs.

Every clip of this German model starts and ends with a click of a few milliseconds, about 40 dB below the voice. `src/local/kartoffel/edges.ts` removes both. Its fades take 40 ms and lie only in the silence around the speech, so they cannot swallow a consonant. Maxim's voice leaves 60 to 90 ms of silence. Clips with less than 150 ms get the rest added.

Longer fades were not what made single words sound cut off. Both voices end a word without a full stop about 100 ms early, and Masha's voice says a first R about 30 dB below the vowel. `src/local/kartoffel/clear.ts` therefore adds the full stop and lets the model say Masha's first R and the L of a final "-el" twice, and `edges.ts` raises soft sounds at both ends. In twelve takes with varied delivery, a speech recognizer heard "Hube" every time before and "Rubel" every time after. Doubling every edge sound was rejected, because it made other sounds worse. So were a vowel or a "ch" before the R and saying it three times: at most 4 of 12 takes were understood.

Maxim's voice runs at 1.265 times the pace of the model. Masha's runs at the pace of the model, and at 0.9 of it in the alphabet and the vocabulary, where single words are repeated. The model changes the pace itself, so the pitch stays.

The pronunciation code in `src/local/kartoffel/` is a new TypeScript version of the Python package dizione. A JavaScript port already existed, but without a license. Both ran on about 25,000 different texts: all German texts of the app, dictionary and invented words, numbers, dates and random strings. The results agree except where the port fails. It stops on a text that starts with the end of a sentence, and it leaves out words after impossible dates and times.

The build ships the German dictionary as a 4.5 MB file, because the copy on Hugging Face is uncompressed and has 30 MB. Both have the same content. `german.ts` corrects a few of its words, such as "Café".

`src/local/packs.ts` lists the VAD, ASR and TTS downloads and asks each library for its own cache state, so the panel in Settings cannot disagree with what the workers load. The sizes come from the same file lists. The panel also lists stored chat models, and the translator where the chat uses it. Each entry can be removed on its own. Downloads run one at a time because each step holds a whole model in memory.

`src/local/downloads.ts` loads the speech models without being asked: at the start and after a change of the language, for Russian and the learner's language. Voices come first, because every view reads aloud. A button for it was rejected, because nobody can use the app without these models. A line that needs a voice on its way waits for that download instead of starting a second one. If a download fails, the next use of the model tries again. Removing a model first stops the voices that load in advance, or they would store their files again. TinyASR has one file for Russian, Ukrainian and English, so learners who read English need no second recognizer.

`src/learning/dictionary.ts` explains words without a card. It loads the dictionary of the course from `public/dictionary/` once, when such a word first appears. The Russian one has 1.2 MB, the German one 1.2 MB and the English one 0.5 MB. The on-device chat model was rejected for this job: in a test on 2026-12-30 it returned wrong words or chatter for most single words.

The German and the English dictionary come from WikDict, which lists only the basic form of most words. `scripts/dictionary/forms-de.ts` and `forms-en.ts` add the others, so that "ging" is found under "gehen". A list of all forms from Wiktionary was rejected, because strong verbs in a table and a few rules for the endings were enough. `scripts/check-course.ts` fails if a dictionary lacks a tenth of the words in the texts of its course.

Each of the three courses is explained in the two other languages. The texts of the German and the English course start from Russian explanations. `src/courses/de/told/en.ts` and `src/courses/en/told/de.ts` hold another text for each sentence and each explanation. Where a rule compares the course with Russian, they compare it with English or German instead, because a translation would explain something that the learner does not know. `scripts/check-course.ts` fails if a Cyrillic letter is left in the worksheets, rules, letters or tests for a learner who does not read Russian.

The WikDict files in use translate into Russian only. `scripts/dictionary/through-russian.ts` therefore takes the English meanings of German words, and the German ones of English words, from the course, then from a list of usual words, and then from words that share the same Russian meanings. For 926 English words with a card, the last way gave 733 meanings, and 635 of them matched the card. For German it gave 678 of 769, and 599 matched. A word without a sure meaning stays without one. That leaves 6,457 of 23,952 German words with an English meaning, and 6,951 of 23,512 English words with a German one.

Both models are shown as they come, including hair, clothing and jewellery. Only `src/avatar/teeth.ts` changes them: it whitens the teeth and raises Masha's upper row. Maxim's camera sits 60 pixels lower, so his eyes are at the height of Masha's. The camera has no perspective and uses the frame of the still portraits, so the image can fade out above the live model within a second. The model holds still during the fade, or both would show side by side. The light in the textures is painted for this view. The renderer draws up to twice the displayed resolution on a GPU. FXAA was rejected because it blurs hair and lashes.

`src/avatar/motion.ts` moves the head, the shoulders and the eyelids without repeating itself. Every swing has its own width and duration, and the eyes blink about 19 times a minute at uneven intervals. Fixed sine waves were rejected, because the eye notices their rhythm. Each expression also differs a little in strength, angle and speed.

`public/avatar/` holds only Brotli files. `src/avatar/files.ts` unpacks them with defuss-brotli. This cuts Masha and Maxim from 5.83 to 4.20 MB. The build leaves out the 3D models, and the app loads them from Hugging Face like the voices. This makes the published site 11 MB smaller. The app knows size and checksum of each model and keeps it in Cache Storage. Until it arrives, and if it cannot be loaded, the portrait stays. The portraits are WebP and shrink by less than one percent. They are packed only to keep one format. If a host labels `.br` files with `Content-Encoding`, the browser unpacks them first and the app uses them directly.

`public/avatar/de/` and `public/avatar/en/` hold the tutors of the German and the English course. The scripts in `tutor_models/` build them: a portrait over a render of the base head gives the face its shape and its colours. Modelling by hand in Blender was rejected, because nobody could repeat it for the next language. `test/tutors.test.ts` checks that they have the same bones and face shapes as Masha.

Each tutor stands in a place of their own: Masha in a café, Maxim in a park in Moscow, Marie on the market square of a German village, Michi in a beer tent, Mary at the Golden Gate Bridge and Max on a ranch. `public/backdrops/` holds the pictures, and the name of the file is the `id` of the tutor. They are out of focus like the background of a portrait, and the typical things stand at the sides, because the tutor covers the middle. `scripts/backdrop.ts` had them painted.

The names of the tutors stand in the language of the course everywhere in the interface, such as "Маша" for a learner who reads English. Reading the name belongs to learning the language. Only translated sentences and the instruction for the chat model use the other spelling.

`src/learning/gender.ts` recasts a dialogue for the teacher's and the learner's gender. Each file in `src/dialogues/` lists only the words that change in its language. A test checks that each listed form occurs in the written line.

## On-device chat

A user action starts the download. The loader pins the revision, verifies the runtime script with SHA-256 before importing it from a Blob and uses the runtime's GGUF reader and Cache Storage. That reader downloads the weights itself, so unlike all other models they have no checksum of their own. They rely on HTTPS and the pinned revision. Loading requires WebGPU. Messages and translations stay in memory.

The tutor measures the prompt with the model tokenizer. It keeps recent complete turns within 2,048 tokens, reserving 64 for the reply. Each decoded prefix replaces the previous text to handle split UTF-8 characters. The level limits the number of sentences in a reply, which also stops at an unexpected script. Prepared recovery phrases are marked. The prompts, examples and prepared lines are in `chat.ts` of each course. For translations it checks the phrasebook first, then the browser's translator. Only in a browser without one it asks the model, in a separate context. Generation and translation share one GPU queue. A new turn cancels a pending translation.

LFM2.5 does not list Russian among its languages. In 12 test sentences the 230M model translated none into German reliably, and both sizes often answered Russian input with fragments. The 350M model answered the same input sensibly in English. `src/local/translate.ts` therefore puts Chrome's on-device translator between the model and the learner. It took about 5 ms per sentence. A larger Russian model would have avoided the detour, but needs a bigger download and a new runtime.

Firefox and Safari have no translator for web pages. On a computer with such a browser the Russian course loads the one that Firefox uses for itself (`src/local/bergamot.ts`). It comes with the chat model, in 72 MB of models from Hugging Face and 5 MB of WebAssembly from the site. Mozilla's own server does not let other sites read the models. The app therefore takes them from a copy at a fixed revision and compares each file with the SHA-256 of Mozilla's original. The engine gave the same sentences in Chromium, Firefox and WebKit, usually within 20 ms. If the download fails, the chat starts without it.

This translator only stands in where Chrome's is missing, because it makes more mistakes. Of 176 chat sentences in six directions 24 were wrong or ungrammatical, and 6 from Chrome. An AI judged them without knowing which translator had written a sentence, and no native speaker has checked them. From English into Russian it was 2 of 36, and into German 6 of 36. The German tutors therefore do not use it. Translations below the sentences do not use it either, because a wrong one teaches the wrong thing. Learners who read English still see the meaning of an answer there, since the model wrote it in English.

The translator takes about 600 MB of memory for both directions, and WebKit needed 880 MB for a moment. Smaller settings of the engine changed nothing. Nobody has tried that on a phone beside the chat model, so phones and tablets do not load it.

The model gets a short description of the tutor and the whole chat, as far as it fits into its context. `persona` in `src/courses/levels.ts` says who the tutor is, that "I" means the tutor and "you" the learner, and how long an answer is at this level. The chat adds nothing to what the learner writes. An earlier version did, and that broke conversations. It put seven sample dialogues in front, added a hidden "Ask me about it." to each statement, repeated what the learner had said and demanded a question at the end of every answer. The model then mixed up both sides: "How was your day?" got the answer "Your day was good".

The description calls the learner "me". The version before said "your friend", and the model took this friend for a third person: "I want to know what your friend does." In 672 answers of whole chats the new wording never did. One exchange stands before the chat, and it must not be a greeting. After "Hi!" and "Hi! Let's talk!" the model took the hello of the learner for a second one and answered "You know, I'm a bit of a coffee lover". Of 104 openings such as "Hi, Mary." or "How are you?" it answered 52 in a fitting way with that exchange and 102 with the new one. Of 88 questions about "I" and "you" it answered 71 from the right side, before it was 74. Hobbies in the description were rejected, because the model spoke of them in every second answer and even said "I'm just a cat".

In the English course the model answers in the language of the course, and in the German one too if the browser has no translator. The English tutors use the same description as the Russian ones. The German tutors have one in German in `src/courses/de/chat.ts`, with one short exchange as an example. They answered 117 of 160 questions from the right side and 77 of 80 openings. About 6% of their answers were odd German such as "Ich esse meistens Kaffee". With another exchange in front it was a quarter of them. Chrome's translator therefore stays between the German tutors and the learner where the browser has it. Its German comes from the better English of the model. The model is small: it still takes a fact about the learner for its own at times, and it forgets names after several turns. `scripts/e2e/talk.ts` holds a conversation in all three courses and on all levels. At least 70% of the answers must keep the sides apart, less than 10% may repeat the learner, more than 85% of the openings need a fitting answer, and no answer may speak of "your friend". In the last run 86% kept the sides apart in Russian and English and 83% in German, at most 3% were repetitions, and all openings were answered well. An answer had about 5 words at A1 in the Russian course and 9 at B2. There 25% of all words at A1 were outside the first vocabulary of the app, and 31% at B2.

The chat model does not make the quick translations. With the instruction "Translate into simple conversational russian" it returned none of 12 everyday sentences in usable Russian. It repeated the German text, or it answered in Portuguese or Polish. Asked to say the sentence in easy English first, it turned "Can you help me, please?" into "Can I help you?". `src/learning/quick.ts` therefore looks for a card or first sentence of the app, and `intoCourse` in `src/local/translate.ts` asks Chrome's translator for the rest. German goes through English, because the hint that turns "вы" into "ты" works there. A request such as "Can you please help me?" stays formal. Chrome starts only one new pair of languages per click or key. The first version asked for four at once and failed on the first visit. The pairs into Russian come first now, and each further press starts the next one. The translations live in a list of their own and never reach the chat model.

Greetings have prepared lines only where the model hardly speaks the language, which is Russian without a translator. The answers "I'm fine, and you?", "good" and "not so good" have one there too, but only right after "How are you?". In all other chats the model answers every message itself.

The model often greets again in the middle of a chat, and at A1 the first sentence is all that remains. "Hello! I'm just going to sleep." became a second "Привет!". `englishReply` and `speakable` therefore remove a greeting once the chat has begun. They also cut an answer that is longer than the level allows. A call such as "Hey!" does not count as a sentence, or "How about you?" would be cut off behind it. `englishReply` leaves out four more things: offers of help as from a service desk, a sentence that the tutor has said before, the name of the tutor used for the learner ("Hi Mary!"), and "What's on your mind?" after a real sentence. The model added that question to every fourth answer, which changed the topic each time.

The model invents the facts about the teachers, and it does not always fit the message before it. It answered "It was good" with "Nice to meet you too!".

English has one word for "ты" and "вы", and Chrome's translator mixed both. It says "ты" if the sentence starts with "My dear friend,". In 4 of 36 sentences it translated that as "Дорогой друг" without "Мой", so both forms are removed. The course names these words in `src/courses/ru/chat.ts`, and `src/local/translate.ts` adds them and removes them from the translation. It writes every sentence as a man would say it. `src/courses/ru/gender.ts` changes the forms for Masha and for a learner who has chosen the female form.

Chrome's translator takes everyday English word by word. "I'm good, thanks. How about you?" became "Ich bin gut, danke. Wie wäre es mit dir?", and "You're welcome!" became "Du bist willkommen!". `src/learning/idioms.ts` therefore takes such sentences out before the translation, and each course has its own words for them, here "Und dir?". It also puts "I'm good" into words that come out right: "Mir geht es gut". The list comes from the most frequent of 2,507 different sentences of the model. The code ran once in Chrome over 212 sentences and the two courses. Rewriting the German result was rejected, because each translator makes other mistakes there.

Without any translator, as on a phone, the model answers in Russian itself, often with wrong grammar and invented words such as "Любиюсь". There the prompt keeps three short examples and its own sentence for each level. In ten test sentences the plain instruction made these answers longer and no better.

`src/learning/rehearsal.ts` keeps a practice scene on its script as long as the learner says at least 60% of the words of the suggested line. Other input goes to the model. This keeps an A1 scene coherent without judging free answers.

If the tutor's last message belongs to a script, the scene supplies the suggested next line. `src/learning/followup.ts` has prepared lines for small talk, thanks and a farewell. For everything else the chat model writes up to two suggestions in the role of the learner (`learnerPart` in `src/local/tutor.ts`). It hears the last six exchanges, so it knows that the dog is called Rex. One prompt asks for an answer, the other for an opinion and a question. In the last test 94% to 100% of the answers had a suggestion and 48% to 87% had two. The version before knew only the last message and answered each statement with one of three fixed lines. One prompt for a list of suggestions was rejected, because the model repeated the tutor or spoke for it. A sentence that repeats the tutor, names a tutor or is too long for the level is left out. If nothing remains, a prepared line stands there, and so it does without any translator, except in the English course. After a change of topic the scene stops suggesting lines. A learner who returns to the open line still gets the scripted answer.

## Word meanings

`src/learning/pictured.ts` finds the pictures for the words of a sentence. It keeps the 1,347 cards with a picture of their own in an index of defuss-search, which takes about 12 ms to build. Only its word search is used, so no model is loaded. A look at the exact cards was not enough: in the texts of the exercises and tests 769 word forms have a picture only under another form of the word, such as людей under людьми. These forms come from the dictionary. The Russian stemmer finds a few more, but it also joins "цена" (price) and "ценят" (value). Its answer therefore counts only if the dictionary gives both the same meaning or does not know the word.

The pictures stand in the page header beside the level. Their room there is fixed, so no button moves when a line has more of them. On top of the messages they would hide the last answer of the learner, which is on the right too. A window under 1200 pixels has no room left beside a title, so there they stand in the header of the conversation.

`src/courses/ru/told/de-notes.ts` and `en-notes.ts` hold the meaning of each ambiguous word for the lesson lines that contain it, and `src/learning/notes.ts` picks one. They were written once by a large language model with the whole sentence in view. Dictionaries list several meanings, and a learner cannot tell which applies. A test checks that every word of every lesson shows exactly one meaning in both languages. A small model at runtime found the right meaning for only 4 of 16 words. In chat the translated sentence selects among the known meanings. The usual meaning and the dictionary are the fallback. The sentences of the first words work the same way: their translation selects, and the key `a0` holds a meaning that differs from the usual one in the dialogues.

## Worksheets

```mermaid
flowchart LR
  C["One file per level"] --> S["sheet.ts builds the markup"]
  S --> V["Exercises view"]
  S --> W["workbook.html"]
  V --> P["Practice component"]
  W --> P
  P <--> L["localStorage"]
  W --> D["Printer"]
```

One description of a sheet serves the screen and the paper. `src/exercises/sheet.ts` turns it into the worksheet markup of defuss-shadcn, and the Practice component of the library lays fields over it, compares the answers and stores them. Own exercise components were rejected, because they would need a second layout for printing. The solutions stand in the markup, so a learner who looks for them finds them.

The app and the workbook can show the same sheet at once, and the component stores all answers of a sheet together. An old copy therefore overwrote what the learner had drawn in the other window, as soon as they asked for the solution or a check. `src/exercises/answers.ts` now passes new answers on to every open copy. Another way would be to store each answer on its own, but the component of the library does not offer that. If the browser has no more room, the app says so.

npm offers defuss-shadcn up to 0.10.2, and the worksheets came later. A dependency on the GitHub repository downloads 200 MB. The project therefore contains the parts in use, about 750 KB.

The library gives every button a dark border of 2 px where the system asks for more contrast. The user saw tabs, menu and arrows boxed in on Android phones, and Chromium with that request emulated shows the same picture. `scripts/build.ts` switches these rules off, so the app looks the same on every device. People who need strong contrast therefore get nothing extra from that setting. The high-contrast mode of Windows uses other rules, which still apply.

- The Practice component adds its fields to the sheet. defuss-morph would remove them, so the app builds a sheet once per visit and leaves it alone until the learner opens another one or changes the language.
- Fields have numbers in the order of the page. Mixed words and pairs therefore follow a fixed order that depends on neither the language nor chance. Otherwise a stored answer would move to another gap.
- The sheets load with the first visit of the view and are no part of the start.
- `src/workbook.ts` makes the exercises of a page smaller in steps until they fit on A4. A fixed small size was rejected, because most sheets have room for larger print. The screen and the paper have a size each, because the paper has no speaker buttons. The paper is measured at the size of the print, since text breaks differently in the enlarged view. The browser test prints all 133 sheets with a title page and two pages of contents and counts 136 pages.
- `src/exercises/aloud.ts` decides what a speaker button reads. The app and the workbook share it. It replaces single letters by their names, because the voice cannot read them. It splits an explanation such as "Nach в steht" into pieces, so that each voice reads its own language. At an empty gap it leaves out the answer. A test checks that every text of every sheet has something to read in both languages.
- The speakers of a picture stand beside or below it. On top of it they hid most of a small picture. The panel of the app is narrower than A4, so pictures with options stand in two columns there and in three on paper.
- The speaker icon is a mask in the stylesheet. A drawing in each button was rejected, because a sheet has dozens of them.
- The workbook opens in its own window, because the app has a fixed height and would print only the visible part. Both windows share the storage, so a result appears in the app at once.
- A sheet is done with 80 percent of its points. All points would punish a slip in a drawing.

## Level tests

```mermaid
flowchart LR
  B["bank.ts of the course, one row per question"] --> Q["questions.ts draws 20 by seed"]
  Q --> V["Tests view"]
  V --> R["Run: level, seed, answers"]
  R --> E["results.ts counts by part"]
  E --> L["localStorage"]
```

A test is a level, a seed and a list of answers. `questionsOf` in `src/tests/questions.ts` draws the same 20 questions from the same seed, so a reload continues at the same question without storing any question. A random draw at each start was rejected, because it would need a copy of all questions in the storage.

The learner chooses where to start, and each level has its own test. An adaptive test that picks each question by the last answer would be shorter. It needs a measured difficulty for every question, and the project has no such data. 14 of 20 right answers pass. 11 questions have options, 14 at level A0, and the learner writes or says the other answers. Someone who only guesses gets 3 or 4 right and practically never passes.

The levels have not been compared with an official exam. The README therefore calls the result an estimate.

- The questions reuse what the other views have: the word comparison and the microphone of Vocabulary, the voices, and the pictures of the cards. Nothing is marked during a test, because feedback would teach the next answer.
- Russian word order is free. A spoken reply is therefore compared word by word in any order. Its row names words that may be missing or replaced. An added не is always wrong, because it turns the reply into its opposite.
- A word order exercise lists every order that counts as right. Its first tile has a small letter, since a capital would show the beginning.
- What the teacher reads in a listening question is marked as secret, and the portrait does not show it. A word to read aloud becomes a dictation if the learner prefers to write, because copying it would test nothing.
- The Russian voice reads all 439 texts of the tests with the right stress. This was checked in the sounds that the model returns, so none of them is in `src/courses/ru/stress.ts`.

## Conversation state

The [defuss-shadcn Session](https://shadcn.defuss.org/chat/session.html) contains Message and Bubble rows. The Dialogue cursor identifies the latest teacher line. Playback has a separate cursor, bounded by the current suggestion. Typed replies and final transcripts share a comparison with that suggestion. A spoken reply retains its own PCM samples in memory. Audio replays cannot advance the lesson. Selecting a different teacher cancels current audio and releases the previous renderer.

The suggested reply waits until the teacher has said the next line, in a dialogue and in chat. Before that, both appeared together with the sent message. At a window height of 730 pixels they pushed its waveform out of view at once, so a voice message looked like plain text. A stopped line shows the suggestion right away, and so does a page that opens without sound. After a wrong answer it stays for the next try. A reply keeps its recording even if the learner corrects the text by hand or with the suggestion. It was lost before when they had tapped into the field and then spoken, since such text counted as typed. After every spoken reply the field also loses the focus. Otherwise the Russian keyboard opened and pushed the waveform out of view.

A tapped suggestion is treated like a spoken sentence: it waits in the message field, and Enter sends it. Sending it at once was rejected by the user. With the microphone on, the field does not take the focus, so the learner can say the sentence instead and replace it.

`speechOnly` in `src/voice/note.ts` cuts the silence around a recording. The detector alone would lose soft consonants, since it hears them up to a quarter of a second late. The limits therefore move outward to the last frame that is 6 dB louder than the room, by at most 256 ms before and 320 ms after the detected voice.

## Static deployment

```mermaid
flowchart LR
  B["scripts/build.ts"] --> D["dist/"]
  D --> G["GitHub Pages"]
  D --> L["scripts/start.ts on this computer"]
  G --> A["App in the browser"]
  L --> A
  H["Hugging Face"] -- "models, once" --> A
  A <--> O["OPFS and localStorage"]
```

`.github/workflows/pages.yml` builds the site on every push to `main` and hands `dist/` to GitHub Pages. No built file is committed, unlike with a `gh-pages` branch, which would grow by up to 56 MB per release. Only the publishing job may write to Pages. Lint and unit tests run before the build. The browser tests stay in the local gate, because the chat test needs a graphics chip.

All models come from one repository on Hugging Face, `kyr0/slovalibre`. It holds the same bytes as the repositories of the authors, so the app goes on working if one of them disappears. `src/local/mirror.ts` names the repository and its revision. The two libraries in `vendor/` for recognition and speech name it themselves. Only the download goes there. In the code and in Cache Storage a file keeps the address of its author, because a new name would make every learner load all models again. In a browser with the models of the version before, the new version fetched one file, the 3D tutor. A new browser got all 40 files from the repository. The browser tests fail if a request goes to another one.

To change a model, pin the new file in the code and run `bun scripts/models.ts`. Then upload `models/` with `hf upload kyr0/slovalibre models .` and write the new revision into `src/local/mirror.ts`. Older versions of the app keep their revision, so never rewrite the history of that repository.

`dist/` is the published site, without a separate build for local use. `scripts/site.ts` serves it like GitHub Pages: a missing file gives 404, a folder without a slash redirects, and no request changes anything. Only the caching differs. Pages lets a browser keep files for ten minutes, while the local server makes it ask every time, so a new build shows at once.

`bun run dev` watches `src/` and `public/`, builds again after a change and reloads the page over an event stream. The script for this exists only in the answer of that server and never in `dist/`. Replacing single modules in the running page was rejected: a whole build takes less than a second, and a reload always shows the state that a visitor gets.

### Security and privacy

A static host cannot send security headers of our choice, so `src/index.html` carries the Content Security Policy. The page may only load from its own address and from Hugging Face. A browser test checks that a request to another address is refused. Speech, chat messages and progress never leave the browser. Hugging Face sees which model files a browser downloads. Other sites under the same hostname share the storage of the app, for example two projects of one GitHub account.

### Progress

A defuss-db worker stores the reviews in OPFS, in the scope `volna/learner/reviews`. Web Locks serialize the access of several tabs. A review holds the card ID, date, interval, ease, repetitions and lapses. Each grade checks the repetition count that the learner saw, so a second tab cannot grade the same review twice. Bookmarking a card again keeps its interval.

`src/stored.ts` names everything that a course stores. Russian keeps the names from the time when it was the only course. Other courses get their language in front, such as `de:cafe-w0`, because they share the dialogues and would otherwise share the reviews. The worker only stores. The page checks that a card exists, since a worker cannot know the open course. `test/fixtures/ru-ids.txt` lists all 3,526 names of cards, points, dialogues and worksheets, and a test fails if one of them disappears.

`src/learning/backup.ts` writes the reviews, the points of Basics, the completed dialogues, the worksheets and the test results to one JSON file and reads it again. Each course has a section of its own. Files of version 1 are from the time before and count as Russian. A browser can delete the data of a site, and a new address starts empty, so the learner needs a copy in their own hands. Loading merges instead of replacing: the state with more repetitions wins. An old file can therefore never undo newer practice.

## Curriculum

All 136 dialogues share a vocabulary index. Tokenization preserves ё and internal hyphens, folds case and ignores combining stress marks. An exact match reuses the original card ID. Any other form gets a deterministic ASCII ID derived from its spelling. A new unindexed form fails the curriculum checks. Filters select existing cards. A grade affects the same form in every lesson. The built-in review set can reach 2,817 rows including bookmarked lines. Storage reads pages of 1,000.

Each scheduled card uses a [defuss-shadcn Questionnaire](https://shadcn.defuss.org/questionnaire/questionnaire.html) with a recall step and a rating step. The controller handles keyboard selection, native answer validation, skipping and step events. During a turn defuss-morph updates the cue and feedback in place. The controller retains its own fieldsets, current answer and focus. A new card mounts a fresh form. Another practice mode keeps the card, and it keeps the form too if it asks in the same way. Questionnaire draft storage is disabled. Browser preferences include the selected method, mixed rotation index and on-screen keyboard setting.

A mixed review uses the next exercise in a repeating sequence of choice, typing and speech. Explicit ratings pass the check of the repetition count. The rotation advances after a successful mixed grade. Four shuffled choices come from the selected pool, preferring similar word counts, with the full curriculum as fallback. A word of level A0 is compared with other first words. The sampler excludes matching spellings and exact alternative translations in either language. Similar meanings may still exist. Typed text and recognized speech share the same comparison rules, except for numbers.

TinyASR writes numbers as digits, so "Мне двадцать лет" arrives as "Мне 20 лет". `speechMatches` in `src/learning/token.ts` therefore turns the number words of the line into digits whenever the transcript has some. Before that, 18 of 98 readings of the lines with numbers could never match. Turning digits into words was rejected, because Russian numbers change with the case and the transcript does not show which form was said. The writing exercise still asks for the word.

`levelOf` in `src/learning/content.ts` gives each dialogue one level, and `cardLevel` puts a word into the lowest level with a dialogue that needs it. A level per word was rejected, because it would have to be kept up to date by hand for 2,001 cards. The app stores one level for all views. The filter only hides new cards. A card with a review stays in the queue, or its repetition would be lost after a change of the level.

The dialogues of the topic `basics` come first, and a browser without a stored choice opens the first of them. Both Russian voices read all their lines, and TinyASR recognized 144 of 144 readings. They are a topic of their own, so the IDs and reviews of the older dialogues stay the same.

`src/courses/ru/first-words.ts` lists the 277 first words in learning order with one sentence each. 211 of them had a card from the dialogues, and `src/courses/ru/lexicon/essentials.ts` adds the other 66. A separate deck was rejected: the learner would have had to learn "вода" twice. `exampleFor` prefers the short sentence, except in the scope of a dialogue or topic. A test checks that each sentence has at most six words, all from the same group or an earlier one.

`src/learning/alphabet.ts` holds the letters and words of the alphabet, `src/learning/rules.ts` the special rules and `src/learning/challenge.ts` the points. 45 of the 99 words share their picture with a vocabulary card. The other 54 have own pictures. Points are stored per word in localStorage with the local date of the last repetition, separate from the review schedule: a review moves a card into the future, while the challenge wants the same word again on the same day. A clock set back does not open another day. The score in the page header counts words instead of points. All 99 words take 2,079 points and at least seven days, but the first right answers should already show.

The days that are left once came from the word that needs most practice. As long as one of the 99 words was untouched, that was always seven. `summary` now divides the open points by the pace since the first day. Each word stores the day of its first point, because a backup from another browser may hold an earlier one. Scores from before get the latest day that three points a day allow. Today counts toward the pace only when it raises it, so the number does not jump every morning. It never falls below the time that the rule of three a day leaves.

`src/goal.ts` counts up the goal in the page header. The new number waits for the praise, because the card covers the panel and draws the eye. Views only pass the number, so none of them can forget the animation. The glow is a shadow: an element of its own made the page wider on a phone.

`src/courses/ru/tables.ts` holds the tables of numbers, times and prices, and `src/learning/sheets.ts` finds their rows in what the learner says. They share the points, the praise and the microphone with the alphabet, so a row only adds its text and its sign. TinyASR writes "семь тридцать" as "7:30", so spoken text is compared in digits. The longest row wins: "двадцать пять" counts as 25 and not as 5 as well. Typed text must be in words, since a typed 7 would practice nothing. Both Russian voices read all 62 rows with the right stress, and TinyASR recognized 121 of 124 readings. `scripts/sheet-art.ts` draws the pictures from the sign of the row, so a clock cannot show another time than its text.

`src/drill.ts` keeps the microphone on between words. A pause of 640 ms ends a word. On 100 synthetic words Silero heard the voice up to 234 ms after the word had begun, since soft consonants carry little voice. Every recording therefore keeps 512 ms before the first detected voice. The gate also keeps the silence at the end of a turn, so a word that follows at once has the same margin. Frames that arrive while the avatar speaks are dropped, so its voice cannot score. In a check with 14 seconds of table words during playback nothing was counted.

TinyASR often returns nothing for a single word. `src/local/asr.ts` therefore reads a short recording twice: first with the word repeated, then once, each with silence around it. The spoken vocabulary exercise uses the same second reading if the live text does not match. On 62 recorded single words it raised correct results from 21 to 35 and lowered empty ones from 36 to 4. Sentences are read as before. If the two halves of the repeated recording come back in different spellings, such as "Эта книга, это книга", either half may match.

Of the 99 alphabet words, spoken by both local voices through the whole microphone path, 197 of 198 were recognized. With two other synthetic voices it was 48 of 78. The word on display may therefore differ by one sound, in long words by two. That raised the result to 60 of 78 and accepted a wrong word in 15 of 2,940 comparisons. A final voiced consonant counts like its voiceless partner, since both sound the same. All these figures come from synthetic voices, none from learners.

The illustrated review takes one spoken turn per attempt while the microphone stays on. A turn without recognized words does not count. It binds the recognition result to the card captured at onset. The response reveals the Russian and starts reference playback. Switching cards, modes or topics cancels capture, discards the take and invalidates late replies. Recognition ignores capitalization, punctuation, stress, hyphen separators and the ё versus е distinction, preserving word boundaries. Only a user rating updates the schedule.

`scripts/scenery.ts` composes the sceneries behind the page from drawn parts: 38 for the Russian course, 24 for the German and 25 for the English one. Each shows places where people speak the language. They are vector files of about 60 KB each, sharp on any screen, where a photo of that size would need several megabytes. The page loads one at a time. The landmarks stand left and right, because the cards cover the middle. `src/backdrop.ts` shows the pictures at 60% over the page color, with a brighter veil behind the header. The text there keeps a contrast of at least 4.7 to 1 on all of them.

The SVG compiler places local vector drawings into illustrated backgrounds. A word card has its own file. Saved lines reuse their lesson cover. The files are served from the same origin. Rendering and search need no model connection.

## Verification

The unit tests check the curriculum, the texts of all languages, the schedule, storage with simultaneous grades, the progress file, the static server, sample alignment and Silero. `scripts/e2e.ts` runs the built site in Chromium with the real models, in twelve parts side by side. The part `talk` holds conversations with the real chat model in English and checks that the replies fit the topic, that a greeting gets a greeting, that both sides stay apart and that most replies have an answer to suggest. Chromium has no usable translator, so the Russian tutors answer there through the one of Firefox, and the way through Chrome's was tested by hand. The page may not report an error, and any request to an unknown address fails the test.

The browser test speaks with the Russian voice of the app into a microphone that the test controls, and TinyASR has to understand it. One part uses the test microphone of Chrome with a recorded sentence instead. Texts sent to a voice are compared with what is on the screen. The chat part gets real answers from LFM2.5 on a graphics chip. A headless Chromium on macOS reaches it only with `--use-angle=metal`. These synthetic voices cannot show how well learners are understood.
