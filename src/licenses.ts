import type { Key } from "./i18n"

type Entry = { name: string; use: Key; license: string; source: string; text?: string }

/**
 * Works of others that the app contains or downloads. `text` is a file in the build. ASSETS.md has the details.
 * VERIFIED: The list is kept by hand, because package metadata knows neither the models nor the pictures.
 */
export const licenses: { title: Key; entries: Entry[] }[] = [
  {
    title: "AI models",
    entries: [
      { name: "LFM2.5-350M", use: "Answers in chat#license", license: "LFM Open License 1.0", source: "https://huggingface.co/LiquidAI/LFM2.5-350M-GGUF" },
      { name: "Firefox Translations", use: "Translates in the chat", license: "MPL-2.0", source: "https://github.com/mozilla/translations" },
      { name: "TinyASR", use: "Speech recognition", license: "Apache-2.0", source: "https://huggingface.co/TelegramMessenger/TinyASR", text: "asr/native/LICENSE" },
      { name: "Silero VAD", use: "Detects when you speak", license: "MIT", source: "https://github.com/snakers4/silero-vad" },
      { name: "Tiny Vanya", use: "Russian voices", license: "Dialogs OpenRAIL", source: "https://huggingface.co/region23/tiny-vanya", text: "tts/licenses/Dialogs-OpenRAIL.txt" },
      { name: "Kartoffel TinyVoca Nano", use: "German voices, by Sebastian Bodza", license: "CC BY 4.0", source: "https://huggingface.co/SebastianBodza/Kartoffel-TinyVoca-Nano", text: "kartoffel/NOTICE.txt" },
      { name: "Kitten TTS 2 Nano", use: "English voices", license: "Apache-2.0", source: "https://huggingface.co/KittenML/kitten-tts-2-nano", text: "tts/licenses/README.txt" },
      { name: "defuss-lid", use: "Recognizes the language of a text", license: "MIT, CC BY-SA 3.0, Apache-2.0", source: "https://lid.defuss.org/", text: "lid-notice.txt" },
    ],
  },
  {
    title: "Pictures, words and font",
    entries: [
      { name: "Twemoji", use: "Illustrations, adapted. © Twitter and contributors", license: "CC BY 4.0", source: "https://github.com/jdecked/twemoji" },
      { name: "OpenRussian", use: "Russian words under your messages, and the link between German and English ones", license: "CC BY-SA 4.0", source: "https://github.com/Badestrand/russian-dictionary", text: "dictionary/NOTICE.txt" },
      { name: "WikDict, Wiktionary", use: "German and English words under your messages", license: "CC BY-SA 3.0", source: "https://www.wikdict.com", text: "dictionary/NOTICE.txt" },
      { name: "MPFB, TalkingHead", use: "Base of the 3D models of the teachers. The brand on Maxim’s jacket belongs to its owner", license: "CC0", source: "https://github.com/met4citizen/TalkingHead", text: "avatar/NOTICE.txt" },
      { name: "Lucide", use: "Icons", license: "ISC", source: "https://lucide.dev", text: "licenses/lucide.txt" },
      { name: "Manrope", use: "Font", license: "OFL-1.1", source: "https://github.com/sharanda/manrope", text: "licenses/manrope.txt" },
    ],
  },
  {
    title: "Software",
    entries: [
      { name: "eSpeak NG", use: "Pronunciation of words", license: "GPL-3.0-or-later", source: "https://github.com/espeak-ng/espeak-ng", text: "tts/licenses/README.txt" },
      { name: "defuss-audio-processors", use: "Clean voices and microphone", license: "GPL-3.0-or-later", source: "https://github.com/kyr0/defuss-audio-processors", text: "dsp/LICENSE.txt" },
      { name: "dizione", use: "German pronunciation rules", license: "Apache-2.0", source: "https://github.com/n4ze3m/dizione", text: "kartoffel/LICENSE-dizione.txt" },
      { name: "Bergamot Translator", use: "Translates in the chat", license: "MPL-2.0", source: "https://github.com/browsermt/bergamot-translator" },
      { name: "ONNX Runtime", use: "Runs the voices and the voice detection", license: "MIT", source: "https://github.com/microsoft/onnxruntime", text: "tts/licenses/ONNX-ThirdPartyNotices.txt" },
      { name: "three.js", use: "Draws the teachers in 3D", license: "MIT", source: "https://threejs.org", text: "licenses/three.txt" },
      { name: "defuss-shadcn", use: "Buttons, dialogs and other controls", license: "MIT", source: "https://github.com/kyr0/defuss-shadcn", text: "licenses/defuss-shadcn.txt" },
      { name: "defuss-morph", use: "Changes only the parts of the page that differ", license: "MIT", source: "https://github.com/kyr0/defuss-morph", text: "licenses/defuss-morph.txt" },
      { name: "defuss-query", use: "Finds and changes parts of the page", license: "MIT", source: "https://github.com/kyr0/defuss-query", text: "licenses/defuss-query.txt" },
      { name: "defuss-i18n", use: "Texts in several languages", license: "MIT", source: "https://github.com/kyr0/defuss", text: "licenses/defuss-i18n.txt" },
      { name: "defuss-vad", use: "Detects when you speak", license: "MIT", source: "https://github.com/kyr0/defuss", text: "licenses/defuss-vad.txt" },
      { name: "defuss-db", use: "Stores your progress", license: "MIT", source: "https://github.com/kyr0/defuss", text: "licenses/defuss-db.txt" },
      { name: "defuss-dbsonl", use: "File format of the progress", license: "MIT", source: "https://github.com/kyr0/defuss-dbjsonl", text: "licenses/defuss-dbsonl.txt" },
      { name: "defuss-dson", use: "Reads and writes the stored data", license: "MIT", source: "https://github.com/kyr0/defuss-dson", text: "licenses/defuss-dson.txt" },
      { name: "defuss-dataview", use: "Sorts and filters stored data", license: "MIT", source: "https://github.com/kyr0/defuss-dataview", text: "licenses/defuss-dataview.txt" },
      { name: "defuss-storage", use: "Files in the browser", license: "MIT", source: "https://github.com/kyr0/defuss", text: "licenses/defuss-storage.txt" },
      { name: "defuss-search", use: "Finds the pictures for the words of a sentence", license: "MIT", source: "https://github.com/kyr0/defuss", text: "licenses/defuss-search.txt" },
      { name: "defuss-lexicalsearch", use: "Search by words", license: "MIT", source: "https://github.com/kyr0/defuss", text: "licenses/defuss-lexicalsearch.txt" },
      { name: "defuss-vectorsearch", use: "Search by meaning", license: "MIT", source: "https://github.com/kyr0/defuss", text: "licenses/defuss-vectorsearch.txt" },
      { name: "defuss-brotli", use: "Unpacks downloads", license: "MIT", source: "https://github.com/kyr0/defuss", text: "licenses/defuss-brotli.txt" },
      { name: "Dexie.js", use: "Storage in the browser", license: "Apache-2.0", source: "https://dexie.org", text: "licenses/dexie.txt" },
      { name: "fake-indexeddb", use: "Storage for browsers without a database", license: "Apache-2.0", source: "https://github.com/dumbmatter/fakeIndexedDB", text: "licenses/fake-indexeddb.txt" },
    ],
  },
]
/** Source code that comes with the app, as the GPL demands. */
export const sources = [
  ["SlovaLibre", "https://github.com/kyr0/SlovaLibre"],
  ["TTS · eSpeak NG", "tts/source.tar.gz"],
  ["TinyASR", "asr/source.tar.gz"],
]
