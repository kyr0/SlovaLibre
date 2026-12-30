# Architecture

The browser owns microphone permission, voice detection, interruption and playback. In server mode the Bun process owns provider credentials, turn orchestration and the review database. Local interruption stops scheduled audio before a network round trip. A cancelled turn can no longer enqueue PCM or commit a speculative answer.

## Browser

```mermaid
flowchart TD
  M["Microphone"] --> W["Resampler and cleaning"]
  W --> V{"Silero hears a voice?"}
  V -- "no" --> W
  V -- "yes" --> R["TinyASR or provider"]
  R --> F["Message field, card or alphabet"]
  F --> A["Lesson script or chat model"]
  A --> S["Local voice or provider"]
  S --> P["Player and avatar"]
```

The UI uses semantic defuss-shadcn components and a local token theme. defuss-query handles selections and events. defuss-morph updates the controls and transcript while the 3D renderer retains its canvas. Keyed SVGs keep icons in the SVG namespace through changes in shape.

A microphone AudioWorklet feeds a windowed-sinc resampler. `src/voice/clean.ts` then applies a low cut at 80 Hz and a noise gate to each frame. Every 32 ms it sends aligned 512-sample frames at 16 kHz to Silero through defuss-vad and 768 samples at 24 kHz to the capture gate. The app serves the WASM runtime. The browser downloads Silero weights from Hugging Face on first use and verifies the SHA-256 even on cache hits. A confirmed onset stops playback first, then sends up to 640 ms of pre-roll followed by speech. By default, forty quiet frames close the turn after 1280 ms, so a learner can pause to think. The learner can select 24 or 60 frames instead. Browser echo cancellation, noise suppression and automatic gain are requested. A recording made for imitation without ASR stays in the browser.

VERIFIED: Quiet speech is raised to about -20 dBFS with one gain per turn, set from its first 320 ms. An automatic level that moved during the sentence made TinyASR lose first words and raised its character errors on quiet speech from 4 to 11 percent. On 99 synthetic Russian sentences the final chain lowered character errors from 7.7 to 5.7 percent for quiet speech and from 16.3 to 13.4 percent with loud fan noise. Normal speech stayed at 3.4 and 3.3 percent. The gate alone made no measurable difference for recognition. It lowers pauses by at most 15 dB, because a hard gate can swallow soft consonants.

VERIFIED: The microphone belongs to the app, not to a view. `src/voice/mic.ts` keeps the device open, and `tune` in `src/app.ts` gives each view its own listener. A microphone per view was rejected, because loading the recognizer alone took more than a second in a test. `src/local/asr.ts` hands the loaded model to the next listener instead, so a change of the view takes about 0.15 seconds. Switching off closes the device, so the sign in the browser disappears. Without a listener, for example in the list of all cards, no frame is processed. An open dialog pauses listening. A failed recognition by a provider switches the microphone off, since the next word would fail again. A failed voice or chat reply does not.

VERIFIED: Lessons, chat and the spoken cards share one way to listen, `listenForSpeech` in `src/app.ts`. Voice detection ends the sentence, and the text waits in the message field. Voice messages that the learner stops by hand were rejected, because their text only appeared after sending. This way a wrong transcript can be corrected first. While the teacher speaks, lessons and cards ignore the microphone, and so does chat with automatic sending. Otherwise an echo could answer for the learner. If the learner starts before the teacher has finished, the sentence counts from 200 ms after the last word of the teacher. In lessons a transcript that differs from the suggestion gets a second reading, as in the vocabulary. The recording keeps 512 ms before and 320 ms after speech and drops the rest.

VERIFIED: `src/voice/mic.ts` asks the learner to speak only after the first frame with a non-zero sample. An opened device can deliver digital zeros first, and speech would be lost there. After 1.6 seconds of zeros it stops waiting, since a muted microphone sends nothing else.

