/** Use the built site like a learner, in Chromium. The parts do not depend on each other and run side by side. */
import "./bun-version"
import { readdir, rm } from "node:fs/promises"

const parts = (await readdir("scripts/e2e")).filter((file) => file.endsWith(".ts") && !file.endsWith("page.ts")).map((file) => file.slice(0, -3))
for (const file of await readdir("output").catch(() => [])) if (file.startsWith("e2e-")) await rm("output/" + file)
const results = await Promise.all(
  parts.map(async (part) => {
    const child = Bun.spawn([process.execPath, "--no-install", `scripts/e2e/${part}.ts`], { stdout: "pipe", stderr: "pipe" })
    const [out, error, code] = await Promise.all([new Response(child.stdout).text(), new Response(child.stderr).text(), child.exited])
    // One part after the other, so that the lines stay readable.
    console.log(`== ${part}\n${out}${error}`)
    return code === 0 ? [] : [part]
  }),
)
const failed = results.flat()
if (failed.length) {
  console.error(new Date().toISOString(), "ERROR failed", failed.join(", "))
  process.exit(1)
}
console.log(new Date().toISOString(), "INFO browser checks passed")
