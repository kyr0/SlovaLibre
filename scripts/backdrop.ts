/**
 * Has the place behind a tutor painted by the image tool of Codex.
 * Usage: bun scripts/backdrop.ts <maxim|marie|michi|mary|max> [notes]
 * Needs a signed-in Codex command line and cwebp. It sends the description below and the notes, nothing else.
 * The picture goes to public/backdrops/. Look at it before you publish it.
 */
import "./bun-version"
import { mkdtempSync, readdirSync } from "node:fs"
import { homedir, tmpdir } from "node:os"
import { join } from "node:path"

/** Masha sits in the café that came with the first version of the app, so it has no description. */
const places: Record<string, string> = {
  maxim: "a large city park in Moscow on a bright day in early autumn: a wide path between tall birches with white bark and golden leaves, a classic cast-iron park bench and an old street lamp on the left, a white rotunda with columns beside a pond further back on the right",
  marie: "the market square of a small old village in Germany on a sunny late afternoon: half-timbered houses (Fachwerkhäuser) with dark beams, white and ochre walls, steep red tiled roofs and geraniums at the windows on both sides, cobblestones, a stone fountain in the middle distance and two market stalls with vegetables and flowers under striped awnings",
  michi: "the inside of a traditional Bavarian beer tent (Bierzelt) in the early evening: a high tent ceiling draped with long white and blue fabric, green garlands and wreaths with ribbons hanging from it, warm round lamps, long rows of empty wooden beer tables and benches, a few full beer mugs and pretzels on a table at the left, a wooden bandstand in the distance",
  mary: "a viewpoint at the coast in San Francisco on a clear morning, close to the Golden Gate Bridge: one huge orange red tower of the bridge stands in the right quarter of the picture and reaches almost up to its top edge, the thick main cable swings down from it to the left across the sky, the road deck runs along the middle height to the second, smaller tower in the left quarter, which also stands tall against the sky, blue water, green headlands, a little fog far away, coastal grass near the bottom",
  max: "a ranch in the American West at golden hour: a weathered red wooden barn on the left, a long split-rail fence, two brown horses grazing on a wide meadow on the right, a windmill water pump, rolling hills and distant mountains under a big sky",
}
const [name = "", notes = ""] = Bun.argv.slice(2)
const place = places[name]
if (!place) throw new Error("Pass one of " + Object.keys(places).join(", "))
const prompt = `Use $imagegen in built-in image_gen tool mode (never the CLI fallback). Make exactly one image with one call and then stop. Do not write any files.
Primary request: a photorealistic background photograph for a video call. Later a person is placed in front of it, in the middle, and covers the lower middle part. The place is ${place}.
Format: portrait, 4:5.
Composition: taken at eye level, the horizon a little above the middle. The typical things of the place stand in the left and right third and in the upper third, large enough to be recognized in a narrow crop. The middle is calm.
Camera: 50 mm lens, focus close to the camera, so the whole background is softly out of focus like in a portrait, but each thing is still easy to recognize.
Light: soft and warm daylight or lamps from the upper left, natural colors, rich but not oversaturated.
Avoid: people, faces, text, letters, signs, logos, brands, flags, watermark, frames, a table or chair in the middle, distorted buildings.${notes ? `\nNotes: ${notes}` : ""}`
const folder = mkdtempSync(join(tmpdir(), "backdrop-"))
const run = Bun.spawn(["codex", "exec", "--json", "--skip-git-repo-check", "-m", process.env.CODEX_MODEL || "gpt-6.1-terra", "-c", "model_reasoning_effort=low", "-s", "read-only", "-C", folder, "-"], { stdin: new Blob([prompt]), stdout: "pipe", stderr: "pipe" })
const thread = /"thread_id":"([^"]+)"/.exec(await new Response(run.stdout).text())?.[1]
await run.exited
const made = join(process.env.CODEX_HOME || join(homedir(), ".codex"), "generated_images", String(thread))
const files = (() => { try { return readdirSync(made).filter((file) => /\.(png|webp)$/.test(file)) } catch { return [] } })()
if (!files.length) throw new Error("No picture came back. " + (await new Response(run.stderr).text()).slice(-400))
const packed = Bun.spawnSync(["cwebp", "-quiet", "-q", "82", "-resize", "1122", "0", join(made, files.at(-1)!), "-o", `public/backdrops/${name}.webp`])
if (!packed.success) throw new Error("cwebp failed: " + packed.stderr)
console.log(new Date().toISOString(), "INFO backdrop", `name=${name} from=${join(made, files.at(-1)!)}`)
