// The package is installed under a second name, and its own types only know the first.
declare module "ort-speech/wasm" {
  export * from "onnxruntime-common"
}
