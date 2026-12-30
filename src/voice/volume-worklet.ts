import { createEngine, type Engine, type ProcessorSpec } from "defuss-audio-processors"

// AudioWorkletGlobalScope is a distinct realm from Window.
declare const sampleRate: number
declare class AudioWorkletProcessor {}
type Options = { processorOptions: { spec: ProcessorSpec; module: WebAssembly.Module; values: Record<string, number> } }
declare function registerProcessor(name: string, processor: new (options: Options) => AudioWorkletProcessor): void

class VolumeProcessor extends AudioWorkletProcessor {
  private readonly engine: Engine
  constructor({ processorOptions: { spec, module, values } }: Options) {
    super()
    this.engine = createEngine(spec, module, sampleRate, 2, values)
  }
  process([input]: Float32Array[][], [output]: Float32Array[][]) {
    const { engine } = this
    const count = output[0].length
    // Nothing plays: the graph passes no channels. The key inputs stay silent, the sound controls itself.
    for (const channel of [0, 1]) {
      if (input[channel]) engine.inputs[channel].set(input[channel])
      else engine.inputs[channel].fill(0, 0, count)
    }
    engine.process(count)
    output.forEach((side, channel) => side.set(engine.outputs[channel].subarray(0, count)))
    return true
  }
}

registerProcessor("volna-volume", VolumeProcessor)
