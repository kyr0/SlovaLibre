import { createEngine, load, type Engine, type Processor } from "defuss-audio-processors"

/** Compile a processor once. The build copies the WebAssembly files to dsp/, tests read them from the package. */
export function compile({ spec }: Processor) {
  const file = spec.wasm!.pathname.split("/").at(-1)!
  return load(typeof document === "undefined" ? spec : { wasm: new URL("dsp/" + file, document.baseURI) })
}

/** One processor with its own memory. It runs on complete clips and on successive pieces of a stream. */
export class Stage {
  private readonly engine: Engine
  constructor(
    private readonly processor: Processor,
    module: WebAssembly.Module,
    rate: number,
    params: Record<string, number>,
    capacity?: number,
  ) {
    this.engine = createEngine(processor.spec, module, rate, 1, params, capacity)
  }
  set(name: string, value: number) {
    this.engine.set(
      this.processor.spec.params.findIndex((param) => param.name === name),
      value,
    )
  }
  /** Every input channel hears the same mono signal, followed by `tail` samples of silence. */
  run(mono: Float32Array, tail = 0) {
    const { engine } = this
    const length = mono.length + tail
    const out = engine.outputs.map(() => new Float32Array(length))
    for (let at = 0; at < length; at += engine.block) {
      const count = Math.min(engine.block, length - at)
      const piece = mono.subarray(at, at + count)
      for (const input of engine.inputs) {
        input.fill(0, piece.length, count)
        input.set(piece)
      }
      engine.process(count)
      engine.outputs.forEach((output, channel) => out[channel].set(output.subarray(0, count), at))
    }
    return out
  }
}
