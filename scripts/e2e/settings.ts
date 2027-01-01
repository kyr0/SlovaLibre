import { strict as assert } from "node:assert"
import { resolve } from "node:path"
import { run, saidText } from "./page"

// A phone without WebGPU, on a project page as GitHub hosts it. Chrome's test microphone plays a recorded sentence.
const args = ["--disable-webgl", "--disable-webgpu", "--use-fake-device-for-media-stream", "--use-file-for-fake-audio-capture=" + resolve("test/fixtures/russian.wav")]
await run("settings", { args, base: "/volna/", size: { width: 390, height: 844 }, microphone: false }, async ({ page, faults, url, click, choose, noOverflow }) => {
  await page.goto(url)
  await page.waitForSelector("#abc")
  await click("lessons")
  // Logo, icons, manifest and preview picture all load.
  assert((await page.locator('#brand img[alt="SlovaLibre"]').evaluate((e) => (e as HTMLImageElement).naturalWidth)) > 0)
  const icons = await page.evaluate(async () => {
    const manifest = document.querySelector<HTMLLinkElement>("link[rel=manifest]")!.href
    const { icons } = (await (await fetch(manifest)).json()) as { icons: { src: string }[] }
    return [
      ...[...document.querySelectorAll<HTMLLinkElement>('link[rel~="icon"], link[rel="apple-touch-icon"], link[rel="mask-icon"]')].map((e) => e.href),
      ...icons.map((icon) => new URL(icon.src, manifest).href),
      new URL(document.querySelector<HTMLMetaElement>('meta[property="og:image"]')!.content, document.baseURI).href,
    ]
  })
  assert(icons.length >= 11, icons.join())
  // Playwright blocks favicon.ico in the page while the test serves the models, so ask the server.
  const broken = await Promise.all(icons.map(async (url) => ((await fetch(url)).headers.get("content-type")?.startsWith("image/") ? [] : [url])))
  assert.deepEqual(broken.flat(), [])
  // Nothing leaves the page for another address than Hugging Face.
  const refused = await page.evaluate(() => {
    const blocked = new Promise((done) => document.addEventListener("securitypolicyviolation", (event) => done(event.blockedURI), { once: true }))
    void fetch("https://example.invalid/").catch(() => {})
    return blocked
  })
  assert.match(String(refused), /^https:\/\/example\.invalid/)
  assert(faults.splice(0).every((fault) => /example\.invalid/.test(fault)))

  // The speech models for Russian and the language of the app load by themselves. Every model shows its size, stored or not.
  const list = page.locator("#pack-list")
  const openModels = async () => {
    await click("settings")
    await click("settings-models")
  }
  await openModels()
  await list.locator('[data-pack="vad"]').waitFor()
  const facts = async () => (await list.locator("small").allInnerTexts()).map((text) => text.replaceAll("\u00a0", " "))
  // A tab that is too wide would scroll sideways.
  const fits = async () => assert.equal(await page.locator("#settings .dialog-body").evaluate((e) => [e, ...e.querySelectorAll("section")].every((box) => box.scrollWidth <= box.clientWidth)), true)
  assert.deepEqual(await facts(), [
    "Detects when you speak · 2 MB",
    "Russian, English · Understands your voice · 33 MB",
    "German · Understands your voice · 32 MB",
    "Russian · Reads aloud · 102 MB",
    "German · Reads aloud · 30 MB",
    "English · Reads aloud · 23 MB",
    "Russian · Translates in the chat · 72 MB",
    "Answers in chat · 219 MB",
  ])
  for (const id of ["vad", "asr-ru", "tts-ru", "tts-en"]) await list.locator(`[data-pack="${id}"][data-ready="true"]`).waitFor()
  assert.equal(await list.locator('[data-ready="false"] [data-action^="pack-"]').count(), 2)
  await noOverflow()
  await fits()
  // Another language of the app brings its own voice and recognizer.
  await page.keyboard.press("Escape")
  await choose("de")
  await openModels()
  for (const id of ["asr-de", "tts-de"]) await list.locator(`[data-pack="${id}"][data-ready="true"]`).waitFor()
  assert.match((await facts())[1], /^Russisch, Englisch · /)
  await page.keyboard.press("Escape")
  await choose("en")
  await openModels()
  // Once removed, each model has its own download, and one button loads them all.
  await click("clear-packs")
  await list.locator('[data-pack="vad"][data-ready="false"]').waitFor()
  assert.equal(await list.locator('[data-ready="false"] [data-action^="pack-"]').count(), 6)
  assert.match(await page.innerText('[data-action="download-packs"]'), /22\d\sMB/)
  assert.equal(await page.locator("#pack-total, [data-action=clear-packs]").count(), 0)
  await click("pack-vad")
  await list.locator('[data-pack="vad"][data-ready="true"]').waitFor()
  await click("pack-tts-de")
  await list.locator('[data-pack="tts-de"][data-ready="true"]').waitFor()
  assert.equal((await facts())[4], "German · Reads aloud · 30 MB")
  assert.match(await page.innerText("#pack-total"), /32\sMB/)
  // A chat model left by an earlier version is listed and can be removed on its own.
  const stored = () => page.evaluate(async () => (await caches.keys()).filter((n) => /lfm|silero|lid|kartoffel/.test(n)))
  await page.keyboard.press("Escape")
  await page.evaluate(async () => {
    const weights = "https://huggingface.co/LiquidAI/LFM2.5-230M-GGUF/resolve/03502067c64ce32ac4fe87b0cec0310a1a13d3e9/LFM2.5-230M-Q4_0.gguf"
    await (await caches.open("lfm-demo-230m-v1")).put(weights, new Response("weights"))
  })
  await openModels()
  assert.match(await list.locator('[data-pack="lfm-230m"] small').innerText(), /No longer used · 149\sMB/)
  await click("unpack-lfm-230m")
  await list.locator('[data-pack="lfm-230m"]').waitFor({ state: "detached" })
  assert(!(await stored()).includes("lfm-demo-230m-v1"))
  assert.equal(await list.locator('[data-pack="vad"][data-ready="true"]').count(), 1)
  // Removing everything includes the voice detector.
  await click("clear-packs")
  await list.locator('[data-pack="vad"][data-ready="false"]').waitFor()
  assert.deepEqual(await stored(), [])
  // The chat model loads in the chat. This browser cannot run it and says so.
  await list.locator('[data-pack="lfm-350m"] [data-action="chat"]').click()
  await click("load-model")
  await page.waitForSelector("#intro [role=alert]")
  assert.match(await page.innerText("#intro [role=alert]"), /WebGPU/)
  assert(await page.locator('[data-action="listen-welcome"]').isEnabled())

  await click("settings")
  // Every license text that the settings link to is part of the build.
  await click("settings-licenses")
  const texts = await page.evaluate(async () => {
    const links = [...document.querySelectorAll<HTMLAnchorElement>("#settings-licenses a")].filter((a) => a.origin === location.origin)
    return Promise.all(links.map(async (a) => (await fetch(a.href, { method: "HEAD" })).status))
  })
  assert(texts.length > 28 && texts.every((status) => status === 200), texts.join())
  await click("settings-preferences")
  assert.equal(await page.locator("#settings-licenses").isVisible(), false)
  assert.deepEqual(await page.locator("#settings select").evaluateAll((all) => all.map((e) => e.id)), ["learner-gender", "silence"])
  await fits()
  await page.locator("#silence").selectOption("60")
  await page.keyboard.press("Escape")

  // The recognizer hears the sentence from the microphone of the browser and writes it into the field. A second one follows it.
  await page.evaluate(() => localStorage.setItem("lesson", "cafe"))
  await page.reload()
  await page.waitForSelector("#abc")
  await click("lessons")
  assert.equal(await page.locator("#silence").inputValue(), "60")
  await click("mic")
  const heard = (times: number) =>
    page.waitForFunction((times) => {
      const field = document.querySelector<HTMLInputElement>("#lesson-text")
      return field?.value.match(/меню/gi)?.length === times && document.activeElement === field && !!document.querySelector("#draft-hint")?.textContent
    }, times, { timeout: 60000 })
  await heard(1)
  await heard(2)
  await click("mic")
  await page.waitForSelector('#lesson-composer [data-action="mic"][aria-pressed="false"]')
  await page.fill("#lesson-text", "Можно меню, пожалуйста?")
  await page.press("#lesson-text", "Enter")
  await page.waitForSelector('[data-action="take-0"]')
  assert.equal(await saidText(page.locator(".reply .bubble-content > span").first()), "Можно меню, пожалуйста?")
  assert.equal(await page.locator(".reply rt").count(), 3)
  await page.waitForSelector('[data-action="line-2"]')
})
