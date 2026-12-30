import { decompress, init } from "defuss-brotli/decompressor/slim"
import { teachers, type Teacher } from "../learning/dialogue"

/** The models and portraits in avatar/ are stored with Brotli. The build copies the decoder to brotli/. */
async function unpack(name: string) {
  const [response] = await Promise.all([
    fetch("avatar/" + name + ".br"),
    init(new URL("brotli/decompressor.wasm", document.baseURI)),
  ])
  if (!response.ok) throw new Error(name + ": HTTP " + response.status)
  const bytes = new Uint8Array(await response.arrayBuffer())
  // Some static hosts label .br files with Content-Encoding, and the browser has already unpacked them.
  const magic = String.fromCharCode(...bytes.subarray(0, 4))
  return magic === "glTF" || magic === "RIFF" ? bytes : decompress(bytes)
}

export const model = (teacher: Teacher) => unpack(teachers[teacher].model + ".glb")

const portraits = new Map<Teacher, Promise<string>>()
/** URL of the still portrait. It stays valid for the whole session. */
export function portrait(teacher: Teacher) {
  let url = portraits.get(teacher)
  if (!url) {
    url = unpack(teachers[teacher].poster + ".webp").then((bytes) =>
      URL.createObjectURL(new Blob([bytes as Uint8Array<ArrayBuffer>], { type: "image/webp" })),
    )
    url.catch(() => portraits.delete(teacher))
    portraits.set(teacher, url)
  }
  return url
}
