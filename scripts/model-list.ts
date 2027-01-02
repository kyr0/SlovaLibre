import { translators } from "../src/local/bergamot"
import { files as kartoffel } from "../src/local/kartoffel/files"
import { lidPack } from "../src/local/language"
import { MODEL, chatModels } from "../src/local/lfm"
import { SILERO } from "../src/voice/silero"
// @ts-expect-error The library brings no types for this file.
import { packFor } from "../vendor/tinyasr/asr/models.js"

/** Where the authors of all models published the files that the app uses. */
export async function addresses(): Promise<string[]> {
  // The library of the English and Russian voices lists its files in its source.
  const source = await new Bun.Archive(await Bun.file("vendor/speech/source.tar.gz").bytes()).files("**/manifest.json")
  const listed = [...source].find(([path]) => path.endsWith("src/manifest.json"))
  if (!listed) throw new Error("No list of files in vendor/speech/source.tar.gz")
  const voices: { base: Record<string, string>; assets: Record<string, { repo: string; file: string }> } = JSON.parse(await listed[1].text())
  return [
    chatModels[0].weights,
    MODEL.runtime,
    lidPack.url,
    SILERO.url,
    ...(["en", "de"] as const).map((language) => packFor(language).url),
    ...Object.values(kartoffel).map(({ url }) => url),
    ...Object.values(translators).flatMap((store) => store.urls),
    ...Object.values(voices.assets).map(({ repo, file }) => voices.base[repo] + file),
  ]
}
