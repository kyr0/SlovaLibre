import "./bun-version"
import { mkdir } from "node:fs/promises"
import { dirname } from "node:path"
import { brotliDecompressSync } from "node:zlib"
import { modelFile } from "./model-cache"
import { addresses } from "./model-list"

/**
 * Copies every model that the app loads from Hugging Face to models/, byte for byte and in the folders of its origin.
 * The repository kyr0/slovalibre on Hugging Face holds this copy, and the app loads from there. So it goes on working
 * when an author removes a model. After a change run `bun scripts/models.ts && hf upload kyr0/slovalibre models .` and
 * write the new revision into src/local/mirror.ts.
 */
const target = "models/"
const host = "https://huggingface.co/"

/** What each origin is for and under which terms it may be passed on. A new origin without an entry stops the script. */
const origins: Record<string, { use: string; license: string }> = {
  "LiquidAI/LFM2.5-350M-GGUF": { use: "Answers in the chat", license: "LFM Open License 1.0" },
  "spaces/webml-community/lfm2-webgpu-kernels": { use: "Runs the chat model on the graphics chip", license: "none stated by the author" },
  "TelegramMessenger/TinyASR": { use: "Understands speech in Russian, English and German", license: "Apache-2.0" },
  "Narsil/silero": { use: "Notices when somebody speaks", license: "MIT, from [snakers4/silero-vad](https://github.com/snakers4/silero-vad)" },
  "kyr0/fastText-pq-dno": { use: "Recognizes the language of a text", license: "CC BY-SA 3.0" },
  "region23/tiny-vanya": { use: "Russian voices", license: "Dialogs OpenRAIL for the voices and the stress dictionary, Apache-2.0 for the code" },
  "SebastianBodza/Kartoffel-TinyVoca-Nano": { use: "German voices", license: "CC BY 4.0, its pronunciation rules Apache-2.0" },
  "KittenML/kitten-tts-2-nano": { use: "English voices", license: "Apache-2.0" },
  "dewan-sl/kitten-tts-2-text": { use: "Pronunciation for the English and the Russian voices", license: "Apache-2.0, MIT, BSD and GPL-3.0-or-later, see its README" },
  "midudev/firefox-translations": { use: "Translates in the Russian chat", license: "MPL-2.0" },
}
/** Terms, credits and settings belong to a model as well. */
const papers = /^(?:readme|licen[sc]e|notice|sha256sums|config\.json)/i

type Found = { rfilename: string; size: number; blobId: string; lfs?: { sha256: string } }
const hex = (algorithm: "sha1" | "sha256", ...parts: (string | Uint8Array)[]) => parts.reduce((hash: Bun.CryptoHasher, part) => hash.update(part), new Bun.CryptoHasher(algorithm)).digest("hex")

const wanted = new Map<string, { revision: string; files: Set<string> }>()
for (const url of await addresses()) {
  const [, name, revision, file] = /^https:\/\/huggingface\.co\/(.+?)\/resolve\/([\da-f]{40})\/(.+)$/.exec(url)!
  const entry = wanted.get(name) ?? { revision, files: new Set() }
  if (entry.revision !== revision) throw new Error(`Two versions of ${name}`)
  wanted.set(name, entry)
  entry.files.add(file)
}

const sums: string[] = []
const rows: string[] = []
let bytes = 0
for (const [name, { revision, files }] of wanted) {
  const origin = origins[name]
  if (!origin) throw new Error(`Describe ${name} in scripts/models.ts`)
  const space = name.startsWith("spaces/")
  const answer = await fetch(`${host}api/${space ? "" : "models/"}${name}/revision/${revision}?blobs=true`)
  if (!answer.ok) throw new Error(`${answer.status} ${name}`)
  const { siblings } = (await answer.json()) as { siblings: Found[] }
  let size = 0
  for (const found of siblings.filter(({ rfilename }) => files.delete(rfilename) || papers.test(rfilename))) {
    const data = await Bun.file(await modelFile(`${host}${name}/resolve/${revision}/${found.rfilename}`)).bytes()
    // Hugging Face knows large files by their SHA-256 and the others by their Git hash.
    const same = found.lfs ? hex("sha256", data) === found.lfs.sha256 : hex("sha1", `blob ${data.length}\0`, data) === found.blobId
    if (!same) throw new Error(`Another content than on Hugging Face: ${name}/${found.rfilename}`)
    const path = `${name}/${found.rfilename}`
    await mkdir(dirname(target + path), { recursive: true })
    await Bun.write(target + path, data)
    sums.push(`${hex("sha256", data)}  ${path}`)
    size += data.length
  }
  if (files.size) throw new Error(`Missing at ${name}: ${[...files].join(", ")}`)
  bytes += size
  rows.push(`| [\`${name}\`](${host}${name}/tree/${revision}) | \`${revision.slice(0, 7)}\` | ${origin.use} | ${origin.license} | ${(size / 1e6).toFixed(1)} |`)
  console.log(new Date().toISOString(), "INFO copied", name, "MB=" + (size / 1e6).toFixed(1))
}

// The tutors as the app ships them, and unpacked for other programs.
const tutors = new Map<string, Uint8Array>([["NOTICE.txt", await Bun.file("public/avatar/NOTICE.txt").bytes()]])
for (const path of [...new Bun.Glob("*/*.glb.br").scanSync("public/avatar")].sort()) {
  const packed = await Bun.file("public/avatar/" + path).bytes()
  tutors.set(path, packed)
  tutors.set(path.replace(/\.br$/, ""), brotliDecompressSync(packed))
}
for (const [path, data] of tutors) {
  await Bun.write(`${target}avatars/${path}`, data)
  sums.push(`${hex("sha256", data)}  avatars/${path}`)
  bytes += data.length
}

await Bun.write(target + "SHA256SUMS", sums.sort((a, b) => a.slice(66).localeCompare(b.slice(66), "en")).join("\n") + "\n")
await Bun.write(
  target + "README.md",
  `---
license: other
license_name: see-each-folder
language: [ru, de, en]
tags: [backup, text-to-speech, automatic-speech-recognition, translation]
---

# Models of SlovaLibre

Every model of [SlovaLibre](https://github.com/kyr0/SlovaLibre), an app that teaches Russian, German and English in the browser. It loads them from here, so it goes on working if one of them disappears elsewhere. Nothing here is changed: each file has the same bytes as the version that the app uses, and lies in the folder of its origin.

**Every folder keeps its original license and its authors.** The license files and model cards of the origins lie beside the models. If you look for one of these models, please use the original.

| Origin and folder | Version | Use in the app | License | MB |
| --- | --- | --- | --- | ---: |
${rows.join("\n")}
| \`avatars\` | | The six tutors in 3D, packed with Brotli as in the app and unpacked | CC0 1.0, see \`avatars/NOTICE.txt\` | ${([...tutors.values()].reduce((sum, { length }) => sum + length, 0) / 1e6).toFixed(1)} |

## Check the files

\`\`\`bash
shasum -a 256 -c SHA256SUMS
\`\`\`

## Use the copy

Replace the start of the address of a model. The rest stays the same.

\`\`\`text
https://huggingface.co/<origin>/resolve/<version>/<file>
https://huggingface.co/kyr0/slovalibre/resolve/main/<origin>/<file>
\`\`\`
`,
)
console.log(new Date().toISOString(), "INFO copied all models", "files=" + sums.length, "MB=" + (bytes / 1e6).toFixed(1))
