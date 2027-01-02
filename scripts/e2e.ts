/** Use the built site like a learner, in Chromium. The parts do not depend on each other and run side by side. */
import "./bun-version"
import { readdir, rm } from "node:fs/promises"
import { availableParallelism } from "node:os"
import { models } from "../src/avatar/files"
import { mirrored, ownFile } from "../src/local/mirror"
import { modelFile } from "./model-cache"
import { addresses } from "./model-list"

// The parts share the models on this disk. After a change each of them would download everything at once and run out of time.
await Promise.all([...(await addresses()), ...Object.keys(models).map((file) => ownFile(`avatars/${file}.glb.br`))].map((address) => modelFile(mirrored(address))))
const parts = (await readdir("scripts/e2e")).filter((file) => file.endsWith(".ts") && !file.endsWith("page.ts")).map((file) => file.slice(0, -3))
for (const file of await readdir("output").catch(() => [])) if (file.startsWith("e2e-")) await rm("output/" + file)
// Every part starts a browser with voices of its own. With too many at once a card is gone before a test can look at it.
const queue = parts.toSorted((a, b) => Bun.file(`scripts/e2e/${b}.ts`).size - Bun.file(`scripts/e2e/${a}.ts`).size)
const failed: string[] = []
await Promise.all(
  Array.from({ length: Math.max(2, Math.floor(availableParallelism() / 3)) }, async () => {
    for (let part = queue.shift(); part; part = queue.shift()) if (!(await passed(part))) failed.push(part)
  }),
)
async function passed(part: string) {
  const child = Bun.spawn([process.execPath, "--no-install", `scripts/e2e/${part}.ts`], { stdout: "pipe", stderr: "pipe" })
  const [out, error, code] = await Promise.all([new Response(child.stdout).text(), new Response(child.stderr).text(), child.exited])
  // One part after the other, so that the lines stay readable.
  console.log(`== ${part}\n${out}${error}`)
  return code === 0
}
if (failed.length) {
  console.error(new Date().toISOString(), "ERROR failed", failed.join(", "))
  process.exit(1)
}
console.log(new Date().toISOString(), "INFO browser checks passed")