The player schedules mono PCM on one AudioContext. Complete lines from local synthesis and the recorded praise first pass through `src/voice/polish.ts`. Streamed API speech plays unchanged. Each mood takes effect at the scheduled start of its clip. Four continuously blended visemes follow the energy and frequency balance of playing audio. The speech shapes of the model pull the corners of the mouth down, so the avatar raises a smile with every open shape. They are acoustic estimates. Seven facial poses also drive brows, eyes and head motion. Software renderers skip idle movement. Replaying a learner recording skips the tutor analyser.

VERIFIED: The volume goes up to 150%. `src/voice/loudness.ts` puts the sidechain compressor of defuss-audio-processors behind the gain of the player. It works as a peak limiter with 2 ms of lookahead at -1 dB, so up to 100% nothing changes. On 25 synthetic lines a gain of 2 made speech 1.47 times as loud with no peak above -0.4 dB. A plain gain of 1.5 clipped all 25. The live mode of the library needs shared memory and so an isolated page. A static host cannot send those headers, so `src/voice/volume-worklet.ts` runs the same engine in a small worklet of our own. If it does not load, the volume stops at 100%.

VERIFIED: Tiny Vanya adds a steady tone at 12 kHz, half its sample rate, to every Russian line. In Chromium it reached -50 dBFS, up to 52 dB above its surroundings. At 0.7× speed it moves down to 8.4 kHz. `polish.ts` therefore works on the clip before playback changes its speed: a low cut at 70 Hz and a high cut at 10.5 kHz, a compressor, one gain to -14 LUFS and a limiter at -1 dBTP. The tone falls below -100 dB. A room of about half a second, 32 dB below the voice, plays beside it and bypasses the analyser, so the avatar closes its mouth on time.

VERIFIED: `src/local/speech.ts` asks the Russian voice model for 0.85 of its pace. Both voices then take 17 to 18% longer. The model stretches the speech itself, so the voice keeps its natural pitch. A slower playback rate would lower it.

VERIFIED: The voice library lowers both Russian voices by three semitones. For Masha's voice F1 this made 7.5% of the loud frames rough in 36 lines of the app. At its own pitch it is 3.6%, and a slower pace lowers the share too. `src/local/speech.ts` therefore leaves Masha's pitch unchanged and keeps the lower one for Maxim. The options `pitch` and `range` were added to `vendor/speech` for this and for the variation below.

VERIFIED: The voice models deliver 24 kHz and the player runs at 48 kHz. Chrome connects the samples with straight lines, which left false treble above 12 kHz at -29 dB relative to the voice. `src/voice/double.ts` doubles the rate with a windowed sinc first. The false treble falls to -90 dB for about 2 ms of work per second of speech.

VERIFIED: Lessons and cards have no recordings, only the praise does. The app had 8,134 clips before. They were dropped because they took 84 MB, two of their voices came with unclear terms, and a repeated line always sounded the same. In exchange the first line needs a voice download.

VERIFIED: The voice models read the same text the same way every time. A random seed does not help: only the German model draws random numbers, and they change its sound too little to hear. `src/local/delivery.ts` therefore draws a pace, a pitch and a width of the melody for each line. The pace differs by up to 5%, the pitch by 0.4 semitones. The English voices only accept a pace. In a check with 24 Russian lines TinyASR understood 22 to 23 at both ends of the range and 23 in the middle.

VERIFIED: The Russian model knows two readings of some words and picks one by context. In 23 lines and cards it picked the wrong one, such as `ка́кая` instead of `кака́я`. `src/learning/stress.ts` lists these texts with the right accent. Only a whole text matches, because in another sentence the same letters can have the other reading.

VERIFIED: `src/learning/praise.ts` lists what the teacher says after a right answer in the alphabet and the vocabulary. The clips are recorded with the local voices F1 and M1. Live synthesis was rejected, because praise must come at once, also before a voice is downloaded. A phrase returns after 18 others at the earliest. A sound comes first, because a clip still has to load. `src/voice/chime.ts` renders it once from sine partials of a wooden bar, through the equalizer and plate reverb of defuss-audio-processors. It costs about 30 ms and no download. The praise starts 0.45 seconds later over the last note. After the praise, `say()` in `src/app.ts` schedules the word and then the translation, each 0.5 s after the end of the line before. In the alphabet both lines need voices that are already stored, so a right answer never starts a download.

