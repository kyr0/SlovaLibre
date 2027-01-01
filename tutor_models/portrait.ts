// Has the portrait of a tutor painted over its guide by the image tool of Codex: bun portrait.ts <name> [notes]
// With --behind it changes the finished portrait instead: the hair is tied up, so that neck and clothes behind it show.
// Needs a signed-in Codex command line. It sends the guide, the description in tutors.json and the notes, nothing else.
import { cpSync, mkdirSync, mkdtempSync, readdirSync } from "node:fs"
import { homedir, tmpdir } from "node:os"
import { join } from "node:path"

const behind = process.argv.includes("--behind")
const [name, notes = ""] = process.argv.slice(2).filter((word) => word !== "--behind")
const tutor = (await Bun.file(`${import.meta.dir}/tutors.json`).json())[name]
if (!tutor) throw new Error(`No tutor called ${name} in tutors.json`)
const folder = mkdtempSync(join(tmpdir(), "portrait-"))
cpSync(behind ? `${import.meta.dir}/portraits/${name}.png` : `${import.meta.dir}/work/guide-${name}.png`, `${folder}/guide.png`)
const tied = `Use $imagegen in built-in image_gen tool mode (never the CLI fallback). Make exactly one image with one call and then stop. Do not write any files.
The attached image guide.png is the edit target: a portrait of an invented person who does not exist.
Primary request: tie the hair up tightly behind the head, so that no hair hangs beside the face, the neck or over the clothes. Show what was hidden behind it: the ears, the sides of the neck, the whole collar and both shoulders, continued naturally.
Keep everything else exactly as it is, pixel for pixel: framing (1334 x 1179), position, face, expression, skin, the visible part of the clothes with every stitch, light, and the flat light grey background.${notes ? `\nNotes: ${notes}` : ""}`
const prompt = behind ? tied : `Use $imagegen in built-in image_gen tool mode (never the CLI fallback). Make exactly one image with one call and then stop. Do not write any files.
The attached image guide.png is the edit target: a 3D render of a bald head, used as a layout guide.
Primary request: turn it into a photorealistic studio portrait photograph of an invented person who does not exist: ${tutor.person}.
Keep from the guide, as exactly as possible: the framing and aspect ratio (1334 x 1179), a frontal orthographic view, a perfectly upright head without any tilt or turn, the outline of the face, the position, size and shape of eyes, brows, nose, mouth, chin and ears, the width and height of the neck and shoulders. The shoulders run out of the frame at the left, right and bottom.
Change: real skin with visible pores and natural colour variation, real hair as described (it may rise a little above the head of the guide, but must stay inside the frame with a margin at the top), real clothes as described. Ignore the colours, make-up, stubble and shirt of the guide.
Expression: relaxed and warm, lips closed with the slightest smile, eyes open and looking straight into the camera.
Light: soft, even studio light from the front, slightly stronger from the upper left, gentle shading, no hard shadows, no glare on the skin.
Background: one flat, uniform light grey (#c8c8c8), without gradient or shadow.
Avoid: jewellery, glasses, logos, text, watermark, retouched or plastic skin, blur, visible teeth, resemblance to a known person.${notes ? `\nNotes: ${notes}` : ""}`
const run = Bun.spawn(["codex", "exec", "--json", "--skip-git-repo-check", "-m", process.env.CODEX_MODEL || "gpt-6.1-terra", "-c", "model_reasoning_effort=low", "-s", "read-only", "-C", folder, "-i", `${folder}/guide.png`, "-"], { stdin: new Blob([prompt]), stdout: "pipe", stderr: "pipe" })
const events = (await new Response(run.stdout).text()).split("\n").filter(Boolean).flatMap((line) => { try { return [JSON.parse(line)] } catch { return [] } })
await run.exited
const thread = events.find((event) => event.type === "thread.started")?.thread_id
const made = join(process.env.CODEX_HOME || join(homedir(), ".codex"), "generated_images", String(thread))
const files = (() => { try { return readdirSync(made).filter((file) => /\.(png|webp)$/.test(file)) } catch { return [] } })()
if (!files.length) throw new Error(`No picture came back. ${JSON.stringify(events.slice(-2)).slice(0, 600)} ${(await new Response(run.stderr).text()).slice(-400)}`)
mkdirSync(`${import.meta.dir}/portraits`, { recursive: true })
await Bun.write(`${import.meta.dir}/portraits/${name}${behind ? "-behind" : ""}.png`, Bun.file(join(made, files.at(-1)!)))
console.log(name, "from", join(made, files.at(-1)!))
