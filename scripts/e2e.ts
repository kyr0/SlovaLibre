import { serveModels } from "./model-cache"
import { primeSilero } from "./silero-cache"
import { lessons, words, spokenWords, picture, cardsFor } from "../src/learning/content"
import { chromium, type Browser, type Locator } from "playwright-core"
import { rules } from "../src/learning/rules"
import { saidText } from "./shown-text"
import { mkdtemp, rm, mkdir } from "node:fs/promises"
import { tmpdir } from "node:os"
import { resolve, join } from "node:path"
import { strict as assert } from "node:assert"
import { createServer } from "node:net"

const work = await mkdtemp(join(tmpdir(), "volna-e2e-"))

await mkdir("output", { recursive: true })
const mic = resolve("test/fixtures/russian.wav")
const wav = Buffer.from(await Bun.file(mic).arrayBuffer())
const offset = wav.indexOf("data") + 8
// The speech provider answers with the sentence at 24 kHz, without most of the silence around it.
const pcm = Buffer.alloc(1.7 * 24000 * 2)
for (let i = 0; i < pcm.length; i += 2) pcm.writeInt16LE(wav.readInt16LE(offset + 0.8 * 48000 * 2 + i * 2), i)
let turns = 0
const prompts: string[] = []
let utterances = 0
let lastUtterance = ""
/** Every line sent to the speech provider, in order. */
const spokenTexts: string[] = []
let transcribed = 0
let recognition = "Можно меню"
const dictionaryRequests: string[][] = []
const api = Bun.serve<{ path: string; started: boolean }>({
  hostname: "127.0.0.1",
  port: 0,
  async fetch(req, server) {
    const path = new URL(req.url).pathname
    if (path === "/chat") {
      const reqBody = (await req.json()) as { messages: { content: string }[] }
      if (reqBody.messages[0].content.startsWith("You are a Russian dictionary")) {
        dictionaryRequests.push(JSON.parse(reqBody.messages[1].content).words)
        const content = JSON.stringify([{ ru: "борщ", en: "beet soup", de: "Rote-Bete-Suppe", emoji: "🍲" }])
        const delta = JSON.stringify({ choices: [{ delta: { content } }] })
        return new Response("data: " + delta + "\n\ndata: [DONE]\n\n", {
          headers: { "Content-Type": "text/event-stream" },
        })
      }
      prompts.push(reqBody.messages[0].content)
      turns++
      const delta = JSON.stringify({ choices: [{ delta: { content: "[happy]Привет! [curious]Как дела?" } }] })
      return new Response("data: " + delta + "\n\ndata: [DONE]\n\n", {
        headers: { "Content-Type": "text/event-stream" },
      })
    }
    if (server.upgrade(req, { data: { path, started: false } })) return
    return new Response("WebSocket required", { status: 426 })
  },
  websocket: {
    message(ws, data) {
      if (ws.data.path === "/asr") {
        if (typeof data !== "string" && !ws.data.started) {
          ws.data.started = true
          ws.send(JSON.stringify({ type: "partial", text: recognition }))
        } else if (typeof data === "string" && JSON.parse(data).type === "end") {
          transcribed++
          ws.send(JSON.stringify({ type: "final", text: recognition }))
        }
      } else if (typeof data === "string") {
        const part = JSON.parse(data)
        if (part.type === "text" && !ws.data.started) {
          ws.data.started = true
          utterances++
          lastUtterance = part.text
          spokenTexts.push(part.text.trim())
          for (let i = 0; i < pcm.length; i += 4096) ws.sendBinary(pcm.subarray(i, i + 4096))
        }
        if (part.type === "end") ws.send(JSON.stringify({ type: "done" }))
      }
    },
  },
})
const reservation = createServer()
await new Promise<void>((ok) => reservation.listen(0, "127.0.0.1", ok))
const addr = reservation.address()
assert(addr && typeof addr !== "string")
const port = String(addr.port)
await new Promise<void>((ok) => reservation.close(() => ok()))
const base = "http://127.0.0.1:" + port
const loop = "127.0.0.1:" + api.port
const child = Bun.spawn([process.execPath, "--no-install", resolve("dist/server.js")], {
  cwd: work,
  env: {
    PORT: port,
    VOLNA_DATA: join(work, "data"),
    ASR_DRIVER: "ws",
    TTS_DRIVER: "ws",
    ASR_URL: "ws://" + loop + "/asr",
    TTS_URL: "ws://" + loop + "/tts",
    LLM_URL: "http://" + loop + "/chat",
  },
  stderr: "inherit",
})
let browser: Browser | undefined
const faults: string[] = []
try {
  for (let attempt = 0; attempt < 80; attempt++) {
    if (
      await fetch(base + "/api/state")
        .then((r) => r.ok)
        .catch(() => false)
    )
      break
    await Bun.sleep(100)
  }
  assert.equal(
    (await fetch(base + "/api/reviews", { method: "POST", headers: { origin: "http://outside.invalid" } }))
      .status,
    403,
  )
  assert.equal((await fetch(base + "/.env")).status, 400)
  // Check GPU rendering and model replacement in isolation from the audio/ASR suite.
  const graphics = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
    args: [
      "--enable-unsafe-swiftshader",
      "--use-angle=swiftshader",
      "--enable-webgl",
      "--ignore-gpu-blocklist",
    ],
  })
  try {
    const view = await graphics.newPage({ viewport: { width: 360, height: 720 } })
    view.on("pageerror", (err) => faults.push(err.message))
    await view.goto(base)
    // The still image fades out above the live model.
    await view.waitForSelector("#avatar[data-teacher=anya] canvas + img", { state: "attached", timeout: 45000 })
    await view.waitForSelector("#avatar img", { state: "detached", timeout: 5000 })
    await view.locator('[data-action="settings"]').click()
    assert.equal(await view.inputValue("#speech-input"), "device")
    assert.equal(await view.inputValue("#audio"), "device")
    await view.selectOption("#audio", "auto")
    await view.keyboard.press("Escape")
    await view.locator('#teacher [data-action="teacher-maxim"]').click()
    assert.equal(await view.locator('#teacher [aria-selected="true"]').innerText(), "Maxim")
    await view.waitForSelector("#avatar[data-teacher=maxim] canvas", { timeout: 45000 })
    await view.locator('[data-action="line-0"]').click()
    await view.waitForSelector('[data-icon="Pause"]')
    await view.waitForSelector('[data-icon="Play"]', { timeout: 30000 })
    assert.equal(await view.locator("#avatar canvas").count(), 1)
    console.log("Both 3D teachers rendered and spoken playback completed")
  } finally {
    await graphics.close()
  }
  browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
    args: [
      "--disable-webgl",
      "--use-fake-ui-for-media-stream",
      "--use-fake-device-for-media-stream",
      "--use-file-for-fake-audio-capture=" + mic,
    ],
  })
  const page = await browser.newPage({ viewport: { width: 920, height: 730 } })
  page.setDefaultTimeout(30000)
  page.on("pageerror", (err) => faults.push(err.message))
  page.on("console", (msg) => {
    if (msg.type() === "error") faults.push(msg.text().slice(0, 200))
  })
  const assets: string[] = []
  page.on("response", (r) => {
    if (r.status() >= 400) faults.push(r.url())
    assets.push(r.url())
  })
  const button = (name: string) => page.locator('[data-action="' + name + '"]').first()
  const click = async (name: string) => {
    console.log(new Date().toISOString(), "INFO click", name)
    await button(name).click()
  }
  /** The speech provider gets exactly this text after an action, sentence by sentence. */
  const reads = async (text: string, act: () => Promise<unknown>) => {
    spokenTexts.length = 0
    await act()
    for (let i = 0; spokenTexts.join(" ").length < text.length && i < 200; i++) await Bun.sleep(50)
    assert.equal(spokenTexts.join(" "), text)
  }
  /** Wait until nothing plays. The app ignores speech while the teacher speaks. */
  const quiet = () => page.waitForSelector('#transport [data-icon="Play"]', { timeout: 30000 })
  /** Change a setting and close the dialog. */
  const choice = async (set: () => Promise<unknown>) => {
    await click("settings")
    await set()
    await page.keyboard.press("Escape")
  }
  const voice = (source: "auto" | "device") => choice(() => page.selectOption("#audio", source))
  const noOverflow = async () =>
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true)
  await page.goto(base)
  await primeSilero(page)
  await page.waitForSelector("#avatar img", { timeout: 45000 })
  // Logo, icons, manifest and preview picture all load.
  assert((await page.locator('#brand img[alt="SlovaLibre"]').evaluate((e) => (e as HTMLImageElement).naturalWidth)) > 0)
  const broken = await page.evaluate(async () => {
    const manifest = document.querySelector<HTMLLinkElement>("link[rel=manifest]")!.href
    const { icons } = (await (await fetch(manifest)).json()) as { icons: { src: string }[] }
    const urls = [
      ...[...document.querySelectorAll<HTMLLinkElement>('link[rel~="icon"], link[rel="apple-touch-icon"], link[rel="mask-icon"]')].map((e) => e.href),
      ...icons.map((icon) => new URL(icon.src, manifest).href),
      new URL(document.querySelector<HTMLMetaElement>('meta[property="og:image"]')!.content, document.baseURI).href,
    ]
    const found = await Promise.all(
      urls.map(async (url) => {
        const response = await fetch(url)
        return response.ok && response.headers.get("content-type")?.startsWith("image/") ? [] : [url]
      }),
    )
    return urls.length < 11 ? ["only " + urls.length + " icons"] : found.flat()
  })
  assert.deepEqual(broken, [])
  // Only now: Playwright blocks favicon.ico as soon as a test intercepts requests.
  await serveModels(page)
  await noOverflow()
  assert.equal(await page.locator("#lesson-session .session-content .line").count(), 2)
  assert.equal(await page.locator("#heading-note").innerText(), "В кафе")
  assert.equal(await page.locator("#rows [data-align=end].message").count(), 1)
  assert.equal(await page.locator("#rows [data-action=line-2]").count(), 0)
  await page.locator("#translation").uncheck()
  assert.equal(await page.locator(".line .phrasing span").count(), 0)
  await page.locator("#translation").check()
  await click("settings")
  await page.selectOption("#speech-input", "api")
  await page.locator("#audio").selectOption("auto")
  await page.locator("#silence").selectOption("60")
  await page.keyboard.press("Escape")
  await reads(lessons[0].lines[0].ru, () =>
    page.evaluate(() => {
      const play = document.querySelector<HTMLButtonElement>('[data-action="play"]')!
      play.click()
      const pause = document.querySelector<SVGGraphicsElement>('[data-icon="Pause"]')
      if (!pause?.getBBox().width) throw new Error("Missing SVG after changing the player state")
    }),
  )
  await click("line-1")
  // The speaker button opens a slider from silent to 150 percent. The app remembers the volume.
  await click("volume")
  const loudness = page.locator("#volume")
  const heardAt = async (percent: string, sign: string) => {
    await loudness.fill(percent)
    assert.equal(await page.locator("#volume-panel output").innerText(), percent + " %")
    assert.equal(await page.locator(`[data-action="volume"] [data-icon="${sign}"]`).count(), 1)
    assert.equal(await page.evaluate(() => localStorage.getItem("volna:volume")), String(Number(percent) / 100))
  }
  await heardAt("0", "VolumeX")
  await heardAt("150", "Volume2")
  await loudness.press("ArrowDown")
  await heardAt("100", "Volume2")
  assert(await page.evaluate(() => performance.getEntriesByType("resource").some((r) => r.name.endsWith("sidechain_compressor.wasm"))))
  await page.keyboard.press("Escape")
  assert.equal(await loudness.count(), 0)
  await click("volume")
  await page.locator("h1").click()
  assert.equal(await loudness.count(), 0)
  await click("language")
  await click("de")
  assert.equal(await page.locator("html").getAttribute("lang"), "de")
  // Without a provider the voice on the device reads. This is the real German model.
  await voice("device")
  const model = page.waitForRequest((r) => /Kartoffel-TinyVoca-Nano.+acoustic\.onnx/.test(r.url()), { timeout: 15000 })
  await click("translate")
  await model
  await page.waitForFunction(
    () => document.querySelector("#speech-status")?.textContent === "" && document.querySelector('#transport [data-icon="Pause"]'),
    undefined,
    { timeout: 30000 },
  )
  await voice("auto")
  await click("choose")
  // Starting a lesson reads its first line aloud without another tap.
  await reads(lessons[1].lines[0].ru, () => click("choose-1"))
  assert.equal(await page.locator("#heading-note").innerText(), "Знакомство")
  await click("choose")
  await page.waitForSelector('[data-action="choose-1"] [data-icon="Check"]')
  await page.keyboard.press("Escape")
  await click("save-0")
  await page.waitForSelector('[data-action="save-0"][aria-pressed=true]')
  await click("vocab")
  await click("mode-read")
  assert.equal(await page.locator('#practice-mode [aria-selected="true"]').innerText(), "Lesen")
  await click("reveal")
  assert.equal(await page.locator("#flash h3").innerText(), "Hallo, ich bin Mascha!")
  await click("grade-good")
  await page.waitForSelector("#flash h3", { state: "detached" })
  await click("browse")
  assert.equal(await page.locator("#list .word-row").count(), words.length + 1)
  await page.locator("#scope").selectOption("health")
  assert.equal(await page.locator("#list .word-row").count(), cardsFor("health", lessons[1], new Map()).length)
  await page.locator("#word-search").fill("голова")
  assert.equal(await page.locator("#list .word-row").count(), 2)
  await page.locator("#scope").selectOption("lesson")
  const localSize = cardsFor("lesson", lessons[1], new Map()).length
  assert.equal(await page.locator("#list .word-row").count(), localSize + 1)
  await click("browse")
  assert.equal(await page.locator("#scope").inputValue(), "lesson")
  await click("lessons")
  await page.waitForSelector('body[data-page="lessons"]')
  assert.equal(await page.locator("dialog[open]").count(), 0)
  recognition = "Очень приятно!"
  // The speaker beside a translation reads it aloud. The words of the lesson open in a list with audio.
  await reads(lessons[1].lines[0].de, () => click("meaning-0"))
  await click("lesson-words")
  assert.equal(await page.locator("#words .word-row").count(), spokenWords(lessons[1]).length)
  // The row reads the Russian. The speaker behind the translation reads that.
  const row = page.locator("#words .word-row").first()
  const [word] = spokenWords(lessons[1])
  for (const [target, text] of [["img", word.ru], ['[data-action^="native-"]', word.de]]) {
    const { x, y, width, height } = (await row.locator(target).boundingBox())!
    await reads(text, () => page.mouse.click(x + width / 2, y + height / 2))
  }
  await page.keyboard.press("Escape")
  // Speech fills the text field, in lessons as in chat. A pause ends the sentence. Nothing is sent before the learner agrees.
  const heardText = (id: string, text: string) =>
    page.waitForFunction(
      ([id, text]) => {
        const field = document.querySelector<HTMLInputElement>(id)
        return field?.value === text && document.activeElement === field && !!document.querySelector("#draft-hint")?.textContent
      },
      [id, text],
      { timeout: 45000 },
    )
  const micOn = (on: boolean) => page.waitForSelector(`#lesson-composer [data-action="mic"][aria-pressed="${on}"]`)
  const headerMic = () => page.locator('#tools [data-action="mic"]').getAttribute("aria-pressed")
  const heard = transcribed
  await quiet()
  await click("mic")
  await heardText("#lesson-text", recognition)
  assert(transcribed > heard)
  await micOn(true)
  assert.equal(await page.locator(".reply").count(), 0)
  // A tap in the middle of a sentence ends it. Its text still arrives.
  await click("mic")
  await micOn(false)
  await heardText("#lesson-text", recognition)
  await page.locator("#lesson-text").press("Enter")
  await page.waitForSelector('[data-action="take-0"]')
  assert.equal(await page.locator("#lesson-text").inputValue(), "")
  assert.equal(await saidText(page.locator(".reply .bubble-content > span").first()), "Очень приятно!")
  assert.equal(await page.locator("#rows [data-action=line-2]").count(), 1)
  assert.equal(await page.locator("#rows [data-action=line-4]").count(), 0)
  await click("take-0")
  await page.waitForSelector('.note-sent [data-playing="running"]')
  // With automatic sending the learner finishes the lesson without another tap. The teacher's own voice is no reply.
  await choice(() => page.locator("#auto-send").check())
  recognition = lessons[1].lines[3].ru
  await click("mic")
  await page.waitForSelector('[data-action="take-1"]', { timeout: 45000 })
  await micOn(true)
  recognition = lessons[1].lines[5].ru
  await page.waitForSelector(".lesson-done", { timeout: 45000 })
  assert.equal(await page.locator('.reply[data-match="true"]').count(), 3)
  // Nothing listens after the last line, but the microphone stays on for the next view.
  assert.equal(await page.locator("#level").count(), 0)
  assert.equal(await headerMic(), "true")
  await click("mic")
  assert.equal(await headerMic(), "false")
  await choice(() => page.locator("#auto-send").uncheck())
  // Without recognition the recording is the reply.
  await click("restart-lesson")
  await choice(() => page.selectOption("#speech-input", "record"))
  const silent = transcribed
  await quiet()
  await click("mic")
  await page.waitForFunction(() => document.querySelector("#draft-hint")?.textContent?.startsWith("Aufgenommen"), null, { timeout: 45000 })
  await page.locator("#lesson-text").press("Enter")
  await page.waitForSelector('.reply [data-action="take-0"]')
  // The clip holds 1.5 s of speech. The silence around it is gone from the recording.
  const kept = await page
    .locator(".note-sent .note-wave")
    .evaluate((e) => Number.parseFloat((e as HTMLElement).style.getPropertyValue("--step")) * e.childElementCount)
  assert(kept > 1.4 && kept < 2.6, `kept ${kept} s`)
  assert.equal(transcribed, silent)
  await click("mic")
  await micOn(false)
  await choice(() => page.selectOption("#speech-input", "api"))
  // Alphabet: hear a word, type it, say it without another tap, and stop counting after three a day.
  await click("alphabet")
  assert.equal(await page.locator("#abc tbody tr").count(), 33)
  assert.equal(await page.locator("#russian").innerText(), "арбуз")
  await page.waitForFunction(() => document.querySelector<HTMLImageElement>("#abc-row-0 img")!.naturalWidth > 0)
  await click("abc-next-0")
  assert.equal(await page.locator("#abc-row-0 .abc-text strong").innerText(), "автобус")
  await page.waitForSelector('#abc-row-0 [data-icon="AudioLines"]')
  await page.waitForSelector('#abc-row-0 [data-icon="Volume2"]')
  await click("abc-prev-0")
  await click("abc-prev-0")
  assert.equal(await page.locator("#russian").innerText(), "ананас")
  await click("next")
  assert.equal(await page.locator("#russian").innerText(), "бабушка")
  await click("abc-say-11")
  assert.equal(await page.locator("#russian").innerText(), "кот")
  // The large text on the portrait has its own speaker right behind it.
  await page.waitForSelector('#transport [data-icon="Play"]', { timeout: 30000 })
  await page.locator('#russian [data-action="hear"]').click()
  await page.waitForSelector('#transport [data-icon="Pause"]')
  await voice("device")
  // A right word brings recorded praise in the teacher's voice, each time another one.
  const praised: string[] = []
  page.on("request", (r) => {
    const name = /praise-.+\.mp3$/.exec(r.url())?.[0]
    if (name) praised.push(name)
  })
  // Record when the page starts a sound, and how long that sound is.
  await page.evaluate(() => {
    const started: number[][] = ((window as any).started = [])
    const start = AudioBufferSourceNode.prototype.start
    AudioBufferSourceNode.prototype.start = function (at = 0) {
      started.push([Math.max(at, this.context.currentTime), this.buffer!.duration])
      return start.call(this, at)
    }
  })
  const scored = (ru: string) =>
    page.evaluate((ru) => JSON.parse(localStorage.getItem("volna:alphabet") ?? "{}")[ru]?.total ?? 0, ru)
  await page.fill("#abc-text", "код")
  await page.press("#abc-text", "Enter")
  assert.match(await page.locator("#abc-status").innerText(), /„код“/)
  assert.equal(await scored("кот"), 0)
  assert.equal(praised.length, 0)
  await page.fill("#abc-text", "Мёд")
  await page.press("#abc-text", "Enter")
  await page.waitForSelector("#abc-row-6[data-hit]")
  assert.match(await page.locator(".cheer-card").innerText(), /\+1\s+1 \/ 21/)
  assert.equal(await page.inputValue("#abc-text"), "")
  await page.waitForSelector(".cheer", { state: "detached" })
  assert.equal(await scored("мёд"), 1)
  assert.equal(praised.length, 1)
  // The mallet sound comes first and the praise joins in before it has faded.
  const [bell, line] = await page.evaluate(() => (window as any).started as number[][])
  assert.equal(bell[1].toFixed(1), "1.7")
  assert(line[0] - bell[0] > 0.4 && line[0] - bell[0] < 1.2, `Praise after ${line[0] - bell[0]} s`)
  // The echo of a line starts together with it.
  const linesSaid = async () => {
    await page.waitForSelector('#transport [data-icon="Play"]', { timeout: 30000 })
    const sounds = await page.evaluate(() => (window as any).started as number[][])
    return sounds.filter(([at], i) => sounds.findIndex((other) => other[0] === at) === i)
  }
  // No Russian voice is stored. The praise starts no download for the word and says no translation alone.
  assert.equal((await linesSaid()).length, 2)
  // A tap loads the real Russian voice.
  await click("next")
  await linesSaid()
  await page.waitForFunction(() => (window as any).started.length > 2, undefined, { timeout: 60000 })
  await linesSaid()
  // Now the teacher says the word again after the praise and then the translation, each after half a second.
  await page.evaluate(() => ((window as any).started.length = 0))
  await page.fill("#abc-text", "бабушка")
  await page.press("#abc-text", "Enter")
  await page.waitForSelector('#transport [data-icon="Pause"]')
  const again = await linesSaid()
  assert.equal(again.length, 4, `Sound, praise, word and translation: ${JSON.stringify(again)}`)
  for (const i of [2, 3]) {
    const gap = again[i][0] - again[i - 1][0] - again[i - 1][1]
    assert(gap > 0.49 && gap < 1.5, `Line ${i} starts ${gap} s after the one before`)
  }
  await voice("auto")
  // Two spoken tries without a word from the table bring a tip. It leaves by itself.
  recognition = "Тест."
  await click("mic")
  const tip = page.locator('#notice[data-kind="tip"]')
  await tip.waitFor({ timeout: 45000 })
  assert.match(await tip.innerText(), /langsamer/)
  recognition = "Код."
  await tip.waitFor({ state: "hidden", timeout: 15000 })
  await page.waitForSelector("#abc-row-11[data-hit]", { timeout: 45000 })
  await page.waitForFunction(
    () => document.querySelector("#abc-status")?.textContent?.endsWith("heute sind die 3 voll"),
    undefined,
    { timeout: 45000 },
  )
  assert.equal(await scored("кот"), 3)
  assert(praised.length >= 4 && new Set(praised).size === praised.length)
  // The microphone stays open from view to view. The browser is not asked again.
  await page.evaluate(() => {
    ;(window as any).asked = 0
    const ask = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices)
    navigator.mediaDevices.getUserMedia = (options) => ((window as any).asked++, ask(options))
  })
  recognition = "Очень приятно!"
  await click("lessons")
  await heardText("#lesson-text", recognition)
  assert.equal(await page.evaluate(() => (window as any).asked), 0)
  // M switches it off, even while recognized text waits in the field. In a text of the learner it is a letter.
  await page.keyboard.press("m")
  await micOn(false)
  assert.equal(await headerMic(), "false")
  assert.equal(await page.locator("#lesson-text").inputValue(), recognition)
  await page.locator("#lesson-text").fill("")
  await page.keyboard.press("m")
  assert.equal(await page.locator("#lesson-text").inputValue(), "m")
  assert.equal(await headerMic(), "false")
  await page.locator("#lesson-text").fill("")
  await page.locator("h1").click()
  await page.keyboard.press("m")
  await micOn(true)
  await page.waitForFunction(() => (window as any).asked === 1)
  await page.keyboard.press("m")
  await micOn(false)
  await click("alphabet")
  await click("tab-rules")
  assert.equal(await page.locator("#abc article").count(), rules.length)
  assert.equal(await page.locator("#abc h3").nth(1).innerText(), "2\nBetonung und о")
  await click("rule-1-0")
  assert.equal(await page.locator("#russian").innerText(), "молоко")
  await click("tab-letters")
  assert.equal(await page.locator("#abc-row-11 .abc-ring").innerText(), "3")
  await click("chat")
  await page.locator("#message").fill("<b>Привет</b>")
  await page.locator("#message").press("Enter")
  await page.waitForSelector("#log .exchange")
  await page.waitForFunction(() => document.querySelector("#log")!.textContent!.includes("Как дела?"))
  assert.equal(await page.locator("#log b").count(), 0)
  assert(!(await page.locator("#log").textContent())?.includes("[happy]"))
  // Voice chat fills the message field. Nothing is sent before the learner agrees.
  const answered = turns
  await click("mic")
  await heardText("#message", recognition)
  assert.equal(await page.locator("#floating-keys").count(), 0)
  // The microphone hears the clip again. Another attempt replaces the text.
  recognition = "Меня зовут Лена."
  await heardText("#message", recognition)
  // A correction is safe from the microphone.
  await page.locator("#message").press("End")
  await page.locator("#message").pressSequentially(" Да!")
  recognition += " Да!"
  const attempts = transcribed
  await page.waitForTimeout(4000)
  assert.equal(await page.locator("#message").inputValue(), recognition)
  assert(transcribed <= attempts + 1)
  await click("mic")
  assert.equal(await page.locator("#message").inputValue(), recognition)
  assert.equal(await page.locator(".exchange").count(), 1)
  assert.equal(turns, answered)
  await page.locator("#message").press("Enter")
  assert.equal(await page.locator("#message").inputValue(), "")
  await page.waitForFunction(
    (recognition) => {
      const said = document
        .querySelector('.exchange:last-child .message[data-align="end"] p[lang=ru]')
        ?.cloneNode(true) as HTMLElement | undefined
      for (const note of said?.querySelectorAll("rt") ?? []) note.remove()
      return (
        document.querySelectorAll(".exchange").length >= 2 &&
        said?.textContent === recognition &&
        document
          .querySelector(".exchange:last-child .message:last-child p[lang=ru]")
          ?.textContent?.includes("Как дела?")
      )
    },
    recognition,
    { timeout: 35000 },
  )
  assert.equal(turns, answered + 1)
  assert(!assets.some((r) => r.endsWith("/silero_vad.onnx")))
  assert(assets.some((r) => r.endsWith("/ort-wasm-simd-threaded.wasm")))
  await click("restart-chat")
  assert.equal(await page.locator(".exchange").count(), 0)
  assert(transcribed >= 2 && turns >= 2 && utterances >= 2)
  await page.setViewportSize({ width: 390, height: 844 })
  for (const tab of ["alphabet", "tab-rules", "tab-letters"]) {
    await click(tab)
    await noOverflow()
  }
  // Every view has a header with a subtitle and the same height, so nothing jumps.
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 844 })
    const heights = new Set<number>()
    for (const view of ["alphabet", "lessons", "chat", "vocab"]) {
      await click(view)
      assert((await page.locator("#heading-note").innerText()).length > 3)
      await page.locator("#heading-title img").evaluate((e) => (e as HTMLImageElement).decode())
      heights.add(await page.locator("#heading").evaluate((e) => Math.round(e.getBoundingClientRect().height)))
    }
    assert.equal(heights.size, 1)
  }
  await page.setViewportSize({ width: 390, height: 844 })
  await click("lessons")
  await noOverflow()
  await page.waitForSelector("#avatar img", { timeout: 45000 })
  await page.reload()
  await page.waitForSelector('[data-action="save-0"][aria-pressed=true]')
  assert.equal(await page.locator("#silence").inputValue(), "60")
  const state = (await (await fetch(base + "/api/state")).json()) as {
    reviews: { id: string; reps: number }[]
  }
  assert.equal(state.reviews[0]?.reps, 1)
  await click("choose")
  await page.locator("#topic").selectOption("leisure")
  await page.locator("#lesson-search").fill("Klavier")
  assert.equal(await page.locator("#choices button:visible").count(), 1)
  await page.locator("#choices button:visible").click()
  assert((await page.locator("h1").innerText()).includes("Klavier"))
  // Right after a change Chrome can return an empty innerText for a text that is there and drawn.
  const roleText = async (role: Locator) => {
    await role.waitFor({ state: "visible" })
    return (await role.textContent())?.trim()
  }
  const chosen = () => roleText(page.locator(".line .suggestion .speaker"))
  // Gender and name are settings. No message has a selector of its own.
  const setting = async (id: string, value: string) => {
    await click("settings")
    const field = page.locator(id)
    if (id === "#learner-name") await field.fill(value)
    else await field.selectOption(value)
    await page.keyboard.press("Escape")
  }
  assert.equal(await chosen(), "Mama")
  assert.equal(await page.locator(".line .suggestion .message-name").innerText(), "Du könntest sagen")
  assert.equal(await page.locator("#panel select.speaker").count(), 0)
  await setting("#learner-gender", "m")
  assert.equal(await chosen(), "Papa")
  assert((await saidText(page.locator(".line .phrasing strong").first()))?.startsWith("Пап, "))
  assert.equal(await page.locator(".line rt").first().innerText(), "Papa")
  await page.reload()
  assert.equal(await chosen(), "Papa")
  await setting("#learner-gender", "f")
  await setting("#learner-name", " Alex <b> ")
  assert.equal(await page.locator(".line .suggestion .message-name").innerText(), "Alex <b> könnte sagen")
  await noOverflow()
  // Both lines of the title can be heard.
  await reads("За пианино", () => click("title-ru"))
  await reads("Am Klavier", () => click("title-native"))
  await click("vocab")
  await page.locator("#scope").selectOption("lesson")
  assert.equal(await page.locator("#flash h2").innerText(), "на пианино")
  await reads("на пианино", () => click("listen-free-piano-w0"))
  // The next card is read aloud.
  spokenTexts.length = 0
  await click("next")
  const card = await page.locator("#flash h2").innerText()
  for (let i = 0; !spokenTexts.length && i < 200; i++) await Bun.sleep(50)
  assert.deepEqual(spokenTexts, [card])
  await click("chat")
  // The start of a free chat suggests two sentences.
  assert.equal(await page.locator("#intro .suggestion .offer-send ruby").first().isVisible(), true)
  // A small portrait of the learner stands beside it, and the name comes from the settings.
  assert.equal(await page.locator("#intro .suggestion .message-name").innerText(), "Alex <b> könnte sagen")
  await setting("#learner-name", "")
  assert.equal(await page.locator("#intro .suggestion .message-name").innerText(), "Du könntest sagen")
  const learner = page.locator('#log .message[data-align="end"] [data-face] img')
  assert.equal(await page.locator('#log [data-face="anya"] img').count(), 1)
  await setting("#learner-gender", "m")
  assert.equal(await page.locator('#log [data-face="maxim"] img').count(), 1)
  await setting("#learner-gender", "f")
  await learner.evaluate((e) => (e as HTMLImageElement).decode())
  // One switch shows or hides every translation, as in a lesson. No message has a button of its own for that.
  await page.locator("#translation").uncheck()
  assert.equal(await page.locator("#log [lang=de]").count(), 0)
  await page.locator("#translation").check()
  assert((await page.locator("#log [lang=de]").count()) > 2)
  assert.equal(await page.locator('[data-action^="gloss-"], [data-action="unload-model"]').count(), 0)
  await click("roleplay")
  // The tutor opens with the first line of the scene and the learner gets a suggestion. No model is asked yet.
  const asked = prompts.length
  await page.waitForSelector('[data-action="cue"]:enabled')
  assert.equal(await page.locator("#log .exchange").count(), 1)
  assert.match(await saidText(page.locator('#log [data-variant="secondary"] p[lang="ru"]')), /сыграем вместе на пианино/)
  assert.equal(await page.locator('#log .exchange [data-variant="tinted"]').count(), 0)
  // The suggestion is the one from the lesson: role, word meanings and translation.
  const hint = page.locator("#log .suggestion")
  assert.equal(await hint.locator(".message-name").innerText(), "Du könntest sagen")
  assert.equal(await roleText(hint.locator(".speaker")), "Mama")
  // The tutor's portrait stands left of the message.
  assert.equal(await page.locator("#log .exchange .message:not([data-align]) > .message-avatar img").count(), 1)
  assert((await hint.locator("rt").count()) > 1)
  assert.equal(prompts.length, asked)
  await click("cue")
  await page.waitForFunction(() => document.querySelector("#log")!.textContent!.includes("Как дела?"))
  assert(prompts.at(-1)?.includes("Мам, сыграем вместе на пианино?"))
  // Both sides show word meanings, and the learner's own message can be played.
  assert((await page.locator('#log [data-variant="tinted"] ruby').count()) > 2)
  await page.waitForFunction(() => document.querySelectorAll('#log [data-variant="secondary"]')[1].querySelector("ruby"))
  assert.equal(await page.locator('[data-action="listen-said-1"]').count(), 1)
  // Each speaker stands behind the text that it reads.
  assert.equal(await page.locator('.message-header [data-action^="listen-"]').count(), 0)
  assert.equal(await page.locator('p[lang="ru"] [data-action^="listen-reply-"]').count(), await page.locator(".exchange").count())
  // The meaning of a tapped suggestion stays below the learner's message and can be read aloud, by the learner's voice.
  await page.waitForSelector('[data-action="listen-mine-1"]:enabled')
  const mine = (await saidText(page.locator('#log .exchange p[lang="de"]:has([data-action="listen-mine-1"])')))!
  await reads(mine, () => click("listen-mine-1"))
  // A suggestion has a speaker right behind the Russian text and one behind its translation. Neither sends it.
  const said = await page.locator("#log .exchange").count()
  const offer = (await saidText(page.locator('[data-action="cue"] strong')))!
  await reads(offer, () => page.locator("#log .offer-line > [data-action=hear-cue]").click())
  await page.locator("#log .offer span[lang=de] [data-action=listen-cue]").click()
  assert.equal(await page.locator("#log .exchange").count(), said)
  assert(prompts.at(-1)?.includes("The learner plays Mom."))
  // The next suggestion answers the tutor's last message. Its tap also counts while the keyboard is open.
  await page.locator("#message").focus()
  assert.equal(await page.locator("#floating-keys").isVisible(), true)
  assert.match((await saidText(page.locator('[data-action="cue"] strong')))!, /^Хорошо, спасибо! А у тебя\?$/)
  await click("cue")
  await page.waitForFunction(() => document.querySelectorAll("#log .exchange").length === 3)
  assert(!prompts[0].includes("Practice the selected"))
  // Restarting leaves the scene and offers topics again.
  assert.equal(await page.locator(".chat-role").count(), 1)
  await click("restart-chat")
  await page.waitForSelector('[data-action="topic-0"]')
  assert.equal(await page.locator(".exchange, .chat-role").count(), 0)
  // The player must also drain its emotion queue without a WebGL renderer.
  await page.close()
  await browser.close()
  const still = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
    args: [
      "--disable-webgl",
      "--use-fake-ui-for-media-stream",
      "--use-fake-device-for-media-stream",
      "--use-file-for-fake-audio-capture=" + mic,
    ],
  })
  try {
    const fallback = await still.newPage()
    fallback.on("pageerror", (err) => faults.push(err.message))
    await fallback.goto(base)
    await primeSilero(fallback)
    await fallback.waitForSelector("#avatar img")
    await fallback.locator('[data-action="settings"]').click()
    await fallback.selectOption("#speech-input", "api")
    await fallback.selectOption("#audio", "auto")
    await fallback.keyboard.press("Escape")
    await fallback.locator('[data-action="line-0"]').click()
    await fallback.waitForSelector('[data-icon="Pause"]')
    await fallback.waitForSelector('[data-icon="Play"]', { timeout: 10000 })
    const write = async (text: string) => {
      await fallback.fill("#lesson-text", text)
      await fallback.press("#lesson-text", "Enter")
    }
    // The Russian keyboard sticks to the field and shows only while typing.
    const typeOnKeys = async (field: string) => {
      const keys = fallback.locator("#floating-keys")
      await fallback.locator(field).blur()
      assert.equal(await keys.isVisible(), false)
      await fallback.locator(field).focus()
      assert.equal(await keys.isVisible(), true)
      const press = (key: string) => keys.locator(`[data-action="key-${key}"]:visible`).click()
      for (const key of ["д", "а", "space", "erase"]) await press(key)
      assert.equal(await fallback.locator(field).inputValue(), "да")
      const rows = await keys.locator(".key-row").allInnerTexts()
      assert.deepEqual(rows.slice(0, 4).map((row) => row.replace(/\s/g, "")), ["Ё1234567890-⌫", "ЙЦУКЕНГШЩЗХЪ", "ФЫВАПРОЛДЖЭ", "ЯЧСМИТЬБЮ."])
      assert.match(rows[4], /^,\s*\S+\s*\?$/)
      await fallback.keyboard.press("Escape")
      assert.equal(await keys.isVisible(), false)
      await fallback.fill(field, "")
    }
    await typeOnKeys("#lesson-text")
    // The settings switch it off for good.
    const keyboard = async (count: number) => {
      await fallback.locator('[data-action="settings"]:visible').first().click()
      await fallback.locator("#russian-keys").click()
      await fallback.keyboard.press("Escape")
      assert.equal(await fallback.locator("#floating-keys").count(), count)
    }
    await keyboard(0)
    await fallback.locator("#lesson-text").focus()
    assert.equal(await fallback.locator("#lesson-text").getAttribute("inputmode"), "text")
    await keyboard(1)
    await fallback.locator('[data-action="chat"]').click()
    if (await fallback.locator("#message:enabled").count()) await typeOnKeys("#message")
    await fallback.locator('[data-action="lessons"]').click()
    await write("<b>нет</b>")
    assert.equal(await fallback.locator(".reply b").count(), 0)
    assert.equal(await saidText(fallback.locator(".reply .bubble-content > span").first()), "<b>нет</b>")
    await write("Можно меню пожалуйста")
    assert.equal(await fallback.locator(".reply").count(), 2)
    assert.equal(await fallback.locator("#rows [data-action=line-3]").count(), 1)
    await write("мне капучино, пожалуйста")
    await write("здесь спасибо")
    await fallback.waitForSelector(".lesson-done")
    assert.equal(await fallback.locator("#lesson-composer").count(), 0)
    await fallback.locator('[data-action="restart-lesson"]').click()
    // A tap on the suggestion reads it and sends it. The teacher answers afterwards. Its speaker only reads.
    await fallback.locator('#rows [data-action="line-1"]').click()
    await fallback.waitForSelector('[data-icon="Pause"]')
    assert.equal(await fallback.locator(".reply").count(), 0)
    await fallback.locator('[data-action="send-line"]').click()
    await fallback.waitForSelector('.reply[data-match="true"]')
    await fallback.waitForSelector('#rows [data-action="line-2"]')
    // The learner's picture stands on the right, beside the reply and the suggestion.
    assert.equal(await fallback.locator('#rows .message[data-align="end"] [data-face="maxim"] img').count(), 2)
    await fallback.locator('[data-action="teacher-maxim"]').click()
    await fallback.waitForFunction(() => {
      const images = document.querySelectorAll<HTMLImageElement>("#avatar img, #rows .avatar-image")
      return images.length > 1 && [...images].every((image) => image.naturalWidth === 1334)
    })
    await fallback.locator('[data-action="line-0"]').click()
    await fallback.waitForSelector('[data-icon="Play"]')
    await fallback.locator('[data-action="teacher-anya"]').click()
    await fallback.locator('[data-action="chat"]').click()
    await fallback.waitForSelector("#message")
    assert.equal(await fallback.locator("#avatar canvas").count(), 0)
    const practice = async (action: string) => {
      await fallback
        .locator('[data-action="' + action + '"]:visible')
        .first()
        .click()
    }
    await practice("lessons")
    await practice("scene")
    await fallback.locator("#scene img").evaluate((e) => (e as HTMLImageElement).decode())
    await fallback.locator('#scene [data-action="study-words"]').click()
    const mode = fallback.locator("#practice-mode")
    const form = fallback.locator("#trainer")
    assert.equal(await mode.locator('[aria-selected="true"]').getAttribute("data-action"), "mode-mixed")
    await fallback.locator("#card-kind").selectOption("all")
    await fallback.waitForSelector("#trainer[data-init][data-method=choice]")
    assert.equal(await form.getAttribute("data-state-name"), "default")
    assert.equal(await form.locator(".questionnaire-choice").count(), 4)
    assert.equal(await fallback.locator("#russian").innerText(), "good morning")
    const options = await form.locator(".questionnaire-choice-label").allTextContents()
    assert.equal(new Set(options).size, 4)
    assert(options.includes("доброе утро"))
    // The answer is one of the choices, so only the portrait shows it, and only with the translation switched on.
    assert.equal(await form.locator(".russian-hint").count(), 0)
    assert.equal(await fallback.locator('#subtitles [data-action="hear-reference"]').innerText(), "доброе утро")
    assert.equal(await form.locator(".choice-audio button").count(), 4)
    for (const button of await form.locator(".choice-audio button").all()) await button.click()
    assert.equal(await form.locator("input:checked").count(), 0)
    await practice("hear-reference")
    await fallback.locator("#translation").click()
    assert.equal(await fallback.locator('#subtitles [data-action="hear-reference"]').count(), 0)
    await fallback.locator("#translation").click()
    assert.deepEqual(await form.locator(".questionnaire-choice-label").allTextContents(), options)
    await practice("check")
    await form.locator(".questionnaire-error").waitFor({ state: "visible" })
    await form.locator("input[type=radio]").first().focus()
    await fallback.keyboard.press(String(options.indexOf("доброе утро") + 1))
    const praise = fallback.waitForRequest((r) => /praise-.+-ru\.mp3$/.test(r.url()))
    await practice("check")
    await fallback.waitForSelector('#trainer[data-state-name="review"] [data-correct="true"]')
    // The same celebration as in the alphabet: picture, praise and a count, gone after two seconds.
    assert.match(await fallback.locator("#trainer .cheer-card").innerText(), /\+1\s+1 right today/)
    assert.equal(await fallback.locator("#flash[data-hit]").count(), 1)
    await fallback.waitForSelector(".cheer", { state: "detached" })
    await praise
    assert.match(await fallback.locator("#feedback bdi").innerText(), /^[А-Яё][а-яё, ]+!$/)
    assert.equal(await fallback.locator("#flash h2").innerText(), "доброе утро")
    assert.equal(await fallback.evaluate(() => localStorage.getItem("mixedCursor")), null)
    await practice("grade-good")
    await fallback.waitForSelector("#trainer[data-method=type] #typed-answer")
    assert.equal(await fallback.locator("#russian").innerText(), "may I")
    assert.equal(await fallback.locator('#russian [data-action="hear"]:enabled').count(), 1)
    await fallback.locator("#typed-answer").fill("   ")
    await fallback.locator("#typed-answer").press("Enter")
    await form.locator(".questionnaire-error").waitFor({ state: "visible" })
    await fallback.locator("#typed-answer").fill("")
    // The Russian keyboard is always open here, unless it is switched off in Settings.
    await practice("key-ё")
    await practice("key-space")
    await practice("key-erase")
    assert.equal(await fallback.locator("#typed-answer").inputValue(), "ё")
    // The switch and the text still agree on the next card.
    await fallback.locator("#translation").click()
    for (const way of ["next", "prev"]) {
      const card = await fallback.locator("#russian").innerText()
      await fallback.locator(`#transport [data-action="${way}"]`).click()
      await fallback.waitForFunction((before) => document.querySelector<HTMLElement>("#russian")!.innerText !== before, card)
      assert.equal(await fallback.locator("#translation").isChecked(), false)
      assert.equal(await form.locator(".russian-hint h3").count(), 0)
    }
    await fallback.locator("#translation").click()
    await fallback.locator("#typed-answer").fill("МОЖНО!")
    // Typing and speaking show the Russian too. It can be hidden, but still be heard.
    assert.equal(await form.locator(".russian-hint h3").innerText(), "можно")
    await fallback.locator("#translation").click()
    assert.equal(await form.locator(".russian-hint h3").count(), 0)
    assert.equal(await fallback.locator('#subtitles [data-action="hear-reference"]').count(), 0)
    lastUtterance = ""
    await form.locator('.russian-hint [data-action^="listen-"]').click()
    await fallback.waitForSelector('#transport [data-icon="Pause"]')
    for (let i = 0; !lastUtterance && i < 100; i++) await Bun.sleep(50)
    assert.equal(lastUtterance.trim().toLowerCase(), "можно")
    assert.equal(await fallback.locator("#typed-answer").inputValue(), "МОЖНО!")
    await fallback.locator("#translation").click()
    await practice("translate")
    assert.equal(await fallback.locator("#typed-answer").inputValue(), "МОЖНО!")
    await fallback.locator("#typed-answer").press("Enter")
    await fallback.waitForSelector('[data-correct="true"]')
    await practice("grade-good")
    await fallback.waitForSelector("#trainer[data-method=speak]")
    recognition = "Меню."
    await practice("mic")
    await fallback.waitForFunction(() => document.querySelector("#heard")?.textContent?.startsWith("✓ "))
    assert.equal(await fallback.locator("#flash h2").innerText(), "меню")
    await practice("mic")
    await practice("grade-good")
    await fallback.waitForSelector("#trainer[data-method=choice]")
    assert.equal(await fallback.evaluate(() => localStorage.getItem("mixedCursor")), "0")
    await fallback.setViewportSize({ width: 390, height: 844 })
    await form.locator("input[type=radio]").first().waitFor({ state: "attached" })
    // A wrong answer can be tried again. The second one brings a tip, the third shows the solution without praise.
    const tries = async (attempt: () => Promise<unknown>) => {
      await fallback.locator("#notice").evaluate((e) => ((e as HTMLElement).hidden = true))
      for (const left of ["2 tries left", "1 try left"]) {
        await attempt()
        await fallback.waitForFunction((left) => document.querySelector("#tries")?.textContent?.includes(left), left)
        assert.equal(await form.locator("#flash").getAttribute("data-answered"), "false")
        assert.equal(await fallback.locator('#notice[data-kind="tip"]').isVisible(), left === "1 try left")
      }
      await attempt()
      await fallback.waitForSelector('#feedback [data-correct="false"]')
      assert.equal(await form.locator("#tries").innerText(), "")
      assert.equal(await form.locator(".cheer").count(), 0)
      assert.equal(await form.locator("#feedback bdi").count(), 1)
    }
    await tries(async () => {
      await form.locator('input[type=radio]:enabled:not([value="пожалуйста"])').first().check()
      await practice("check")
    })
    assert.equal(await form.locator("input[type=radio]:disabled").count(), 3)
    assert.equal(await fallback.locator("#flash h2").innerText(), "пожалуйста")
    assert.equal(await form.locator("[data-rating=again]").getAttribute("data-variant"), "default")
    await mode.locator('[data-action="mode-type"]').click()
    await tries(async () => {
      await fallback.locator("#typed-answer").fill("<b>ответ</b>")
      await practice("check")
    })
    assert.equal(await form.locator("#feedback b").count(), 0)
    await mode.locator('[data-action="mode-choice"]').click()
    await practice("reveal")
    await form.locator("#feedback").waitFor({ state: "visible" })
    assert.equal(await form.locator("#feedback").innerText(), "Answer revealed")
    assert.equal(await fallback.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true)
    await fallback.setViewportSize({ width: 920, height: 730 })
    await fallback.locator("#card-kind").selectOption("words")
    await mode.locator('[data-action="mode-speak"]').click()

    const first = spokenWords(lessons[0])[0]
    assert.equal(first.ru, "доброе")
    assert.equal(await fallback.locator("#flash h2").innerText(), first.en)
    assert.equal(await fallback.locator("#russian").innerText(), first.en)
    // The gap hides the word but not its meaning, and the sentence can be heard.
    assert.equal(await saidText(fallback.locator(".cloze")), "___ утро!")
    assert.deepEqual(await fallback.locator(".cloze rt").allInnerTexts(), ["good", "morning"])
    await practice("context")
    await fallback.waitForSelector('#transport [data-icon="Pause"]')
    await fallback.waitForSelector('#transport [data-icon="Play"]', { timeout: 20000 })
    assert.equal(await fallback.locator("#flash img").getAttribute("src"), picture(first).slice(1))
    await fallback.locator("#flash img").evaluate((e) => (e as HTMLImageElement).decode())
    const before = { turns, utterances, transcribed }
    recognition = "Доброе!"
    await practice("mic")
    await fallback.waitForFunction(() => document.querySelector("#heard")?.textContent?.startsWith("✓ "))
    await fallback.waitForSelector('#flash[data-answered="true"]')
    await fallback.waitForSelector('[data-icon="Pause"]')
    assert.equal(await fallback.locator("#flash h2").innerText(), first.ru)
    assert.equal(await fallback.locator("#russian").innerText(), first.ru)
    assert.equal(turns, before.turns)
    // The phrase follows after the recorded praise, and then its translation.
    for (let i = 0; utterances < before.utterances + 2 && i < 200; i++) await Bun.sleep(50)
    assert.equal(utterances, before.utterances + 2)
    assert.equal(lastUtterance, first.en)
    assert.equal(transcribed, before.transcribed + 1)
    await practice("take")
    await practice("context")
    assert.equal((await form.locator('[data-action="context-native"]').innerText()).trim(), "Good morning!")
    await practice("context-native")
    await practice("grade-good")
    await fallback.waitForSelector('[data-action="reveal"]')
    assert.equal(await fallback.locator("#flash h2").innerText(), "morning")
    assert.equal(await fallback.locator('[data-action="take"]').count(), 0)
    // The microphone is still on, so the next tries need no tap.
    await tries(async () => {})
    await practice("mic")
    assert.equal(await fallback.locator('#tools [data-action="mic"]').getAttribute("aria-pressed"), "false")
    assert((await fallback.locator("#heard").innerText()).startsWith("Heard · "))
    await fallback.waitForSelector('#flash[data-answered="true"]')
    assert.equal(await fallback.locator("#flash h2").innerText(), "утро")
    assert.equal(turns, before.turns)
    await mode.locator('[data-action="mode-read"]').click()
    const updated = (await (await fetch(base + "/api/state")).json()) as {
      reviews: { id: string; reps: number }[]
    }
    assert.equal(updated.reviews.find((p) => p.id === first.id)?.reps, 1)
    assert(!updated.reviews.some((p) => p.id === spokenWords(lessons[0])[1].id))
    await practice("chat")
    await fallback.locator("#message").fill("Борщ, борщ!")
    await fallback.locator("#message").press("Enter")
    await fallback.waitForFunction(() => document.querySelector("#log")?.textContent?.includes("Как дела?"))
    await fallback.waitForSelector('[data-action="stop"]', { state: "detached" })
    assert.equal(dictionaryRequests.length, 0)
    await practice("collect")
    await fallback.waitForSelector("#collect[open]")
    // The same list as in a lesson, with a sign at the words that have no card yet.
    assert.equal(await fallback.locator("#collect .word-row:has(.badge) strong").innerText(), "борщ")
    assert.equal(await fallback.locator('#collect .word-row:not(:has(.badge)) [data-action^="native-"]').count(), (await fallback.locator("#collect .word-row").count()) - 1)
    await practice("collect-now")
    await fallback.waitForSelector("#flash h2")
    assert.equal(await fallback.locator("#scope").inputValue(), "chat")
    assert.deepEqual(dictionaryRequests, [["борщ"]])
    assert.equal(await fallback.locator("#flash h2").innerText(), "борщ")
    await fallback.locator("#flash img").evaluate((e) => (e as HTMLImageElement).decode())
    await practice("reveal")
    assert.equal(await fallback.locator("#flash h3").innerText(), "beet soup")
    await practice("grade-good")
    await fallback.waitForSelector('[data-action="reveal"]')
    await practice("browse")
    assert.equal(await fallback.locator("#list .word-row").count(), 4)
    await fallback.reload()
    await practice("vocab")
    await fallback.locator("#scope").selectOption("custom")
    await practice("browse")
    assert.equal(await fallback.locator("#list .word-row strong").innerText(), "борщ")
  } finally {
    await still.close()
  }
  assert.deepEqual(faults, [])
  await Bun.write(
    "output/browser.json",
    JSON.stringify(
      {
        browser: browser.version(),
        turns,
        utterances,
        transcribed,
        dictionaryBatches: dictionaryRequests.length,
        practice: ["choice", "type", "speak", "read", "mixed"],
        teachers: ["anya", "maxim"],
        screenWidths: [920, 390],
        errors: faults,
      },
      null,
      2,
    ),
  )
  console.log(new Date().toISOString(), "INFO browser checks passed")
} finally {
  await browser?.close()
  if (faults.length) console.error(faults)
  child.kill()
  await child.exited
  await api.stop(true)
  await rm(work, { recursive: true, force: true })
}