VERIFIED: A wrong vocabulary answer stays on the card for two more tries. `tryAgain` in `src/app.ts` checks it before the questionnaire moves on, so the rating never appears for an answer that can still be corrected. Recognition can mishear a right answer, so spoken answers get the same three tries, and the learner chooses the rating in any case.

VERIFIED: The processors come from defuss-audio-processors. Its live mode needs SharedArrayBuffer and thus cross-origin isolation headers, which a static host such as GitHub Pages cannot send. SlovaLibre drives the same WebAssembly engines directly. If they fail to load, voices and microphone work unprocessed.

## Browser speech

The gate retains both sample rates through pre-roll. TinyASR uses normalized 16 kHz frames. The optional provider and local replay use the 24 kHz samples. Models and detector initialization precede opening the microphone. Each onset starts a fresh utterance in the prepared workers. A turn ID and cancellation signal fence off late events.

VERIFIED: TinyASR needs a language before decoding, and the app always passes Russian. Decoding the chat in Russian, English and German and picking the most likely text was rejected. Learners speak Russian here, so that choice could only go wrong on short words. One decoder also saves the German model and two workers. Provider recognition gets the same Russian hint. A German TinyASR model stored by an older release is deleted when the app checks its downloads. Typed messages and the voice for generated replies still use text detection. The UI language is independent of speech recognition.

VERIFIED: Voice chat writes its transcript into the message field and focuses it, so Enter sends it. Sending each final transcript at once is faster, but only an option in Settings. Short learner sentences are often misheard, and a wrong transcript costs a whole exchange. A new utterance replaces the waiting text only once it contains words, so noise cannot delete it. Text the learner typed or corrected stays as it is, because the app ignores speech until the field is empty. A provider recognizer receives the same transcription-only request as the exercises.

The suggested openings still start their answer early, while the browser reads them aloud. A sentence buffer consumes cumulative response text once, queues complete sentences in order and flushes the tail at completion. Local speech uses a worker with its own matching ONNX Runtime. Known lesson and translation languages bypass inference. Generated sentences use the verified three-language defuss-lid pack. An unidentified sentence never silently switches to the interface language. The optional API voice runs a separate speak operation per sentence, preserving chat history. PCM from either route goes through the avatar player. Interruption aborts active work and invalidates queued playback.

VERIFIED: Kartoffel-TinyVoca-Nano v0.3.3 reads German, in `src/local/kartoffel/`. A worker of its own runs the two published ONNX graphs in the ONNX Runtime WASM build that the other voices already use. Both teachers share one loaded model. In Chrome on an Apple computer it spoke ten times faster than real time, and TinyASR transcribed six test sentences per voice with 2.8% wrong characters. The browser demo it is based on ships v0.1 in three converted files. The app loads the unchanged files of v0.3.3 from Hugging Face, so a checksum can prove what runs.

VERIFIED: Every clip of this German model starts and ends with a click of a few milliseconds, about 40 dB below the voice. `src/local/kartoffel/edges.ts` removes both and fades each end over 150 ms. The voice m07 leaves only 60 to 90 ms of silence around the speech, where such a fade would swallow a consonant. Its clips get the missing silence first. Maxim's voice runs at 1.15 times the pace of the model. The model does this itself, so the pitch stays.

VERIFIED: The pronunciation code in `src/local/kartoffel/` is a new TypeScript version of the Python package dizione. A JavaScript port already existed, but without a license. Both ran on about 25,000 different texts: all German texts of the app, dictionary and invented words, numbers, dates and random strings. The results agree except where the port fails. It stops on a text that starts with the end of a sentence, and it leaves out words after impossible dates and times.

VERIFIED: The build ships the German dictionary as a 4.5 MB file, because the copy on Hugging Face is uncompressed and has 30 MB. Both have the same content. `german.ts` corrects a few of its words, such as "Café".

