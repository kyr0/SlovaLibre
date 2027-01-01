/**
 * Record what the two tutors of a course say after a right answer, with the local voices of the app: public/voice/<course>/.
 * Usage: bun scripts/build.ts && bun scripts/praise.ts <language>
 * It prints what a speech recognizer understood, so that an unclear clip stands out. Needs lame on the PATH.
 */
import "./bun-version"
import { mkdir } from "node:fs/promises"
import { choose } from "./course"
import { openSite } from "./e2e/page"

const language = Bun.argv[2]
if (!language) throw new Error("Pass the language of the course")
choose(language)
const { praises, praiseClip } = await import("../src/learning/praise")
const { course } = await import("../src/courses/chosen")
if (course.language !== language) throw new Error("No such course: " + language)

const { page, url, close } = await openSite({ microphone: false })
await page.addInitScript((language) => localStorage.setItem("learning", language), language)
await page.goto(url)
const built = await Bun.build({ entrypoints: ["scripts/praise-page.ts"], target: "browser" })
// The page allows scripts from a blob only.
await page.evaluate(async (script) => void (await import(URL.createObjectURL(new Blob([script], { type: "text/javascript" })))), await built.outputs[0]!.text())
const record = (text: string, teacher: string): Promise<{ samples: string; rate: number; heard: { text: string; same: boolean } }> =>
  page.evaluate(([text, teacher]) => (window as any).record(text, teacher), [text, teacher] as const)
let bytes = 0
for (const teacher of ["f", "m"] as const)
  for (const praise of praises) {
    // Every take has another melody, so an unclear one gets a second and a third chance.
    let take = await record(praise.text, teacher)
    for (let i = 0; i < 3 && !take.heard.same; i++) take = await record(praise.text, teacher)
    const { samples, rate, heard } = take
    const path = "public/" + praiseClip(praise, teacher)
    await mkdir(path.slice(0, path.lastIndexOf("/")), { recursive: true })
    const lame = Bun.spawnSync(["lame", "--quiet", "-r", "-s", String(rate / 1000), "--bitwidth", "16", "--signed", "--little-endian", "-m", "m", "-b", "64", "--resample", "24", "-", path], { stdin: Buffer.from(samples, "base64") })
    if (lame.exitCode) throw new Error(lame.stderr.toString())
    bytes += Bun.file(path).size
    console.log(new Date().toISOString(), heard.same ? "INFO" : "WARN", `${teacher} ${praise.text} → ${heard.text}`)
  }
await close()
console.log(new Date().toISOString(), "INFO praise", `clips=${praises.length * 2} KB=${Math.round(bytes / 1000)}`)
