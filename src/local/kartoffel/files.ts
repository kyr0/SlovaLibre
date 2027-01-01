import { fileStore } from "../files"

const revision = "fe5ae11e83c24ca3f5fd30f23a6337f861838108"
const base = `https://huggingface.co/SebastianBodza/Kartoffel-TinyVoca-Nano/resolve/${revision}/`

/** The German voice model, exactly as published. */
export const files = {
  acoustic: {
    url: base + "onnx/acoustic.onnx",
    bytes: 19_452_688,
    sha256: "70effce44a53b0e4aab14ad5b1acc6ae51ef75a23d94ad6b20d412036ba69824",
  },
  vocoder: {
    url: base + "onnx/vocoder.onnx",
    bytes: 8_205_570,
    sha256: "0c9479aa0824a0d05832cf8700b1c25d11311b0385c23857dc0f3e47ac3637d6",
  },
  /** Guesses the pronunciation of words that the dictionary does not have. */
  g2p: {
    url: base + "src/dizione/built/g2p.npz",
    bytes: 2_355_356,
    sha256: "77d482b39199a2a1197904c073c9d62292c6f65a337183627e14dd77db09714b",
  },
} as const

export const { bytes: allBytes, load: loadFiles, missing: missingBytes, remove: removeFiles } = fileStore("kartoffel-nano-v0.3.3", "German voice", files)