VERIFIED: `src/local/packs.ts` lists the VAD, ASR and TTS downloads and asks each library for its own cache state, so the panel in Settings cannot disagree with what the workers load. The panel also lists stored chat models. Each entry can be removed on its own. Downloads run one at a time because each step holds a whole model in memory.

VERIFIED: `src/learning/dictionary.ts` explains words without a card. It loads `public/dictionary/words.dict` (1.2 MB) once, when such a word first appears. The on-device chat model was rejected for this job: in a test on 2026-12-30 it returned wrong words or chatter for most single words.

VERIFIED: Both models are shown as they come, including hair, clothing and jewellery. Only `src/avatar/teeth.ts` changes them: it whitens the teeth and raises Masha's upper row. Maxim's camera sits 60 pixels lower, so his eyes are at the height of Masha's. The camera has no perspective and uses the frame of the still portraits, so the image can fade out above the live model within a second. The model holds still during the fade, or both would show side by side. The light in the textures is painted for this view. The renderer draws up to twice the displayed resolution on a GPU. FXAA was rejected because it blurs hair and lashes.

VERIFIED: `src/avatar/motion.ts` moves the head, the shoulders and the eyelids without repeating itself. Every swing has its own width and duration, and the eyes blink about 19 times a minute at uneven intervals. Fixed sine waves were rejected, because the eye notices their rhythm. Each expression also differs a little in strength, angle and speed.

VERIFIED: `public/avatar/` holds only Brotli files. `src/avatar/files.ts` unpacks them with defuss-brotli. This cuts the two models from 5.83 to 4.20 MB on every host. Compression by the server was rejected, because a static host such as GitHub Pages does not send precompressed Brotli files. The portraits are WebP and shrink by less than one percent. They are packed only to keep one format. If a host labels `.br` files with `Content-Encoding`, the browser unpacks them first and the app uses them directly.

VERIFIED: `src/learning/gender.ts` recasts a dialogue for the teacher's and the learner's gender. It lists only the words that change. A test checks that each listed form occurs in the written line.

## On-device chat

The local tutor runs in the browser in both builds. A user action starts the download. The loader pins both Hugging Face revisions, verifies the runtime script with SHA-256 before importing it from a Blob and uses the runtime's GGUF reader and Cache Storage. That reader downloads the weights itself, so unlike all other models they have no checksum of their own. They rely on HTTPS and the pinned revision. Loading requires WebGPU. The client never switches to a provider on error. Local messages, translations and unsent drafts stay out of provider requests.

The tutor measures the prompt with the model tokenizer. It keeps recent complete turns within 2,048 tokens, reserving 64 for the reply. With the browser's translator it sends only the last four turns, since each may need two translations and the small model loses the thread of longer talks. Each decoded prefix replaces the previous text to handle split UTF-8 characters. The client stops at two sentences or an unexpected script and marks prepared recovery phrases. For translations it checks the phrasebook first, then the browser's translator. Only in a browser without one it asks the model, in a separate context. Generation and translation share one GPU queue. A new turn cancels a pending translation.

VERIFIED: LFM2.5 does not list Russian among its languages. In 12 test sentences the 230M model translated none into German reliably, and both sizes often answered Russian input with fragments. The 350M model answered the same input sensibly in English. `src/local/translate.ts` therefore puts Chrome's on-device translator between the model and the learner. It took about 5 ms per sentence. A larger Russian model would have avoided the detour, but needs a bigger download and a new runtime.

VERIFIED: `src/learning/rehearsal.ts` keeps a practice scene on its script as long as the learner says at least 60% of the words of the suggested line. Other input goes to the model. This keeps an A1 scene coherent without judging free answers.

VERIFIED: The suggested next line depends on the tutor's last message only. If that message belongs to the script, the scene supplies the line. Otherwise `src/learning/followup.ts` answers small talk and statements with prepared lines, and the chat model answers other questions from the last exchange alone. In a comparison on 20 exchanges the model answered questions to the point in most cases, but it repeated statements. An answer that repeats the tutor or runs over 12 words is replaced by a prepared line. After a change of topic the scene stops suggesting lines. A learner who returns to the open line still gets the scripted answer.

