import type { TutorAvatar } from "../avatar"
import type { Mood } from "../learning/content"
import { doubled } from "./double"
import { compressorNode, gainOf } from "./loudness"
import { polish, warmPolish } from "./polish"

/** The Russian voices have half this rate, see double.ts. */
export const outputRate = 48000

/** One audio clock for streamed PCM, offline clips and per-sentence expressions. */
export class Playback {
  private context?: AudioContext
  private analyser?: AnalyserNode
  private gain?: GainNode
  private avatar?: TutorAvatar
  private active = new Set<AudioBufferSourceNode>()
  /** Reverb and effects. They may ring out after the last word, so nobody waits for them. */
  private rooms = new Set<AudioBufferSourceNode>()
  private timeline = 0
  private completed?: () => void
  private cues: { time: number; mood: Mood }[] = []
  private raf = 0
  private _volume = 1
  /** Settles when the compressor stands between the voices and the speakers. */
  private compressing?: Promise<void>
  private compressed = false
  private pending?: Mood
  private currentMood: Mood = "neutral"
  private tutorActive = false
  rate = 1
  get muted() {
    return this._volume === 0
  }
  /** From 0, silent, to 1.5. */
  get volume() {
    return this._volume
  }
  get paused() {
    return this.context?.state === "suspended"
  }
  set volume(value: number) {
    this._volume = value
    // A jump of the gain would click.
    this.gain?.gain.setTargetAtTime(this.level, this.context!.currentTime, 0.015)
  }
  /** Without the compressor, more than 100 percent would crackle. */
  private get level() {
    return gainOf(this.compressed ? this._volume : Math.min(1, this._volume))
  }
  private async compress(context: AudioContext, gain: GainNode) {
    const node = await compressorNode(context)
    gain.disconnect()
    gain.connect(node).connect(context.destination)
    this.compressed = true
    gain.gain.value = this.level
  }
  attach(avatar?: TutorAvatar) {
    this.avatar = avatar
    if (!avatar) return
    if (this.tutorActive) {
      avatar.setAnalyser(this.analyser || null)
      avatar.setEmotion(this.currentMood)
    }
  }
  async ready() {
    if (!this.context) {
      this.context = new AudioContext({ latencyHint: "interactive", sampleRate: outputRate })
      this.analyser = this.context.createAnalyser()
      this.analyser.fftSize = 1024
      this.analyser.smoothingTimeConstant = 0.3
      this.gain = this.context.createGain()
      this.gain.gain.value = this.level
      this.analyser.connect(this.gain).connect(this.context.destination)
      warmPolish().catch(() => {})
      this.compressing = this.compress(this.context, this.gain).catch(() => {})
    }
    // Resume first, while the tap still counts for the browser.
    await Promise.all([this.context.resume(), this.compressing])
  }
  pause() {
    return this.context?.suspend()
  }
  stop() {
    cancelAnimationFrame(this.raf)
    this.completed = undefined
    this.timeline = 0
    this.pending = undefined
    this.cues = []
    for (const node of [...this.active, ...this.rooms]) {
      node.onended = null
      node.stop()
      node.disconnect()
    }
    this.active.clear()
    this.rooms.clear()
    this.currentMood = "neutral"
    this.tutorActive = false
    this.avatar?.setAnalyser(null)
    this.avatar?.setEmotion("neutral")
  }
  mood(mood: Mood) {
    this.pending = mood
  }
  private animate = () => {
    // Always advance the queue, even during model load or in portrait mode.
    while (this.cues.length && this.cues[0].time <= this.context!.currentTime + 0.02) {
      this.currentMood = this.cues.shift()!.mood
      this.avatar?.setEmotion(this.currentMood)
    }
    if (this.cues.length) this.raf = requestAnimationFrame(this.animate)
  }
  /** Audio of the learner's role bypasses the analyser, so the avatar keeps its mouth shut. */
  private schedule(audio: AudioBuffer, learner = false, rate = this.rate, room?: AudioBuffer) {
    const context = this.context!
    const node = context.createBufferSource()
    node.buffer = audio
    node.playbackRate.value = rate
    if (!learner && !this.tutorActive) {
      this.tutorActive = true
      this.avatar?.setAnalyser(this.analyser!)
    }
    node.connect(learner ? this.gain! : this.analyser!)
    const at = Math.max(this.timeline, context.currentTime + (this.timeline ? 0.008 : 0.038))
    if (this.pending) {
      this.cues.push({ time: at, mood: this.pending })
      this.pending = undefined
      if (this.cues.length === 1) this.animate()
    }
    this.active.add(node)
    this.timeline = at + audio.duration / node.playbackRate.value
    node.onended = () => {
      node.disconnect()
      this.active.delete(node)
      if (this.active.size === 0) this.complete()
    }
    node.start(at)
    if (room) this.ring(room, at, rate)
  }
  /** Sound beside the voice. The avatar does not move its lips to it. */
  private ring(audio: AudioBuffer, at: number, rate = 1) {
    const node = this.context!.createBufferSource()
    node.buffer = audio
    node.playbackRate.value = rate
    node.connect(this.gain!)
    this.rooms.add(node)
    node.onended = () => {
      node.disconnect()
      this.rooms.delete(node)
    }
    node.start(at)
  }
  /** Stay silent between two lines. */
  rest(seconds: number) {
    this.timeline = Math.max(this.timeline, this.context!.currentTime) + seconds
  }
  /** Play an effect at once. The next line waits `lead` seconds and then speaks over the end of it. */
  effect(channels: Float32Array[], lead: number) {
    const context = this.context!
    const audio = context.createBuffer(channels.length, channels[0].length, context.sampleRate)
    channels.forEach((channel, i) => audio.getChannelData(i).set(channel))
    this.ring(audio, context.currentTime)
    this.timeline = context.currentTime + lead
  }
  /** Clean up a complete line and play it. If the processors are missing, it plays unchanged. */
  private async line(samples: Float32Array, sampleRate: number, signal: AbortSignal, learner: boolean) {
    const { voice, room } = await polish(samples, sampleRate).catch(() => ({ voice: samples, room: [] }))
    signal.throwIfAborted()
    const buffer = (channels: Float32Array[]) => {
      const half = 2 * sampleRate === this.context!.sampleRate
      const data = half ? channels.map(doubled) : channels
      const audio = this.context!.createBuffer(data.length, data[0].length, half ? 2 * sampleRate : sampleRate)
      data.forEach((channel, i) => audio.getChannelData(i).set(channel))
      return audio
    }
    this.schedule(buffer([voice]), learner, this.rate, room.length ? buffer(room) : undefined)
  }
  pcm(samples: Int16Array, learner = false, rate = learner ? 1 : this.rate) {
    if (!samples.length) return
    const buffer = this.context!.createBuffer(1, samples.length, 24000)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < samples.length; i++) data[i] = samples[i] / 32768
    this.schedule(buffer, learner, rate)
  }
  async synthesized(samples: Float32Array, sampleRate: number, signal: AbortSignal, learner = false) {
    if (!samples.length) throw new Error("Empty speech")
    await this.line(samples, sampleRate, signal, learner)
  }
  async cached(url: string, signal: AbortSignal, learner = false) {
    const res = await fetch(url, { signal })
    if (!res.ok) throw new Error("Missing speech clip")
    const data = await this.context!.decodeAudioData(await res.arrayBuffer())
    await this.line(data.getChannelData(0), data.sampleRate, signal, learner)
  }
  finish(done: () => void) {
    this.completed = done
    if (!this.active.size) this.complete()
  }
  private complete() {
    if (!this.completed) return
    cancelAnimationFrame(this.raf)
    this.cues = []
    this.pending = undefined
    this.currentMood = "neutral"
    this.tutorActive = false
    this.avatar?.setAnalyser(null)
    this.avatar?.setEmotion("neutral")
    const fn = this.completed
    this.completed = undefined
    fn()
  }
}
