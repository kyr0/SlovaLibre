import "./bun-version"
import { buildTTS } from "./tts-build"
import { cp, rm, mkdir, readdir, rename } from "node:fs/promises"
import { basename } from "node:path"
const pages = Bun.argv.includes("--static")
// Build next to the finished files and swap at the end. A running app would otherwise miss its files for seconds.
const target = pages ? "dist/pages" : "dist"
// Chats and social networks only load the preview picture from a complete address.
const site = process.env.SITE_URL && new URL(process.env.SITE_URL.replace(/\/*$/, "/"))
const work = pages ? "tmp/build-pages" : "tmp/build"
const dest = pages ? work : work + "/public"
await rm(work, { recursive: true, force: true })
await mkdir(dest, { recursive: true })
async function bundle(config: Parameters<typeof Bun.build>[0]) {
  const build = await Bun.build({ minify: true, ...config })
  if (!build.success) throw new AggregateError(build.logs, "Bundle failed")
}
// Fail closed even for ignored, untracked files accidentally copied into public/.
async function checkModels(root: string) {
  for (const path of await readdir(root, { recursive: true })) {
    if (
      /\.(?:gguf|onnx(?:[._]data)?|safetensors|tflite|pt|pth|bin|ckpt|mlmodel|dlid|cld3q|npz|tzf)(?:\.gz)?$/i.test(
        path,
      )
    )
      throw new Error("Remove model data from " + root + "/: " + path)
  }
}
await checkModels("public")
// Backups such as _tutor.glb, archives and .DS_Store stay out of the app.
await cp("public", dest, { recursive: true, filter: (path) => !/^[._]|\.zip$/.test(basename(path)) })
await cp("LICENSE", dest + "/LICENSE.txt")
await buildTTS(dest)
await cp("vendor/tinyasr/asr", dest + "/asr", { recursive: true })
await cp("vendor/tinyasr/source.tar.gz", dest + "/asr/source.tar.gz")
for (const file of ["lexicon.tsv.gz", "NOTICE.txt", "LICENSE-dizione.txt"])
  await cp("vendor/kartoffel/" + file, dest + "/kartoffel/" + file)
await cp("node_modules/defuss-lid/NOTICE.md", dest + "/lid-notice.txt", { dereference: true })
await cp("node_modules/defuss-lid/LICENSE", dest + "/lid-license.txt", { dereference: true })
await cp("node_modules/defuss-lid/licenses", dest + "/licenses", { recursive: true, dereference: true })
for (const [name, work] of [
  ["lucide", "lucide"],
  ["manrope", "@fontsource-variable/manrope"],
  ["three", "three"],
])
  await cp("node_modules/" + work + "/LICENSE", dest + "/licenses/" + name + ".txt", { dereference: true })
const audio = "node_modules/defuss-audio-processors/"
for (const file of [
  "analysis/loudness_meter",
  "effects/gate",
  "effects/limiter",
  "effects/parametric_eq",
  "effects/plate",
  "effects/reverb",
  "effects/sidechain_compressor",
])
  await cp(audio + "wasm/" + file + ".wasm", dest + "/dsp/" + basename(file) + ".wasm", { dereference: true })
for (const file of ["LICENSE", "THIRD_PARTY.txt"])
  await cp(audio + file, dest + "/dsp/" + basename(file, ".txt") + ".txt", { dereference: true })
await cp("node_modules/defuss-brotli/dist/decompressor.wasm", dest + "/brotli/decompressor.wasm", { dereference: true })
await cp("node_modules/defuss-brotli/LICENSE", dest + "/brotli/LICENSE.txt", { dereference: true })
await cp("node_modules/defuss-brotli/THIRD_PARTY_NOTICES.txt", dest + "/brotli/THIRD_PARTY_NOTICES.txt", { dereference: true })
// DBSONL loads the native lock for the build host at runtime.
if (!pages)
  await cp("node_modules/@lickle", work + "/node_modules/@lickle", { recursive: true, dereference: true })
for (const [file, out] of Object.entries({
  "src/index.html": "index.html",
  "src/theme.css": "theme.css",
  "node_modules/onnxruntime-web/dist/ort-wasm-simd-threaded.wasm": "ort-wasm-simd-threaded.wasm",
  "node_modules/onnxruntime-web/dist/ort-wasm-simd-threaded.mjs": "ort-wasm-simd-threaded.mjs",
  "node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2": "latin.woff2",
  "node_modules/@fontsource-variable/manrope/files/manrope-cyrillic-wght-normal.woff2": "cyrillic.woff2",
}))
  await cp(file, dest + "/" + out, { dereference: true })
const base = "node_modules/defuss-shadcn/dist/components/"
const styles = [
  "core",
  "button",
  "badge",
  "card",
  "dialog",
  "switch",
  "input",
  "label",
  "select",
  "progress",
  "questionnaire",
  "avatar",
  "message",
  "bubble",
  "session",
  "form",
  "accordion",
]
await Bun.write(
  dest + "/components.css",
  (
    await Promise.all(
      styles.map((name) => Bun.file(base + (name === "core" ? "" : name + "/") + name + ".min.css").text()),
    )
  ).join("\n"),
)
if (site) {
  const html = await Bun.file(dest + "/index.html").text()
  await Bun.write(
    dest + "/index.html",
    html.replace(
      '<meta property="og:image" content="og.png" />',
      `<meta property="og:url" content="${site}" />\n    <meta property="og:image" content="${new URL("og.png", site)}" />`,
    ),
  )
}
if (pages) await Bun.write(dest + "/.nojekyll", "")
else
  await bundle({
    entrypoints: ["vendor/defuss-backplane/src/russian/cli.ts"],
    target: "bun",
    outdir: work,
    naming: "server.js",
  })
await bundle({ entrypoints: ["src/voice/mic-worklet.ts", "src/voice/volume-worklet.ts"], target: "browser", outdir: dest })
await bundle({
  entrypoints: ["src/local/kartoffel/worker.ts"],
  target: "browser",
  format: "esm",
  outdir: dest + "/kartoffel",
})
await bundle({
  entrypoints: pages ? ["src/app.ts", "src/local-data.ts"] : ["src/app.ts"],
  define: { VOLNA_STATIC: String(pages) },
  target: "browser",
  format: "esm",
  outdir: dest,
  splitting: true,
  external: ["node:*"],
})
await checkModels(dest)
await rm(work + "-old", { recursive: true, force: true })
await mkdir("dist", { recursive: true })
await rename(target, work + "-old").catch(() => {})
await rename(work, target)
await rm(work + "-old", { recursive: true, force: true })
// Lets a static server rooted at dist/ open the app too.
if (pages)
  await Bun.write(
    "dist/index.html",
    '<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=pages/"><title>SlovaLibre</title><a href="pages/">SlovaLibre</a>\n',
  )
console.log(new Date().toISOString(), "INFO built", target)
