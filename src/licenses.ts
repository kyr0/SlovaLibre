import type { Native } from "./learning/content"

type Text = Record<Native, string>
type Entry = { name: string; use: Text; license: string | Text; source: string; text?: string }
const both = (text: string): Text => ({ en: text, de: text })

/**
 * Works of others that the app contains or downloads. `text` is a file in the build. ASSETS.md has the details.
 * VERIFIED: The list is kept by hand, because package metadata knows neither the models nor the pictures.
 */
export const licenses: { title: Text; entries: Entry[] }[] = [
  {
    title: { en: "AI models", de: "KI-Modelle" },
    entries: [
      { name: "LFM2.5-350M", use: { en: "Answers in chat", de: "Antworten im Chat" }, license: "LFM Open License 1.0", source: "https://huggingface.co/LiquidAI/LFM2.5-350M-GGUF" },
      { name: "TinyASR", use: { en: "Speech recognition", de: "Spracherkennung" }, license: "Apache-2.0", source: "https://huggingface.co/TelegramMessenger/TinyASR", text: "asr/native/LICENSE" },
      { name: "Silero VAD", use: { en: "Detects when you speak", de: "Erkennt, wann du sprichst" }, license: "MIT", source: "https://github.com/snakers4/silero-vad" },
      { name: "Tiny Vanya", use: { en: "Russian voices", de: "Russische Stimmen" }, license: "Dialogs OpenRAIL", source: "https://huggingface.co/region23/tiny-vanya", text: "tts/licenses/Dialogs-OpenRAIL.txt" },
      { name: "Kartoffel TinyVoca Nano", use: { en: "German voices, by Sebastian Bodza", de: "Deutsche Stimmen, von Sebastian Bodza" }, license: "CC BY 4.0", source: "https://huggingface.co/SebastianBodza/Kartoffel-TinyVoca-Nano", text: "kartoffel/NOTICE.txt" },
      { name: "Kitten TTS 2 Nano", use: { en: "English voices", de: "Englische Stimmen" }, license: "Apache-2.0", source: "https://huggingface.co/KittenML/kitten-tts-2-nano", text: "tts/licenses/README.txt" },
      { name: "defuss-lid", use: { en: "Recognizes the language of a text", de: "Erkennt die Sprache eines Textes" }, license: "MIT, CC BY-SA 3.0, Apache-2.0", source: "https://lid.defuss.org/", text: "lid-notice.txt" },
    ],
  },
  {
    title: { en: "Pictures, words and font", de: "Bilder, Wörter und Schrift" },
    entries: [
      { name: "Twemoji", use: { en: "Illustrations, adapted. © Twitter and contributors", de: "Illustrationen, bearbeitet. © Twitter und Mitwirkende" }, license: "CC BY 4.0", source: "https://github.com/jdecked/twemoji" },
      { name: "OpenRussian", use: { en: "Dictionary under your messages", de: "Wörterbuch unter deinen Nachrichten" }, license: "CC BY-SA 4.0", source: "https://github.com/Badestrand/russian-dictionary", text: "dictionary/NOTICE.txt" },
      { name: "MPFB, TalkingHead", use: { en: "Base of the 3D models of Masha and Maxim. The brand on his jacket belongs to its owner", de: "Grundlage der 3D-Modelle von Mascha und Maxim. Die Marke auf seiner Jacke gehört ihrem Inhaber" }, license: "CC0", source: "https://github.com/met4citizen/TalkingHead", text: "avatar/NOTICE.txt" },
      { name: "Lucide", use: { en: "Icons", de: "Symbole" }, license: "ISC", source: "https://lucide.dev", text: "licenses/lucide.txt" },
      { name: "Manrope", use: { en: "Font", de: "Schrift" }, license: "OFL-1.1", source: "https://github.com/sharanda/manrope", text: "licenses/manrope.txt" },
    ],
  },
  {
    title: both("Software"),
    entries: [
      { name: "eSpeak NG", use: { en: "Pronunciation of words", de: "Aussprache von Wörtern" }, license: "GPL-3.0-or-later", source: "https://github.com/espeak-ng/espeak-ng", text: "tts/licenses/README.txt" },
      { name: "defuss-audio-processors", use: { en: "Clean voices and microphone", de: "Klare Stimmen und Aufnahmen" }, license: "GPL-3.0-or-later", source: "https://github.com/kyr0/defuss-audio-processors", text: "dsp/LICENSE.txt" },
      { name: "dizione", use: { en: "German pronunciation rules", de: "Deutsche Ausspracheregeln" }, license: "Apache-2.0", source: "https://github.com/n4ze3m/dizione", text: "kartoffel/LICENSE-dizione.txt" },
      { name: "ONNX Runtime", use: { en: "Runs the voices and the voice detection", de: "Führt Stimmen und Sprechpausenerkennung aus" }, license: "MIT", source: "https://github.com/microsoft/onnxruntime", text: "tts/licenses/ONNX-ThirdPartyNotices.txt" },
      { name: "three.js", use: { en: "Draws the teachers in 3D", de: "Zeichnet die Lehrkräfte in 3D" }, license: "MIT", source: "https://threejs.org", text: "licenses/three.txt" },
      { name: "defuss-shadcn", use: { en: "Buttons, dialogs and other controls", de: "Schaltflächen, Dialoge und andere Bedienelemente" }, license: "MIT", source: "https://github.com/kyr0/defuss-shadcn", text: "licenses/defuss-shadcn.txt" },
      { name: "defuss-morph", use: { en: "Changes only the parts of the page that differ", de: "Ändert nur die Teile der Seite, die sich unterscheiden" }, license: "MIT", source: "https://github.com/kyr0/defuss-morph", text: "licenses/defuss-morph.txt" },
      { name: "defuss-query", use: { en: "Finds and changes parts of the page", de: "Findet und ändert Teile der Seite" }, license: "MIT", source: "https://github.com/kyr0/defuss-query", text: "licenses/defuss-query.txt" },
      { name: "defuss-vad", use: { en: "Detects when you speak", de: "Erkennt, wann du sprichst" }, license: "MIT", source: "https://github.com/kyr0/defuss", text: "licenses/defuss-vad.txt" },
      { name: "defuss-db", use: { en: "Stores your progress", de: "Speichert deinen Lernstand" }, license: "MIT", source: "https://github.com/kyr0/defuss", text: "licenses/defuss-db.txt" },
      { name: "defuss-dbsonl", use: { en: "File format of the progress", de: "Dateiformat des Lernstands" }, license: "MIT", source: "https://github.com/kyr0/defuss-dbjsonl", text: "licenses/defuss-dbsonl.txt" },
      { name: "defuss-dson", use: { en: "Reads and writes the stored data", de: "Liest und schreibt die gespeicherten Daten" }, license: "MIT", source: "https://github.com/kyr0/defuss-dson", text: "licenses/defuss-dson.txt" },
      { name: "defuss-dataview", use: { en: "Sorts and filters stored data", de: "Sortiert und filtert gespeicherte Daten" }, license: "MIT", source: "https://github.com/kyr0/defuss-dataview", text: "licenses/defuss-dataview.txt" },
      { name: "defuss-storage", use: { en: "Files in the browser", de: "Dateien im Browser" }, license: "MIT", source: "https://github.com/kyr0/defuss", text: "licenses/defuss-storage.txt" },
      { name: "defuss-search", use: { en: "Finds the pictures for the words of a sentence", de: "Findet die Bilder zu den Wörtern eines Satzes" }, license: "MIT", source: "https://github.com/kyr0/defuss", text: "licenses/defuss-search.txt" },
      { name: "defuss-lexicalsearch", use: { en: "Search by words", de: "Suche nach Wörtern" }, license: "MIT", source: "https://github.com/kyr0/defuss", text: "licenses/defuss-lexicalsearch.txt" },
      { name: "defuss-vectorsearch", use: { en: "Search by meaning", de: "Suche nach Bedeutung" }, license: "MIT", source: "https://github.com/kyr0/defuss", text: "licenses/defuss-vectorsearch.txt" },
      { name: "defuss-brotli", use: { en: "Unpacks downloads", de: "Entpackt Downloads" }, license: "MIT", source: "https://github.com/kyr0/defuss", text: "licenses/defuss-brotli.txt" },
      { name: "Dexie.js", use: { en: "Storage in the browser", de: "Speicher im Browser" }, license: "Apache-2.0", source: "https://dexie.org", text: "licenses/dexie.txt" },
      { name: "fake-indexeddb", use: { en: "Storage for browsers without a database", de: "Speicher für Browser ohne Datenbank" }, license: "Apache-2.0", source: "https://github.com/dumbmatter/fakeIndexedDB", text: "licenses/fake-indexeddb.txt" },
    ],
  },
]
/** Source code that comes with the app, as the GPL demands. */
export const sources = [
  ["SlovaLibre", "https://github.com/kyr0/SlovaLibre"],
  ["TTS · eSpeak NG", "tts/source.tar.gz"],
  ["TinyASR", "asr/source.tar.gz"],
]
