import { primeSilero } from "./silero-cache"
import { chromium } from "playwright-core"
import { saidText } from "./shown-text"
import { strict as assert } from "node:assert"
import { resolve } from "node:path"

// Mirror a Pages project URL on a separate origin from the providers.
// Only serve the built directory. No Backplane server or injected state.
const failures: string[] = []
const calls: string[] = []
const pageServer = Bun.serve({
  hostname: "127.0.0.1",
  port: 0,
  fetch(req) {
    const path = new URL(req.url).pathname
    // The whole dist/ directory, as a static server started there exposes it.
    if (path.startsWith("/dist/") && !path.includes(".."))
      return new Response(Bun.file(path.slice(1) + (path.endsWith("/") ? "index.html" : "")))
    if (!path.startsWith("/volna/") || path.includes("..")) {
      failures.push(path)
      return new Response(null, { status: 404 })
    }
    const file = Bun.file("dist/pages/" + (path.slice(7) || "index.html"))
    // Some hosts label .br files, so that the browser unpacks them. The Backplane server in e2e.ts does not.
    return new Response(file, path.endsWith(".br") ? { headers: { "content-encoding": "br" } } : undefined)
  },
})
const headers = {
  "Access-Control-Allow-Origin": pageServer.url.origin,
  "Access-Control-Allow-Headers": "authorization, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
}
const api = Bun.serve({
  hostname: "127.0.0.1",
  port: 0,
  async fetch(req) {
    const path = new URL(req.url).pathname
    if (req.method === "OPTIONS") return new Response(null, { headers })
    calls.push(path)
    if (req.headers.get("authorization") !== "Bearer " + path.slice(1) + "-test")
      failures.push("wrong credential " + path)
    if (path === "/asr") {
      const form = await req.formData()
      if (!(form.get("file") instanceof Blob)) failures.push("audio missing")
      return Response.json({ text: "Можно меню, пожалуйста!" }, { headers })
    }
    if (path === "/llm") {
      const delta = JSON.stringify({ choices: [{ delta: { content: "[happy]Привет! [curious]Как дела?" } }] })
      return new Response("data: " + delta + "\n\ndata: [DONE]\n\n", {
        headers: { ...headers, "content-type": "text/event-stream" },
      })
    }
    const wav = new Uint8Array(await Bun.file("test/fixtures/russian.wav").arrayBuffer())
    return new Response(wav.slice(100, 14500), { headers: { ...headers, "content-type": "audio/pcm" } })
  },
})
const mic = resolve("test/fixtures/russian.wav")
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || undefined,
  args: [
    "--disable-webgl",
    "--disable-webgpu",
    "--use-fake-ui-for-media-stream",
    "--use-fake-device-for-media-stream",
    "--use-file-for-fake-audio-capture=" + mic,
  ],
})
try {
  const p = await browser.newPage({ viewport: { width: 390, height: 844 } })
  p.setDefaultTimeout(11000)
  p.on("pageerror", (err) => failures.push(err.message))
  p.on("response", (r) => {
    if (r.status() >= 400) failures.push(r.url())
  })
  p.on("websocket", (w) => failures.push(w.url()))
  const click = (action: string) =>
    p
      .locator('[data-action="' + action + '"]:visible')
      .first()
      .click()
  await p.goto(pageServer.url.origin + "/dist/")
  await p.waitForURL("**/dist/pages/")
  await p.waitForSelector("#lesson-composer")
  await p.goto(pageServer.url.origin + "/volna/")
  await primeSilero(p)
  await p.waitForSelector("#lesson-composer")
  await click("save-0")
  await p.waitForSelector('[data-action="save-0"][aria-pressed=true]')
  await p.reload()
  await p.waitForSelector('[data-action="save-0"][aria-pressed=true]')
  console.log("Review restored")
  // Points of the alphabet stay in this browser. The rules follow the chosen language.
  await click("alphabet")
  await p.fill("#abc-text", "молоко")
  await p.press("#abc-text", "Enter")
  await p.waitForSelector(".cheer")
  // An earlier version offered "Russian only". Now recognition always is, so the setting falls back to the default.
  await p.evaluate(() => localStorage.setItem("volna:input", "ru"))
  await p.reload()
  await click("alphabet")
  assert.equal(await p.innerText(".abc-total strong"), "1")
  await click("tab-rules")
  assert.match(await p.innerText("#abc h3"), /Letters that look familiar/)
  await click("lessons")
  // Only the voice detector is primed. The other packs offer their own download and one for everything.
  await click("models")
  await p.waitForSelector('#pack-list [data-pack="vad"][data-ready="true"]')
  assert.equal(await p.locator('#pack-list [data-ready="false"] [data-action^="pack-"]').count(), 4)
  assert.match(await p.innerText('[data-action="download-packs"]'), /1[89]\d MB/)
  // A chat model left by an earlier version is listed and can be removed on its own.
  const stored = () => p.evaluate(async () => (await caches.keys()).filter((n) => /lfm|silero|lid/.test(n)))
  await p.keyboard.press("Escape")
  await p.evaluate(async () => {
    const weights =
      "https://huggingface.co/LiquidAI/LFM2.5-230M-GGUF/resolve/03502067c64ce32ac4fe87b0cec0310a1a13d3e9/LFM2.5-230M-Q4_0.gguf"
    await (await caches.open("lfm-demo-230m-v1")).put(weights, new Response("weights"))
  })
  await click("models")
  await click("unpack-lfm-230m")
  await p.waitForSelector('#pack-list [data-pack="lfm-230m"]', { state: "detached" })
  assert(!(await stored()).includes("lfm-demo-230m-v1"))
  assert.equal(await p.locator('#pack-list [data-pack="vad"][data-ready="true"]').count(), 1)
  // Removing everything includes the voice detector.
  await click("clear-packs")
  await p.waitForSelector('#pack-list [data-pack="vad"][data-ready="false"]')
  assert.deepEqual(await stored(), [])
  assert.equal(await p.locator('[data-action="clear-packs"]').count(), 0)
  await primeSilero(p)
  await p.keyboard.press("Escape")
  await click("vocab")
  const card = await p.innerText("#russian")
  assert(await p.locator('#transport [data-action="prev"]').isDisabled())
  await click("next")
  assert.notEqual(await p.innerText("#russian"), card)
  await click("prev")
  assert.equal(await p.innerText("#russian"), card)
  await click("chat")
  assert(await p.locator('[data-action="listen-welcome"]').isEnabled())
  assert.equal(await p.inputValue("#chat-engine"), "local")
  await click("load-model")
  await p.waitForSelector("#intro [role=alert]")
  assert.match(await p.innerText("#intro [role=alert]"), /WebGPU/)
  assert.equal(calls.length, 0)
  await click("lessons")
  await click("settings")
  // Every license text that the settings link to is part of the build.
  await click("settings-licenses")
  const texts = await p.evaluate(async () => {
    const links = [...document.querySelectorAll<HTMLAnchorElement>("#settings-licenses a")].filter((a) => a.origin === location.origin)
    return Promise.all(links.map(async (a) => (await fetch(a.href, { method: "HEAD" })).status))
  })
  assert(texts.length > 12 && texts.every((status) => status === 200), texts.join())
  await click("settings-preferences")
  assert.equal(await p.locator("#settings-licenses").isVisible(), false)
  assert.equal(await p.inputValue("#speech-input"), "device")
  assert.equal(await p.inputValue("#audio"), "device")
  await p.click("#voice-picker summary")
  await p.waitForSelector("#voice-ru")
  // Automatic choice plus the female voices only, because Masha is selected. German has a single voice.
  assert.equal(await p.locator("#voice-options option").count(), 10)
  await p.selectOption("#voice-en", "Iris")
  await p.selectOption("#speech-input", "api")
  await p.selectOption("#audio", "auto")
  for (const service of ["LLM", "ASR", "TTS"]) {
    const field = p.locator("#provider-" + service + "_URL")
    const details = field.locator("xpath=ancestor::details")
    if (!(await field.isVisible())) await details.locator("summary").click()
    await field.fill(api.url.origin + "/" + service.toLowerCase())
    await p.fill("#provider-" + service + "_API_KEY", service.toLowerCase() + "-test")
  }
  await p.click("#save-providers")
  await p.waitForSelector("#lesson-composer")
  assert(!(await p.evaluate(() => JSON.stringify(localStorage).includes("llm-test"))))
  await click("mic")
  const heard = () =>
    p.waitForFunction(() => {
      const field = document.querySelector<HTMLInputElement>("#lesson-text")
      return field?.value === "Можно меню, пожалуйста!" && document.activeElement === field
    }, null, { timeout: 45000 })
  await heard()
  await click("mic")
  await p.waitForSelector('#lesson-composer [data-action="mic"][aria-pressed="false"]')
  await heard()
  await p.press("#lesson-text", "Enter")
  await p.waitForSelector('[data-action="take-0"]', { timeout: 45000 })
  assert.equal(await saidText(p.locator(".reply .bubble-content > span").first()), "Можно меню, пожалуйста!")
  assert.equal(await p.locator(".reply rt").count(), 3)
  await p.waitForSelector('[data-action="line-2"]')
  await click("chat")
  await p.fill("#message", "Привет")
  await p.press("#message", "Enter")
  await p.waitForFunction(() => document.querySelector("#log")?.textContent?.includes("Как дела?"))
  assert.equal(await p.locator("#log .message-name").first().innerText(), "You")
  assert.equal(await p.locator('#composer [data-action="mic"]').count(), 1)
  await p.waitForSelector('[data-action="stop"]', { state: "detached" })
  await p.fill("#message", "private draft")
  await p.selectOption("#chat-engine", "local")
  await p.waitForSelector("[data-action=load-model]")
  assert(!(await p.textContent("#log"))?.includes("Как дела?"))
  await p.selectOption("#chat-engine", "api")
  assert((await p.textContent("#log"))?.includes("Как дела?"))
  assert.equal(await p.inputValue("#message"), "")
  assert(calls.includes("/asr") && calls.includes("/llm") && calls.includes("/tts"))
  await click("settings")
  await p.check("#remember-keys")
  await p.click("#save-providers")
  await p.waitForSelector("#lesson-composer")
  assert(await p.evaluate(() => JSON.stringify(localStorage).includes("llm-test")))
  await click("settings")
  await p.click("#forget-keys")
  await p.waitForSelector("#lesson-composer")
  assert(
    !(await p.evaluate(
      () =>
        JSON.stringify(localStorage).includes("llm-test") ||
        JSON.stringify(sessionStorage).includes("llm-test"),
    )),
  )
  assert.deepEqual(failures, [])
  console.log("Static Pages test passed", calls)
} finally {
  if (failures.length) console.error(failures)
  await browser.close()
  await api.stop(true)
  await pageServer.stop(true)
}
