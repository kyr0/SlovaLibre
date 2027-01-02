import { chromium, type Locator, type Page } from "playwright-core"
import { strict as assert } from "node:assert"
import { modelFile } from "../model-cache"
import { serveSite } from "../site"

const models = "models/"
const repository = "https://huggingface.co/kyr0/slovalibre/resolve/"
/** Text without the marks for stress and melody. The voices get them for some lines. */
const unstressed = (text: string) => text.replace(/[\u0301^]/g, "")
/** Words only, for comparing what the recognizer wrote. */
export const plain = (text: string) => text.toLowerCase().replace(/[^\p{L}\d ]/gu, "").trim()
/** What the learner said, without the translations under the words. */
export const saidText = (target: Locator) =>
  target.evaluate((e) => {
    const copy = e.cloneNode(true) as HTMLElement
    for (const note of copy.querySelectorAll("rt")) note.remove()
    return copy.textContent
  })

type Options = {
  args?: string[]
  size?: { width: number; height: number }
  /** The address on the host, as on GitHub Pages: /project/. */
  base?: string
  /** Chrome's own test microphone plays its file. Otherwise the test speaks with say(). */
  microphone?: boolean
  /** The language of the browser. */
  locale?: string
}
/** Check the words whose pictures are on view, from left to right: beside the level, on a phone above the conversation. The search needs a moment. */
export async function shows(page: Page, ...words: string[]) {
  const images = page.locator(".expanded #pictures img, body:not(.expanded) .word-pictures img").locator("visible=true")
  const read = () => images.evaluateAll((all) => all.map((image) => (image as HTMLImageElement).alt.split(":")[0]))
  for (let i = 0; i < 100 && (await read()).join() !== words.join(); i++) await Bun.sleep(50)
  assert.deepEqual(await read(), words)
  await Promise.all((await images.all()).map((image) => image.evaluate((e) => (e as HTMLImageElement).decode())))
}
/** The chat model needs a real graphics chip. On macOS a browser without a window reaches it only through Metal. */
export const gpu = ["--enable-unsafe-webgpu", "--enable-webgl", "--ignore-gpu-blocklist", process.platform === "darwin" ? "--use-angle=metal" : "--enable-unsafe-swiftshader"]
export const hasGraphicsChip = (page: Page) =>
  page.evaluate(async () => {
    const adapter = await (navigator as any).gpu?.requestAdapter()
    return !!adapter && adapter.info.architecture !== "swiftshader"
  })
/** Draw over the dotted lines of a letter with the mouse. */
export async function traceOver(page: Page, drawing: Locator) {
  await drawing.scrollIntoViewIfNeeded()
  const strokes = await drawing.evaluate((host) => {
    const path = host.querySelector<SVGPathElement>("path:not([data-decor])")!
    const place = path.getScreenCTM()!
    return path.getAttribute("d")!.split(/(?=M)/).map((line) => {
      const stroke = document.createElementNS("http://www.w3.org/2000/svg", "path")
      stroke.setAttribute("d", line)
      const length = stroke.getTotalLength()
      return Array.from({ length: 13 }, (_, i) => {
        const { x, y } = stroke.getPointAtLength((length * i) / 12).matrixTransform(place)
        return [x, y] as const
      })
    })
  })
  for (const [start, ...rest] of strokes) {
    await page.mouse.move(...start)
    await page.mouse.down()
    for (const point of rest) await page.mouse.move(...point)
    await page.mouse.up()
  }
}
/** Fill in a whole worksheet with its own solutions, except the drawings. */
export const solve = (sheet: Locator) =>
  sheet.evaluate((root) => {
    const write = (input: HTMLInputElement, value: string) => {
      input.value = value
      input.dispatchEvent(new Event("input", { bubbles: true }))
    }
    for (const field of root.querySelectorAll<HTMLElement>("[data-solution]:not([data-example]), .ws-answer-box[data-key]")) write(field.querySelector("input, textarea")!, field.dataset.solution ?? field.dataset.key!)
    for (const choice of root.querySelectorAll<HTMLElement>(".ws-choice[data-correct]")) choice.querySelector("input")!.click()
  })
