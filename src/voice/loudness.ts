import { sidechainCompressor } from "defuss-audio-processors/effects/sidechain_compressor"
import { compile } from "./dsp"

/** The loudest setting. 1 plays every line as it was prepared. */
export const loudest = 1.5
/** Read a stored volume. Anything unexpected becomes 100 percent. */
export function readVolume(stored: string | null) {
  const value = stored === null || !stored.trim() ? 1 : Number(stored)
  return value >= 0 && value <= loudest ? value : 1
}
/** The gain for a volume. Above 1 the compressor takes a part back, so the gain rises faster than the loudness. */
export const gainOf = (volume: number) => (volume <= 1 ? volume : 1 + 2.2 * (volume - 1))

/** Lines peak at -1 dB. Up to 100 percent the compressor leaves them alone, above that it holds the peaks there. */
export const compression = {
  source: 1, // The sound controls its own gain
  threshold: -1,
  ratio: 100,
  knee: 0,
  attack: 0,
  release: 0.08,
  lookahead: 0.002,
}

/** The compressor on the audio thread. The live mode of the library needs an isolated page, which a static host
 * cannot offer, so volume-worklet.ts drives the same engine without shared memory. */
export async function compressorNode(context: AudioContext) {
  const { name, params, inputs, outputs } = sidechainCompressor.spec
  const [module] = await Promise.all([
    compile(sidechainCompressor),
    context.audioWorklet.addModule(new URL("volume-worklet.js", document.baseURI)),
  ])
  return new AudioWorkletNode(context, "volna-volume", {
    channelCount: 2,
    channelCountMode: "explicit",
    outputChannelCount: [2],
    processorOptions: { spec: { name, params, inputs, outputs }, module, values: compression },
  })
}
