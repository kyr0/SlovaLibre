/** Serve the built site on this computer. With --dev it rebuilds after a change of the source and reloads the page. */
import "./bun-version"
import { watch } from "node:fs"
import { serveSite } from "./site"

const dev = process.argv.includes("--dev")
const port = Number(process.env.PORT || 4318)
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("Invalid PORT")
const log = (level: string, ...text: unknown[]) => console.log(new Date().toISOString(), level, ...text)

const build = () => Bun.spawn([process.execPath, "scripts/build.ts"], { stdio: ["ignore", "inherit", "inherit"] }).exited
if (dev && (await build())) process.exit(1)
if (!(await Bun.file("dist/index.html").exists())) {
  console.error("There is no build in dist/. Run `bun run build` first.")
  process.exit(1)
}

const pages = new Set<ReadableStreamDefaultController<string>>()
/** The page gets one more script here. The files in dist/ stay as they are. */
async function reloading(path: string) {
  if (path === "/") {
    const html = await Bun.file("dist/index.html").text()
    return new Response(html.replace("</body>", '<script src="dev-reload.js"></script></body>'), { headers: { "content-type": "text/html;charset=utf-8", "cache-control": "no-cache" } })
  }
  if (path === "/dev-reload.js")
    return new Response('new EventSource("dev-reload").onmessage = () => location.reload()\n', { headers: { "content-type": "text/javascript" } })
  if (path !== "/dev-reload") return undefined
  let page: ReadableStreamDefaultController<string>
  const events = new ReadableStream<string>({
    start: (controller) => void pages.add((page = controller)),
    cancel: () => void pages.delete(page),
  })
  return new Response(events, { headers: { "content-type": "text/event-stream", "cache-control": "no-cache" } })
}
const site = serveSite({ root: "dist", port, extra: dev ? reloading : undefined })
log("INFO", "SlovaLibre http://127.0.0.1:" + site.port)

if (dev) {
  let timer: Timer | undefined
  let work = Promise.resolve()
  // An editor often writes a file in several steps.
  const changed = () => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      work = work.then(async () => {
        if (await build()) return log("ERROR", "build failed, the page keeps the last version")
        for (const page of pages) page.enqueue("data: reload\n\n")
      })
    }, 200)
  }
  for (const folder of ["src", "public"]) watch(folder, { recursive: true }, changed)
}
for (const name of ["SIGINT", "SIGTERM"] as const)
  process.once(name, async () => {
    await site.stop(true)
    process.exit(0)
  })
