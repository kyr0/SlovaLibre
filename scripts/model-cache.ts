import { rename } from "node:fs/promises"
import type { Page } from "playwright-core"

const running = new Map<string, Promise<string>>()
/** A local copy of a published model file. The first call downloads it. Each address names a fixed revision. */
export function modelFile(url: string) {
  const file = running.get(url) ?? load(url)
  running.set(url, file)
  return file
}
async function load(url: string) {
  const path = "tmp/models/" + new Bun.CryptoHasher("sha256").update(url).digest("hex")
  if (await Bun.file(path).exists()) return path
  const response = await fetch(url)
  if (!response.ok) throw new Error(response.status + " " + url)
  // A stopped download must not look like a complete file. Tests of several processes can run at the same time.
  const part = path + "." + process.pid
  await Bun.write(part, response)
  await rename(part, path)
  return path
}

/** Answer the model downloads from the local copies, so that a browser test loads the real voices without fetching
 * 90 MB every time. The browser still runs its own download and checksum code. */
export const serveModels = (page: Page) =>
  page.route("https://huggingface.co/**", async (route) =>
    route.fulfill({ path: await modelFile(route.request().url()), headers: { "access-control-allow-origin": "*" } }),
  )
