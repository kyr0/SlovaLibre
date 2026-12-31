/** `bun run start` serves the build and `bun run dev` shows a change of the source without a reload by hand. */
import { strict as assert } from "node:assert"
import { cp, mkdir, readdir, rm, symlink } from "node:fs/promises"
import { chromium } from "playwright-core"

// Work on a copy, because the development server rebuilds dist/ and the other parts of the test use that folder.
const copy = "tmp/e2e-dev-" + process.pid
const skip = new Set(["dist", "tmp", "var", "output", "node_modules", ".git", ".env"])
await mkdir(copy, { recursive: true })
const names = (await readdir(".")).filter((name) => !skip.has(name))
await Promise.all(names.map((name) => cp(name, copy + "/" + name, { recursive: true })))
await symlink(process.cwd() + "/node_modules", copy + "/node_modules")

/** Start the server like a user and wait until it reports its address. */
async function start(...args: string[]) {
  const probe = Bun.serve({ hostname: "127.0.0.1", port: 0, fetch: () => new Response() })
  const port = String(probe.port)
  await probe.stop(true)
  const child = Bun.spawn([process.execPath, "scripts/start.ts", ...args], { cwd: copy, env: { ...process.env, PORT: port }, stdout: "pipe", stderr: "inherit" })
  let log = ""
  const reading = (async () => {
    for await (const part of child.stdout.pipeThrough(new TextDecoderStream())) log += part
  })()
  // The build takes a second, or many beside the other parts.
  for (let i = 0; !log.includes("http://") && i < 1200; i++) await Bun.sleep(50)
  assert.match(log, new RegExp(`^\\S+Z INFO SlovaLibre http://127\\.0\\.0\\.1:${port}$`, "m"))
  return {
    url: `http://127.0.0.1:${port}/`,
    async stop() {
      child.kill("SIGTERM")
      assert.equal(await child.exited, 0)
      await reading
    },
  }
}
const started = performance.now()
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, args: ["--disable-webgl"] })
try {
  // Without a build there is nothing to serve, and the message says what to do.
  const early = Bun.spawnSync([process.execPath, "scripts/start.ts"], { cwd: copy })
  assert.equal(early.exitCode, 1)
  assert.match(early.stderr.toString(), /bun run build/)

  const dev = await start("--dev")
  const page = await browser.newPage()
  await page.goto(dev.url)
  await page.waitForSelector("#abc")
  const html = await Bun.file(copy + "/src/index.html").text()
  await Bun.write(copy + "/src/index.html", html.replace(/<title>.*?<\/title>/, "<title>Changed while running</title>"))
  await page.waitForFunction(() => document.title === "Changed while running", undefined, { timeout: 20000 })
  await page.waitForSelector("#abc")
  // The build itself has no trace of the development server, so it can go online as it is.
  assert(!(await Bun.file(copy + "/dist/index.html").text()).includes("dev-reload"))
  await page.close()
  await dev.stop()

  const plain = await start()
  assert.equal((await fetch(plain.url)).status, 200)
  assert.equal((await fetch(plain.url + "dev-reload.js")).status, 404)
  await plain.stop()
  const seconds = Math.round((performance.now() - started) / 1000)
  await Bun.write("output/e2e-server.json", JSON.stringify({ name: "server", seconds }, null, 2))
  console.log(new Date().toISOString(), "INFO passed server", `seconds=${seconds}`)
} finally {
  await browser.close()
  await rm(copy, { recursive: true, force: true })
}
