import { createVoiceDetector } from "defuss-vad/silero-web"
import { sileroUrl } from "./silero"
import type { MicFrame } from "./mic-frames"
import { cleanerModules, createBoost, createCleaner } from "./clean"
import { detectorOptions, MicGate, type MicCallbacks } from "./mic-gate"

async function detector(debounceOff: number, signal: AbortSignal) {
  return createVoiceDetector({
    modelUrl: await sileroUrl(signal),
    wasmPaths: new URL(".", document.baseURI).href,
    cache: false,
    ...detectorOptions,
    debounceOff,
  })
}

// An opened device, above all Bluetooth, first delivers digital zeros. Speech would be lost there.
// A muted microphone never delivers anything else, so stop waiting after 1.6 s.
const maxSilentFrames = 50
interface Listener {
  frame(frame: MicFrame): void
  fail(error: Error): void
}
/**
 * The open microphone. It outlives the sessions, so the browser asks once and the next view can listen at once.
 * Without a listener nothing is processed.
 */
class Device {
  listener?: Listener
  closed = false
  private context = new AudioContext({ latencyHint: "interactive" })
  private ready = Promise.all([
    this.context.resume(),
    this.context.audioWorklet.addModule("mic-worklet.js"),
    // Without the processors the microphone still works, only unfiltered.
    cleanerModules().then(createCleaner).catch(() => undefined),
  ])
  private input?: Promise<void>
  private stream?: MediaStream
  private worklet?: AudioWorkletNode

  constructor() {
    // A session that ends early never waits for this.
    this.ready.catch(() => {})
  }
  /** Ask for the microphone, at the first call only. */
  open() {
    return (this.input ??= this.connect())
  }
  private async connect() {
    const [, , clean] = await this.ready
    if (this.closed) return
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true },
    })
    this.stream = stream
    // Permission can arrive after the learner has switched the microphone off.
    if (this.closed) return this.release()
    const track = stream.getAudioTracks()[0]
    if (!track || track.readyState === "ended") throw new Error("Microphone unavailable.")
    track.onended = () => this.fail(new Error("Microphone disconnected."))
    const worklet = (this.worklet = new AudioWorkletNode(this.context, "volna-mic", {
      channelCount: 1,
      channelCountMode: "explicit",
      numberOfOutputs: 0,
    }))
    worklet.onprocessorerror = () => this.fail(new Error("Microphone processing failed."))
    let waiting = maxSilentFrames
    worklet.port.onmessage = ({ data }: MessageEvent<MicFrame>) => {
      if (waiting) {
        waiting = data.pcm.some((v) => v !== 0) ? 0 : waiting - 1
        if (waiting) return
      }
      if (!this.listener) return
      try {
        this.listener.frame(clean ? clean(data) : data)
      } catch (error) {
        this.fail(error)
      }
    }
    this.context.createMediaStreamSource(stream).connect(worklet)
  }
  private release() {
    for (const track of this.stream?.getTracks() ?? []) {
      track.onended = null
      track.stop()
    }
  }
  private fail(error: unknown) {
    if (this.closed) return
    this.close()
    this.listener?.fail(error instanceof Error ? error : new Error(String(error)))
  }
  close() {
    if (this.closed) return
    this.closed = true
    if (device === this) device = undefined
    this.release()
    this.worklet?.disconnect()
    this.worklet?.port.close()
    void this.context.close()
  }
}
let device: Device | undefined

/**
 * Hands-free capture: voice detection finds the start and end of each turn. Call it after a user gesture.
 * `signal` ends this session without committing a turn. `power` closes the microphone for the browser too.
 */
export async function startMic(
  callbacks: MicCallbacks,
  signal: AbortSignal,
  power: AbortSignal,
  silenceFrames = detectorOptions.debounceOff,
) {
  signal.throwIfAborted()
  power.throwIfAborted()
  if (!navigator.mediaDevices?.getUserMedia || !window.AudioWorkletNode)
    throw new Error("Microphone practice requires HTTPS or localhost and AudioWorklet support.")
  if (!device) {
    const opened = (device = new Device())
    power.addEventListener("abort", () => opened.close(), { once: true })
  }
  const source = device
  let gate: MicGate | undefined
  let listener: Listener | undefined
  let stopped = false
  let cancel = () => {}
  function stop() {
    if (stopped) return
    stopped = true
    // The microphone outlives many sessions. Without this it would keep all of them.
    power.removeEventListener("abort", cancel)
    if (source.listener === listener) source.listener = undefined
    gate?.close()
  }
  const cancelled = new Promise<never>((_, reject) => {
    cancel = () => {
      stop()
      reject(new DOMException("Microphone cancelled", "AbortError"))
    }
    signal.addEventListener("abort", cancel, { once: true })
    power.addEventListener("abort", cancel, { once: true })
  })
  // Later cancellations have nobody waiting for them.
  cancelled.catch(() => {})
  const prepare = async () => {
    const [session, modules] = await Promise.all([detector(silenceFrames, signal), cleanerModules().catch(() => undefined)])
    gate = new MicGate(session, callbacks, modules && ((voiced) => createBoost(modules, voiced)))
    if (stopped) return gate.close()
    // Cold ONNX startup can take longer than the first utterance. Open the device after it.
    await source.open()
  }
  try {
    // A user can leave a permission request unanswered indefinitely.
    await Promise.race([prepare(), cancelled])
  } catch (error) {
    stop()
    // The next attempt has to ask the browser again.
    if (!signal.aborted) source.close()
    throw error
  }
  // Silero is recurrent. Preserve frame order even across async callbacks.
  let pending = Promise.resolve()
  let ready = false
  const fail = (error: unknown) => {
    if (stopped) return
    stop()
    callbacks.onError(error instanceof Error ? error : new Error(String(error)))
  }
  source.listener = listener = {
    frame(frame) {
      if (!ready) callbacks.onReady()
      ready = true
      pending = pending.then(() => (stopped ? undefined : gate!.consume(frame))).catch(fail)
    },
    fail,
  }
}