## Word meanings

VERIFIED: `src/learning/glosses.ts` holds the meaning of each ambiguous word for the lesson lines that contain it, written once by a large language model with the whole sentence in view. Dictionaries list several meanings, and a learner cannot tell which applies. A test checks that every word of every lesson shows exactly one meaning in both languages. A small model at runtime found the right meaning for only 4 of 16 words. In chat the translated sentence selects among the known meanings. The usual meaning and the dictionary are the fallback.

## Conversation state

The [defuss-shadcn Session](https://shadcn.defuss.org/chat/session.html) contains Message and Bubble rows. The Dialogue cursor identifies the latest teacher line. Playback has a separate cursor, bounded by the current suggestion. Typed replies and final transcripts share a comparison with that suggestion. A spoken reply retains its own PCM samples in memory. Partial transcripts and audio replays cannot advance the lesson. Selecting a different teacher cancels current audio and releases the previous renderer.

## Static deployment

The static build runs the vendored turn controller inside the browser. The direct transport passes local events and PCM buffers to the same controller that Bun uses. A defuss-db worker stores reviews and custom phrases in OPFS. Web Locks serialize database operations. The defuss-store profile separates endpoint preferences from tab credentials and ties them to a common revision. Saving provider settings reloads the document and drops in-memory conversations.

## Curriculum

All 100 dialogues share a vocabulary index. Tokenization preserves ё and internal hyphens, folds case and ignores combining stress marks. An exact match reuses the original card ID. Any other form gets a deterministic ASCII ID derived from its Cyrillic spelling. A new unindexed form fails the curriculum checks. Filters select existing cards. A grade affects the same form in every lesson. The built-in review set can reach 2,013 rows including bookmarked lines. Storage reads pages of 1,000.

Each scheduled card uses a [defuss-shadcn Questionnaire](https://shadcn.defuss.org/questionnaire/questionnaire.html) with a recall step and a rating step. The controller handles keyboard selection, native answer validation, skipping and step events. During a turn defuss-morph updates the cue and feedback in place. The controller retains its own fieldsets, current answer and focus. A new card mounts a fresh form. Questionnaire draft storage is disabled. Browser preferences include the selected method, mixed rotation index and on-screen keyboard setting.

A mixed review uses the next exercise in a repeating sequence of choice, typing and speech. Explicit ratings commit through Backplane's existing revision check. The rotation advances after a successful mixed grade. Four shuffled choices come from the selected pool, preferring similar word counts, with the full curriculum as fallback. The sampler excludes matching spellings and exact alternative translations in either language. Similar meanings may still exist. Typed text and recognized speech share the same comparison rules.

VERIFIED: `src/learning/alphabet.ts` holds the letters and words of the alphabet, `src/learning/rules.ts` the special rules and `src/learning/challenge.ts` the points. 39 of the 99 words share their picture with a vocabulary card. The other 60 have own pictures. Points are stored per word in localStorage with the local date of the last repetition, separate from the review schedule: a review moves a card into the future, while the challenge wants the same word again on the same day. A clock set back does not open another day.

VERIFIED: `src/drill.ts` keeps the microphone on between words. A pause of 640 ms ends a word. On 100 synthetic words Silero heard the voice up to 234 ms after the word had begun, since soft consonants carry little voice. Every recording therefore keeps 512 ms before the first detected voice. The gate also keeps the silence at the end of a turn, so a word that follows at once has the same margin. Frames that arrive while the avatar speaks are dropped, so its voice cannot score. In a check with 14 seconds of table words during playback nothing was counted.

VERIFIED: TinyASR often returns nothing for a single word. `src/local/asr.ts` therefore reads a short recording twice: first with the word repeated, then once, each with silence around it. The spoken vocabulary exercise uses the same second reading if the live text does not match. On 62 recorded single words it raised correct results from 21 to 35 and lowered empty ones from 36 to 4. Sentences are read as before.

VERIFIED: Of the 99 alphabet words, spoken by both local voices through the whole microphone path, 197 of 198 were recognized. With two other synthetic voices it was 48 of 78. The word on display may therefore differ by one sound, in long words by two. That raised the result to 60 of 78 and accepted a wrong word in 15 of 2,940 comparisons. A final voiced consonant counts like its voiceless partner, since both sound the same. All these figures come from synthetic voices, none from learners.

The illustrated review takes one spoken turn per attempt while the microphone stays on. A turn without recognized words does not count. It binds the recognition result to the card captured at onset. A partial hypothesis is feedback only. A final response reveals the Russian and starts reference playback. Switching cards, modes or topics cancels capture, discards the take and invalidates late replies. Without a recognizer the local endpoint triggers the same reveal. Recognition ignores capitalization, punctuation, stress, hyphen separators and the ё versus е distinction, preserving word boundaries. Only a user rating updates the schedule.

The SVG compiler places local vector drawings into illustrated backgrounds. A word card has its own file. Saved lines reuse their lesson cover. The files are served from the same origin. Rendering and search need no model connection.

The optional chat rehearsal sends a lesson ID with each typed or spoken turn. Backplane looks it up in the built-in curriculum and adds the two roles, sample conversation and expressions to the model prompt. Chat text remains in the user role. Starting a new chat clears the ID and the connection history.

## Backplane

The project vendors the [Backplane TypeScript sources](https://github.com/kyr0/defuss-backplane/tree/b474b89ea9430bd87edcb21667c8d5501936536a/src) in `vendor/defuss-backplane/src/`. The original package metadata is preserved as `upstream-package.json`. The `russian/` service embeds the existing database and revision API directly. Its Bun entry point builds only the reachable server modules. The upstream admin console, bot RPC and external deployment tools are outside this listener.

The listener exposes the built assets, `GET /api/state`, `POST /api/reviews` and `/voice` over WebSocket. The browser sends JSON commands and PCM16 frames. Each response includes a monotonically increasing turn ID. For binary replies this is a four-byte little-endian prefix. Stale IDs are ignored even if a provider or the network delivers late audio.

Chat Completions takes one fixed prompt. The turn controller can also answer spoken turns directly. The app does not use that path, the provider tests do. There the first nonempty hypothesis starts a request. Changed hypotheses cancel prior work and coalesce restarts to at most one every 360 ms during speech. Final corrections bypass the timer. The server parses sentence expression tags across token boundaries and strips them from speech and text. For clients requesting server-side speech, incremental synthesizers receive deltas immediately. Fixed-input synthesizers receive short word groups or complete phrases with two ordered requests in flight. Early speech and text stay private until ASR confirms their exact input. This avoids playing an answer to a discarded hypothesis. It cannot remove endpointing or provider latency.

The last ten completed exchanges live in memory per connection. Refreshing or resetting clears them. Raw audio and chat text are not persisted by the service. The review bucket stores card IDs, dates, intervals, ease, repetitions and lapses in the `volna/learner/reviews` scope. Each grade checks the caller's expected repetition count and uses a transactional revision check. A stale write returns HTTP 409. Bookmarking the same card again preserves its interval.

The optional chat vocabulary import sends up to 16 new forms per batch to `POST /api/words`. The chat provider receives a dictionary request separate from the streaming conversation. A batch must return the original forms in order with both glosses and an image cue. The server validates the batch before storing cards in `volna/learner/chatwords`. It maps the symbol to an existing local SVG. The provider cannot choose an asset URL or supply SVG markup. Known words skip inference. A retry reuses any cards already stored. The server retains requested words and meanings, without the surrounding transcript.

## Verification

The provider and turn tests use real HTTP and WebSocket listeners. Progress of one endpoint depends on an event from the next, so a pipeline that waits for the entire transcript or response cannot pass the overlap test. Separate tests check cancellation, ordering, persistence, simultaneous grades, sample alignment and local Silero inference. The browser test uses Chromium with WebGL and a Russian speech fixture. A loopback service supplies deterministic words and audio for protocol tests. These fixtures cannot establish production latency or ASR word error rate.