/** The built site in a new browser, with the real models and a microphone that the test speaks into. */
export async function openSite({ args = ["--disable-webgl"], size = { width: 920, height: 730 }, base = "/", microphone = true, locale = "en-US" }: Options = {}) {
  const site = serveSite({
    root: "dist",
    port: 0,
    base,
    extra: async (path) =>
      path.startsWith(base + models)
        ? new Response(Bun.file(await modelFile(decodeURIComponent(path.slice(base.length + models.length)))), { headers: { "access-control-allow-origin": "*" } })
        : undefined,
  })
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
    // Chrome's translator would first download its language packs.
    args: ["--use-fake-ui-for-media-stream", "--disable-features=TranslationAPI", ...args],
  })
  const page = await browser.newPage({ viewport: size, locale })
  page.setDefaultTimeout(30000)
  const faults: string[] = []
  page.on("pageerror", (error) => faults.push(error.message))
  page.on("console", (message) => {
    if (message.type() === "error") faults.push(message.text().slice(0, 200))
  })
  page.on("response", (response) => {
    if (response.status() >= 400) faults.push(response.status() + " " + response.url())
  })
  // Everything comes from the site itself. Only the models come from Hugging Face, and all of them from the repository of the app.
  page.on("request", (request) => {
    if (!/^(blob|data):/.test(request.url()) && new URL(request.url()).origin !== site.url.origin && !request.url().startsWith(repository)) faults.push(request.url())
  })
  page.on("websocket", (socket) => faults.push(socket.url()))
  // The workbook opens a window of its own, so this goes for every page.
  const context = page.context()
  await context.addInitScript((microphone) => {
    const w = window as any
    // Every text that goes to a voice, in order, and how the last one is to sound.
    w.spoken = []
    const post = Worker.prototype.postMessage
    Worker.prototype.postMessage = function (this: Worker, message: any, ...rest: any[]) {
      if (message?.text && typeof message.text === "string") {
        w.spoken.push(message.text)
        if (message.speed) w.manner = message
      }
      return post.call(this, message, ...(rest as []))
    }
    if (!microphone) return
    let room: { context: AudioContext; out: MediaStreamAudioDestinationNode }
    const play = (samples: Float32Array<ArrayBuffer>, rate: number, loop = false) => {
      const audio = room.context.createBuffer(1, samples.length, rate)
      audio.copyToChannel(samples, 0)
      const node = new AudioBufferSourceNode(room.context, { buffer: audio, loop })
      node.connect(room.out)
      node.start()
      return node
    }
    // How often the page asked for the microphone.
    w.asked = 0
    navigator.mediaDevices.getUserMedia = async () => {
      w.asked++
      const context = new AudioContext()
      room = { context, out: context.createMediaStreamDestination() }
      // No room is completely silent.
      play(Float32Array.from({ length: context.sampleRate }, () => (Math.random() - 0.5) / 2000), context.sampleRate, true)
      return room.out.stream
    }
    w.say = (base64: string, rate: number) => {
      const samples = new Float32Array(Uint8Array.from(atob(base64), (sign) => sign.charCodeAt(0)).buffer)
      return new Promise((done) => play(samples, rate).addEventListener("ended", done))
    }
  }, microphone)
  // The app loads its models by itself. It runs its own download and checksum code and gets the files from the copies on this disk.
  await context.route("https://huggingface.co/**", (route) =>
    route.fulfill({ status: 307, headers: { location: site.url.origin + base + models + encodeURIComponent(route.request().url()), "access-control-allow-origin": "*" } }),
  )

  const find = (action: string) => page.locator(`[data-action="${action}"]:visible`).first()
  const click = async (action: string) => {
    console.log(new Date().toISOString(), "INFO click", action)
    await find(action).click()
  }
  /** Choose the language of the explanations and perhaps another one to learn, which loads the page again. */
  const choose = async (native: string, learning?: string) => {
    await click("language")
    if (learning) await click("learn-" + learning)
    await click("explain-" + native)
    await page.waitForSelector(`#language [data-action="explain-${native}"][aria-pressed=true]`)
    const loaded = learning && page.waitForEvent("load")
    await click("languages-apply")
    await loaded
    await page.waitForSelector(`html[lang=${native}]`, { state: "attached" })
    await page.waitForSelector("#language", { state: "hidden" })
  }
  /** Wait until nothing plays. The app ignores the microphone while the teacher speaks. */
  const quiet = () =>
    page.waitForFunction(() => document.querySelector("#transport") && !document.querySelector('#transport :is([data-action="stop"], [data-icon="Pause"])'))
  const clips = new Map<string, [string, number]>()
  /** Texts for say(). A Russian voice reads them, or an English one if they are in Latin letters. */
  async function rehearse(...texts: string[]) {
    for (const text of texts) {
      // Other languages stand in front: "de:Guten Tag".
      const [, language = /[a-z]/i.test(text) ? "en" : "ru", words] = /^(?:([a-z]{2}):)?(.*)$/s.exec(text)!
      const clip = await page.evaluate(async ([language, text]) => {
        const w = window as any
        w.maker ??= new (await import(new URL("tts/nano.js", document.baseURI).href)).BrowserTTS()
        const { samples, sampleRate } = await w.maker.synthesize(text, { language, speaker: "F", speed: 0.85 })
        const bytes = new Uint8Array(samples.buffer, samples.byteOffset, samples.byteLength)
        let binary = ""
        for (let i = 0; i < bytes.length; i += 8192) binary += String.fromCharCode(...bytes.subarray(i, i + 8192))
        w.spoken = []
        return [btoa(binary), sampleRate] as [string, number]
      }, [language, words])
      clips.set(text, clip)
    }
    await page.evaluate(() => {
      ;(window as any).maker.dispose()
      ;(window as any).maker = undefined
    })
  }
  return {
    page,
    faults,
    url: site.url.origin + base,
    find,
    click,
    choose,
    quiet,
    rehearse,
    /** Speak into the open microphone as soon as the app listens. */
    async say(text: string) {
      await page.waitForFunction(() => document.querySelector("#level") && !document.querySelector('[data-action="mic"] [data-icon="LoaderCircle"]'), undefined, { timeout: 60000 })
      await quiet()
      await page.evaluate(([clip, rate]) => (window as any).say(clip, rate), clips.get(text)!)
    },
    /** A voice gets exactly this text after an action. */
    async reads(text: string, act: () => Promise<unknown>) {
      await page.evaluate(() => ((window as any).spoken = []))
      await act()
      const spoken = async () => unstressed((await page.evaluate(() => (window as any).spoken as string[])).join(" "))
      for (let i = 0; (await spoken()).length < text.length && i < 400; i++) await Bun.sleep(50)
      assert.equal(await spoken(), text)
    },
    async noOverflow() {
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true)
    },
    /** Change something in the settings and close them. */
    async setting(change: () => Promise<unknown>) {
      await click("settings")
      await change()
      await page.keyboard.press("Escape")
    },
    async close() {
      await browser.close()
      await site.stop(true)
    },
  }
}
export type Site = Awaited<ReturnType<typeof openSite>>

/** Run one part of the browser test. Its report goes to output/. */
export async function run(name: string, options: Options, test: (site: Site) => Promise<object | void>) {
  const started = performance.now()
  const site = await openSite(options)
  try {
    const facts = await test(site)
    assert.deepEqual(site.faults, [])
    const seconds = Math.round((performance.now() - started) / 1000)
    await Bun.write(`output/e2e-${name}.json`, JSON.stringify({ name, seconds, ...facts }, null, 2))
    console.log(new Date().toISOString(), "INFO passed", name, `seconds=${seconds}`)
  } catch (error) {
    await site.page.screenshot({ path: `output/e2e-${name}.png` }).catch(() => {})
    if (site.faults.length) console.error(name, site.faults)
    throw error
  } finally {
    await site.close()
  }
}
