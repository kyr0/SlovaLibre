import { loudnessMeter } from "defuss-audio-processors/analysis/loudness_meter"
import { limiter } from "defuss-audio-processors/effects/limiter"
import { parametricEq } from "defuss-audio-processors/effects/parametric_eq"
import { reverb } from "defuss-audio-processors/effects/reverb"
import { sidechainCompressor } from "defuss-audio-processors/effects/sidechain_compressor"
import { compile, Stage } from "./dsp"

const processors = [parametricEq, sidechainCompressor, limiter, reverb, loudnessMeter]
let modules: Promise<WebAssembly.Module[]> | undefined
/** Load the processors before the first line needs them. */
export function warmPolish() {
  return (modules ??= Promise.all(processors.map(compile)).catch((error) => {
    modules = undefined
    throw error
  }))
}

/** Every line plays at this loudness (LUFS). It is close to the average of the unprocessed voices. */
const target = -14
const lookahead = 0.002
const fadeSeconds = 0.012
/** The room is about 32 dB quieter than the voice: a hint of space, not an echo. */
const roomLevel = 0.055
const roomSeconds = 0.6

/** Clean up one complete line of speech, before playback changes its speed.
 *
 * The Russian voice model adds a steady 12 kHz tone, exactly half its sample rate. At reduced speed the tone moves
 * down to 10.2 or 8.4 kHz. The high cut has its zero there. `room` holds the reverb alone, so that
 * the avatar can follow the dry voice. */
export async function polish(samples: Float32Array, rate: number) {
  const [eq, compressor, limit, space, meter] = await warmPolish()
  // The meter needs a few blocks of 400 ms, even for a single short word.
  const loudness = (mono: Float32Array) =>
    new Stage(loudnessMeter, meter, rate, {}).run(mono, rate / 2)[2].at(-1)!
  let [voice] = new Stage(parametricEq, eq, rate, {
    b1Type: 4, // Low cut, 24 dB per octave
    b1Frequency: 70,
    b1Slope: 1,
    b8Type: 5, // High cut, 48 dB per octave
    b8Frequency: 10500,
    b8Slope: 3,
  }).run(samples)
  const level = loudness(voice)
  if (level < -60) return { voice: samples, room: [] }
  // The same distance to the threshold for loud and quiet clips.
  const even = 10 ** ((-20 - level) / 20)
  voice = voice.map((v) => v * even)
  ;[voice] = new Stage(sidechainCompressor, compressor, rate, {
    source: 1, // The voice controls its own gain
    detector: 1, // RMS
    threshold: -24,
    ratio: 2.5,
    knee: 8,
    attack: 0.005,
    release: 0.12,
  }).run(voice)
  const delay = Math.round(lookahead * rate)
  ;[voice] = new Stage(
    limiter,
    limit,
    rate,
    { ceiling: -1, gain: Math.min(24, Math.max(-12, target - loudness(voice))) },
    lookahead,
  ).run(voice, delay)
  voice = voice.slice(delay)
  // Some clips of the voice models stop within a sound. A short fade avoids the click.
  const fade = Math.min(voice.length, Math.round(fadeSeconds * rate))
  for (let i = 0; i < fade; i++) voice[voice.length - 1 - i] *= i / fade
  const room = new Stage(
    reverb,
    space,
    rate,
    {
      decay: 0.1, // With the lines of this size the room decays in about half a second.
      size: 0.2,
      wet: 1,
      chorusAmount: 0,
      preLowCutoff: 57, // MIDI notes: 220 Hz to 4.2 kHz
      preHighCutoff: 108,
      highCutoff: 95,
      highGain: -3,
    },
    0.1,
  ).run(voice, Math.round(roomSeconds * rate))
  return { voice, room: room.map((channel) => channel.map((v) => v * roomLevel)) }
}
