import { afterAll, beforeAll, expect, test } from "bun:test"
import { mkdtemp, rm } from "node:fs/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { serveSite } from "../scripts/site"

let work = ""
let site: ReturnType<typeof serveSite>
beforeAll(async () => {
  work = await mkdtemp(join(tmpdir(), "volna-site-"))
  for (const [path, text] of Object.entries({ "secret.txt": "secret", "site/index.html": "<p>home", "site/app.js": "1", "site/a/index.html": "<p>a", "site/m.wasm": "2", "site/x.br": "3" }))
    await Bun.write(join(work, path), text)
  site = serveSite({ root: join(work, "site"), port: 0, base: "/app/" })
})
afterAll(async () => {
  await site.stop(true)
  await rm(work, { recursive: true, force: true })
})
const get = (path: string, init?: RequestInit) => fetch(site.url.origin + path, { redirect: "manual", ...init })

test("the local site answers like GitHub Pages", async () => {
  expect(await (await get("/app/")).text()).toBe("<p>home")
  for (const [path, type] of [["", "text/html"], ["app.js", "text/javascript"], ["m.wasm", "application/wasm"]])
    expect((await get("/app/" + path)).headers.get("content-type")).toStartWith(type)
  // The app unpacks these files itself, so the browser must not.
  expect((await get("/app/x.br")).headers.get("content-encoding")).toBeNull()
  for (const [path, to] of [["/app", "/app/"], ["/app/a", "/app/a/"]]) {
    const answer = await get(path)
    expect([answer.status, new URL(answer.headers.get("location")!, site.url).pathname]).toEqual([301, to])
  }
})

test("it serves nothing but the files of the site", async () => {
  for (const path of ["/", "/app/missing", "/app/a/missing/", "/app/..%2fsecret.txt", "/app/%2e%2e%2fsecret.txt", "/app/%", "/site/index.html"])
    expect([path, (await get(path)).status]).toEqual([path, 404])
  expect((await get("/app/", { method: "POST" })).status).toBe(405)
})
