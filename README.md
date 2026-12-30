# SlovaLibre

Practice spoken Russian with Masha (Маша) or Maxim (Максим). SlovaLibre includes 100 illustrated dialogues, 1,413 illustrated cards, an illustrated alphabet with 99 words and 979 distinct spoken word forms. Choose a teacher on the portrait. Each has a separate 3D model, facial expressions and voices for Russian, English and German. The voices run in the browser and read every line live.

## Run with Bun

Install [Bun](https://bun.sh/) 1.5.0 or newer on the machine that will run SlovaLibre. Older versions cannot unpack the voice archives. With [mise](https://mise.jdx.dev/), `make setup` installs the pinned version and the dependencies. The build was tested with Bun 1.5.0 on Linux x64. Clone the repository and run the following commands in it.

```sh
bun install --frozen-lockfile
bun run dev
```

Open [SlovaLibre](http://127.0.0.1:4318). The first command installs dependencies. The second builds the client and server, then runs the server in the foreground. Stop with Ctrl+C. For later sessions use `bun run start`. To run it in the background instead, use `make start` and `make stop`. `make start` builds first and prints the address. `make log` shows the output. After source changes run `bun run dev` again. Build on the target operating system since the database uses native file locking.

## Static hosting

To build for a project path such as `/volna/`, run these commands.

```sh
bun install --frozen-lockfile
bun run build:static
```

Publish only the contents of `dist/pages/`, including `.nojekyll`, to GitHub Pages or another trusted HTTPS origin. No SlovaLibre process runs on the host. `bun run build` creates the same static files next to the server build. To try them locally, serve `dist/` with any static server, for example `python3 -m http.server 8080 --bind 127.0.0.1 --directory dist`, and open `http://127.0.0.1:8080`. Opening the files via `file://` will not work. Use a current browser with OPFS and Web Locks. Each origin and browser profile has its own deck, separate from Bun's local database. Clearing site data removes it.

To show the logo when someone shares a link, set `SITE_URL` in `.env` to the public address before building. Chats and social networks only load the preview picture from a complete address. The site has a web manifest, so browsers can install SlovaLibre as an app. It still needs its server or website to start.

External providers are optional. If enabled in **Settings**, the browser sends text or audio directly to the chosen services. They must accept browser connections. Use [the provider guide](PROVIDERS.md) for protocols and restrictions. You can practice the entire scripted curriculum without a provider by using typing, local recording and the voices on this device.

**Protect your keys.** Prefer Bun for permanent credentials. Browser keys stay in session storage by default. **Keep keys on this device** opts into localStorage. **Forget keys** clears the saved keys. Neither store protects against scripts running on the same origin. On GitHub Pages other projects under the same hostname share that origin. Use only a trusted origin, dedicated restricted credentials and low spending limits. Never put keys in the build or the repository.

## Alphabet

**Alphabet** is the first section. Its table shows all 33 letters, each with three short words, a picture for every word and a hint on the sound.

- **Listen.** Tap the speaker next to a word and the teacher says it. The arrows show the other words of the letter.
- **Speak or type.** Tap the microphone once and say words from the table, one after another. The microphone stays on and waits while the teacher speaks. You can type a word instead. After two tries without a recognized word, a short tip suggests speaking a little slower.
- **Praise.** After a right word you hear a short mallet sound at once. Then the teacher praises you aloud, each time with another of 40 short Russian phrases, and says the word again, then its translation. A pause of half a second separates them. The card shows the phrase with its translation. Masha and Maxim each have their own recordings, so praise needs no download. In the alphabet the teacher repeats the word only if the voice is already stored, so an answer never starts a download.
- **Points.** A right word turns green and scores a point. Three repetitions of a word count per day, and the goal is 21. The whole challenge therefore takes at least seven days. The points stay in this browser.
- **Special rules.** The second tab explains stress, soft and hard consonants, silent letters and other exceptions in English or German, with examples to hear.

## Choose a situation

Each dialogue has two named roles and six alternating turns. Every Russian turn has at most seven words. Tap **All lessons** and filter by topic, or search for a title, line or expression in Russian, English or German. Russian search accepts е in place of ё. With German selected, for example, searching for Klavier finds the piano lesson.

| Lessons | Topic | What you can practice |
| --- | --- | --- |
| 01 to 06 | First conversations | Introductions, a café, directions, a market, weekend plans, tickets |
| 07 to 20 | Children and parents | Hunger, thirst, the toilet, feeling cold, fear, sadness, anger, play, a fall, school, apologies, boundaries, permission and bedtime |
| 21 to 30 | Teen life and friends | Homework, tests, a phone charger, meeting friends, dance, gaming, a crush, making up, photo privacy and pocket money |
| 31 to 38 | Life as a couple | Waking up, work, coming home late, quiet time, dates, keys, misunderstandings and affection |
| 39 to 48 | Home and hygiene | Getting up, clothes, washing hands, teeth, showers, baths, laundry, cleaning, tidying and rubbish |
| 49 to 62 | Meals and groceries | Breakfast, lunch, dinner, tea, groceries, checkout, bakery, restaurant, payment, pizza delivery, cooking, setting the table and washing up |
| 63 to 71 | Hobbies and free time | The park, weather, relaxing, guitar, piano, television, radio, dog walks and inviting friends |
| 72 to 77 | Work and errands | Trying on clothes, sending a parcel, haircuts, office email, neighbors and asking someone to repeat a phrase |
| 78 to 92 | Transport and vacations | Bus, tram, taxi, train, metro, vacation plans, packing, flights, luggage, hotels, the beach and sightseeing |
| 93 to 100 | Health and doctor visits | Feeling ill, appointments, reception, symptoms, allergies, pharmacy, dentist and asking for help |

## Practice without credentials

- **Lesson title.** The Russian title sits under the English or German heading. A speaker button beside each reads it aloud.
- **Dialogue.** Starting a lesson reads its first line aloud. The conversation starts with one teacher message on the left and a suggested reply on the right under **You could say**. Tap the teacher's line to hear it. Tap your line to hear and send it. The speakers beside its text and its translation only read them aloud. Under each Russian word is its one meaning in this sentence, and below the sentence its usual translation. The **Translation** switch hides both.
- **Words.** The list shows the vocabulary of the lesson with pictures and starts practice with it. Each word and each translation there has a speaker.
- **Your reply.** Type in Russian and press Enter, or speak. Matching the suggestion advances the scene and plays the next teacher line. The chat preserves earlier attempts. A different reply lets you try again or choose **Continue**.
- **Roles.** Masha plays female roles and Maxim male ones. Choose in Settings under **About you** whether you are a woman or a man. This sets your roles, your voice and your picture. You can enter your name there too, otherwise the app calls you **You**. The Russian endings and forms of address follow both choices, for example устал or устала. The browser remembers your choice.
- **Volume.** The speaker button in the portrait opens a slider from 0 to 150%. 0% is silent. Above 100% a compressor holds the peaks, so speech gets louder without crackling. The browser remembers the volume.
- **Sound.** Complete lines play equally loud, without the high tone of the Russian voice model and with a hint of room. The Russian voices speak about 15% slower than their library, and the player calls this pace 1×. The microphone gets a low cut, a gentle noise gate and a fixed gain for quiet speech.
- **Microphone.** One microphone serves every view. Switch it on in the header, beside a text field or with the key **M**, and it stays open while you change views. The same buttons and **M** switch it off again. While you type in a text field, M is a letter.
- **Speaking.** Switch the microphone on in Lessons or Chat and wait until the text field asks you to speak. The app shows it when sound really arrives from the device. A pause ends your sentence, and its text appears in the field. Press Enter to send it, correct it, or speak again to replace it. Switching the microphone off during a sentence ends the sentence, and its text still arrives. In lessons the app does not listen while the teacher speaks. Switch on **Send spoken messages automatically** in Settings to talk without Enter. **Pause to end a turn** sets how long the pause must be.
- **Speech.** With ASR the chat shows your actual transcript. Below each Russian word you say or type is its translation, from its card or from the built-in dictionary with about 250,000 word forms. Sounds without recognizable words are ignored. In lessons your reply keeps the recording, and its play button replays it. Silence before, between and after your words is cut away. Without ASR the reply contains the recording only. The comparison checks the words, without grading pronunciation. Recordings and transcripts stay in memory until you restart or change lessons, or reload the page.
- **Vocabulary.** Use the previous and next buttons under the portrait to move through due cards without grading them. The teacher reads the new card aloud. Tap the picture next to the lesson title to see the scene and to practice the words of its dialogue. Choose **Vocabulary** to review across lessons. **All cards** opens a searchable list with audio. Bookmarked lines share their scene's illustration. Use **Words only** for single forms, including short words and the actual Russian endings you heard.
- **Audio.** The voices on this device read by default. The first line loads its voice and shows the progress: about 58 MB for Russian and 44 MB more for the second teacher, 30 MB for German or 23 MB for English. After that they work offline. Each time a line gets a slightly different pace, and in Russian and German also a different pitch and melody, so it never sounds exactly the same twice. You can play both roles for imitation: Masha reads your lines if you chose a female role, and Maxim if you chose a male one. Translations follow the same rule. The teachers' speech is synthetic everywhere.

## Illustrated review

The 600 original cards cover words and useful expressions. 166 of the 979 distinct spoken forms are among them. Another 813 cards cover the rest. A form such as рублей has its own card alongside the dictionary entry рубль. Identical spellings share one schedule everywhere. Images for abstract or ambiguous words serve as memory cues. Use the sentence for context.

Open **Vocabulary** and choose a practice mode in the tabs. **Mixed** is the default. It cycles through multiple choice, typing and speaking after each saved rating. You can also keep one mode throughout a session. The browser remembers the selected mode and the next mixed exercise. All modes share the same review history.

After a right answer you hear a short mallet sound, then the teacher praises you aloud and says the phrase, then its translation. A pause of half a second separates them. A picture with the praise pops up for two seconds and counts your right answers of the day, as in the alphabet. A wrong answer can be tried again. After the second one a tip appears, and after the third the card shows the solution without praise. If you needed several tries, **Hard** is preselected instead of **Good**.

| Mode | How to answer |
| --- | --- |
| Choice | Hear any of the four choices with its speaker button. Choose an answer or press 1 through 4. Press Enter or **Check answer**. |
| Write | Type the Russian word, expression or completed example sentence. The Russian keyboard is always open. You can switch it off in Settings. Press Enter or **Check answer**. |
| Speak | Select **Speak**, wait for **Speak now** and say the word, expression or completed example. The microphone stays on for the next card. A noise without words costs no try. Silero detects when you finish. The first microphone session downloads Silero from Hugging Face and caches it in the browser. With ASR, a check mark indicates a transcript match. Without ASR use **My voice** to compare your recording with the reference. |
| Read | Read the Russian, recall the meaning and choose **Show answer**. |

Typing and speaking show the Russian below the prompt, and its speaker button lets the teacher read it aloud. In multiple choice the Russian is one of the answers, so only the portrait shows it. Switch **Translation** off when you want to recall it yourself. SlovaLibre remembers that choice separately from lessons and chat. The speaker button stays. A sentence with a gap shows a meaning under each word, also under the gap, and its speaker button reads the whole sentence.

The answer includes separate playback buttons for the Russian example and its English or German translation. A blank in a dialogue line helps distinguish inflections when a longer example is available. Typing and speech checks accept capitalization, punctuation and stress differences, and е for ё. Short words can be misheard. Listen to the reference, review the complete example or try speaking again.

**Show answer** also works when you cannot use a microphone or do not know the answer. A wrong or skipped written answer highlights **Again**. Only an explicit rating sets the next review. **Again**, **Hard**, **Good** and **Easy** preview the interval. Checking an answer, playing audio or changing modes never grades a card.

When upgrading, stop the old server. SlovaLibre was called Volna before. The data directory, the settings and the service in `make` keep the old name, so nothing is lost. Keep the existing `var/volna/` directory or point `VOLNA_DATA` at its absolute path. Existing card and line IDs are unchanged. Lessons and cards have no recordings any more. If you chose them in Settings before, the voice on this device now reads.

## Chat

### Voice in the browser

No API key is needed for local voice. After loading the local chat model, switch the microphone on and wait until the text field asks you to speak. Speak Russian. Speak over the teacher to interrupt. With automatic sending the app waits for the teacher to finish. Headphones help prevent echo. Tap the speaker behind a message or its translation to hear it again. The round arrow beside the model choice restarts the chat and leaves a scene. Turn off **Read chat replies automatically** in Settings for manual playback only.

- **Voice input** defaults to TinyASR INT4 after local Silero detection. It always listens for Russian, in the chat too, and never guesses the language. It can mishear very short phrases and names. Type the message if needed, or if you want to ask something in your own language. **Record only** lets you compare your voice in exercises without transcription.
- **Speech models.** Choose **Download speech models** in a lesson, in Vocabulary or in Settings under **AI models** to store voice detection, recognition and voices in this browser in advance. You can also download each one separately. When all of them are stored, lessons, cards and chat switch to local speech. You can still pick another service in Settings afterwards. The bin next to a stored model deletes that one, chat models included. **Remove all downloads** deletes everything, voice detection too.
- **Read aloud** defaults to local synthesis. Expand **Local voices** to choose the Russian and English voice for the current teacher. German has one voice for each teacher. Switch teachers to change the other set. Scripted lines use their own language. For generated replies defuss-lid chooses among Russian, German and English for each sentence. If you select **TTS · API** without a speech provider, the voice on this device reads too. On-device chat keeps both speech engines local even when API speech is selected for other modes.
- Use HTTPS or localhost with WebAssembly SIMD and microphone permission. Models download directly from Hugging Face when needed. The browser caches them where supported. First use needs network access and enough storage. Clearing site data removes caches and local progress. The chat model's **Remove download** button only clears the chat model and its runtime.

| First use | Approximate transfer | Masha | Maxim |
| --- | ---: | --- | --- |
| TinyASR for Russian, including Silero | 36 MB | | |
| Tiny Vanya INT8, Russian | 58 MB | F1 | M1 |
| Kartoffel TinyVoca Nano, German | 30 MB | s13 | m07, 15% faster |
| Kitten TTS 2 Nano INT4, English | 23 MB | Eleanor | Otis |

A second Russian speaker adds about 44 MB. Voice packs share some resources. See [model and runtime notices](ASSETS.md) before redistribution.

### On device

Choose **Chat**, **On device**, then **Load model**. This mode is the default when no chat provider is configured. It works in the static build and the Bun app. Use HTTPS or localhost and a browser with WebGPU and graphics acceleration. The browser downloads LFM2.5-350M QAD Q4_0 (219 MB) and its WebGPU runtime from Hugging Face on demand. Once downloaded, the model loads from the cache by itself whenever you open SlovaLibre. **Remove download** clears its saved files. Browsers can evict cached data.

Type in your language. In Chrome 138 or later each reply gets its translation and a meaning under every word by itself. Chrome translates on this device and downloads its language packs on first use. The model speaks English much better than Russian, so with this translator it answers in English and Chrome turns the answer into Russian. Other browsers have no such translator. There the model answers in Russian itself, with more mistakes. The words still get meanings from the dictionary, and the model translates the reply. The **Translation** switch above the chat shows or hides all of it, as in a lesson. Change the language in the top bar to see the other translation.

Select **Practice** with the lesson title to rehearse a scene. The teacher opens with one simple sentence, such as "Do you want to meet today?", and you agree on a time and a place. **You could say** suggests your next line, with the same role, word meanings and translation as in a lesson. Tap it to hear and send it. The speaker buttons beside the Russian text and the translation only read them aloud. While you follow the scene, the script answers and suggests. For anything else the model does. A suggestion always answers the last message of the teacher, so it follows you to a new topic. Chat without a scene has suggestions too.

Chat is experimental on this small model. It can misunderstand the input or answer beside the point. Chrome often translates "you" formally. If the model produces no usable Russian, SlovaLibre labels a prepared response **Practice phrase**.

- **Voice.** Choose **Start voice chat** in the chat or under the portrait. What you say appears in the message field, as described under **Speaking** above. Speech never overwrites text that you typed or corrected.
- **Russian keyboard.** It has the standard layout and appears above the message field while you type in a lesson or in chat. Its keys show capital letters and write small ones. The comma and the question mark sit beside the space bar. A switch in Settings turns it off.
- **Reading aloud.** A speaker button follows each message and each translation, your own included. A suggested opening is read in your voice while the avatar listens, and then the avatar replies.
- **Change of teacher.** The conversation continues with the new name and voice.
- **History.** The conversation stays in memory only. Translations are made on this device, and **Words** shows matching cards only. Local chat and API chat are two separate conversations.

### API chat

For a static build, use **Settings**. For Bun, copy `.env.example` to `.env`, set `OPENAI_API_KEY` for the three defaults and restart Bun. Choose **API chat** to use the configured chat provider. You can keep both speech engines local. In that case the provider receives the chat text you send, and the microphone audio stays in the browser. Settings shows the configured drivers. It cannot verify credentials or model access.

In a new chat, select **Practice** with the current lesson title for guided role-play. The teacher opens as the first speaker. You take the second role and can improvise in Russian by text or voice. The header shows your role. The round arrow clears the scene. The scripted lessons use fixed text, while the connected model generates the role-play replies.

For free conversation, type a message or start voice chat. Interrupting the teacher and sending work as in local chat. **Pause to end a turn** in Settings offers three lengths: Fast waits 0.8 seconds, Balanced 1.3 seconds and Extra time 1.9 seconds. The change applies at once. Restarting the chat also clears the in-memory conversation.

After a turn, tap **Words** to see the Russian vocabulary from both speakers, in the same list as in a lesson. Confirm to study it. The app reuses known cards. For unfamiliar words only, it asks the configured chat model for short English and German meanings and a picture cue. This extra request can incur fees. Check the preview for names or other private words before confirming. Definitions are model suggestions, with a generic speech picture when no symbol matches. New words need live TTS for audio. Their cards persist under **New chat words**. The **This chat** selection lasts until you reset the chat or reload.

[Provider setup](PROVIDERS.md) includes independent local and remote endpoints, examples, cancellation semantics and the two streaming WebSocket contracts. Cancelled requests may incur fees. Service providers receive speech or text according to which features you use.

## Development

- `bun run build` emits the entire server and its public directory in `dist/`. Move that directory as a unit to a matching platform. Run `bun server.js` inside it.
- `make setup` installs the locked dependencies and the matching defuss-shadcn component skill. The repository already contains the skill in `.agents/skills/defuss-shadcn/`.
- `make verify` runs TypeScript, oxlint, the Bun test suite, coverage and Chromium against a fresh copy of the build. Set `CHROMIUM_PATH` to a Chromium executable or install the Playwright browser with `bunx playwright-core install chromium`. Browser tests use a file-backed microphone, disposable data and loopback speech services. No API key is required. The first run downloads a Russian and the German voice (90 MB) from Hugging Face into `tmp/models/`.
- `make gate` runs the pinned defuss-vae verifier with the same checks, including source and documentation checks. Use a Git working tree for change tracking. The verifier requires Python 3.9 or later. The application itself runs in Bun.
- `bun scripts/illustrate.ts` rebuilds the SVGs in `public/pictures` and `public/scenes` from the pinned local vector package. `scripts/header-art.ts` draws the header pictures of Alphabet, Chat and Vocabulary. Artwork is bundled. The app never contacts an image service. Add new form translations and image cues in `src/learning/lexicon/`, and alphabet words in `src/learning/alphabet.ts`. The curriculum test rejects uncovered forms, missing images and duplicate cards.
- `src/learning/content.ts` groups the lessons. Edit the adjacent topic files to change the material. Preserve existing lesson IDs and row order when adding lessons to keep old review keys valid. If the local Russian voice stresses a word of a new line wrongly, add the line with an accent mark to `src/learning/stress.ts`.

- `bun scripts/static-test.ts` checks the static build under a project subpath with loopback HTTP providers. Build it first with `bun run build:static` and set `CHROMIUM_PATH` to your Chromium executable.

## Local data and limits

When using Bun, keep `.env` and `var/volna/` private. The server binds to loopback and accepts same-origin browser writes. Its single learner profile is shared by all browsers on this machine. Do not expose it directly on a network. Stop the server before copying the database for backup. `VOLNA_DATA` selects a different path. `PORT` changes the listening port.

WebGL2 enables live expressions and speech animation. Without it, a still render remains visible. AudioWorklet and microphone access require a supported secure browser context, including loopback. Timing, transcription quality, and physical echo cancellation depend on your device, network, language and providers.

See [Architecture](ARCH.md) and [asset provenance](ASSETS.md).

## License

SlovaLibre is free software under the [GNU General Public License, version 3](LICENSE) (`GPL-3.0-only`). Works of others keep their own licenses: the voice and chat models, the 3D models, the illustrations, the dictionary, the font and the libraries. [Assets and provenance](ASSETS.md) lists them, and so does Settings under **Licenses**.
