import type { VoiceDetector } from "defuss-vad/silero-web"
import type { MicFrame } from "./mic-frames"

export interface MicCallbacks {
  /** Sound arrives from the device. Only now may the app ask the learner to speak. */
  onReady(): void
  onStart(): void
  /** `voiced` tells speech from the silence before and after it. */
  onFrame(pcm: Int16Array, mono16k: Int16Array, voiced?: boolean): void
  onEnd(): void
  onLevel(level: number): void
  onError(error: Error): void
}

export const detectorOptions = {
  hopSize: 512,
  threshold: 0.4, // Keep soft consonants and quiet word endings.
  rmsFloor: 0.0025,
  debounceOn: 1, // 32 ms confirmation before muting the tutor.
  debounceOff: 40, // Learners pause to think: bridge 1280 ms. The silence is part of the recording.
}
/** Choices for the pause that ends a turn, in frames of 32 ms. */
export const pauses = [24, 40, 60]
const preRollFrames = 20
/** Speech to hear before the level of a turn is set, 320 ms. */
const levelFrames = 10

export class MicGate {
  private preRoll: MicFrame[] = []
  private closed = false
  private ticks = 0
  /** Start of a turn, held back until its level is known. */
  private held?: { frames: (MicFrame & { voiced?: boolean })[]; voiced: Int16Array[] }
  private adjust = (frame: MicFrame) => frame
  constructor(
    private detector: VoiceDetector,
    private callbacks: Omit<MicCallbacks, "onReady">,
    /** Finds one gain for a whole turn from its first frames with speech. */
    private boost?: (voiced: Int16Array[]) => (frame: MicFrame) => MicFrame,
  ) {}

  private send(frame: MicFrame & { voiced?: boolean }) {
    if (this.closed) return
    const { pcm, vad } = this.adjust(frame)
    this.callbacks.onFrame(pcm, vad, frame.voiced)
  }
  private release() {
    if (!this.held) return
    const { frames, voiced } = this.held
    this.held = undefined
    this.adjust = this.boost!(voiced)
    for (const frame of frames) this.send(frame)
  }

  async consume({ pcm, vad: input }: MicFrame) {
    if (this.closed) return
    const result = await this.detector.process(input)
    if (this.closed) return
    if (result.onVoiceStart) {
      this.callbacks.onStart() // Interrupt local audio before sending the first frame.
      if (this.boost) this.held = { frames: this.preRoll, voiced: [] }
      else for (const frame of this.preRoll) this.send(frame)
      this.preRoll = []
    }
    if (this.closed) return
    if (result.isVoiceStable || result.onVoiceEnd) {
      const frame = { pcm, vad: input, voiced: result.isVoice }
      if (this.held) {
        this.held.frames.push(frame)
        if (result.isVoice) this.held.voiced.push(input)
        if (this.held.voiced.length >= levelFrames || result.onVoiceEnd) this.release()
      } else this.send(frame)
      // The next word may start right after this turn. The silence since the last sound belongs to both.
      this.preRoll = result.isVoice ? [] : [...this.preRoll, { pcm, vad: input }].slice(-preRollFrames)
      if (!this.closed && result.onVoiceEnd) this.callbacks.onEnd()
    } else {
      // Silence remains local, except for 640 ms preceding a confirmed onset.
      this.preRoll.push({ pcm, vad: input })
      if (this.preRoll.length > preRollFrames) this.preRoll.shift()
    }
    if (!this.closed && ++this.ticks % 2 === 0) this.callbacks.onLevel(Math.min(1, 8 * result.rms))
  }

  close() {
    if (this.closed) return
    this.closed = true
    this.held = undefined
    this.preRoll.length = 0
    void this.detector.destroy()
  }
}
