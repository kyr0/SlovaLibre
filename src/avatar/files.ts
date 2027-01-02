import { decompress, init } from "defuss-brotli/decompressor/slim"
import { teachers, type Teacher } from "../learning/dialogue"
import { fileStore } from "../local/files"
import { ownFile } from "../local/mirror"

/** The 3D models lie beside the voices on Hugging Face. `public/avatar/` holds the originals, which the build leaves out. */
export const models: Record<string, { bytes: number; sha256: string }> = {
  "ru/female": { bytes: 2_318_509, sha256: "fc6e91898ab20d793c9532f98b02aacec66c933dc042a9e11ff3d5133877e9ad" },
  "ru/male": { bytes: 1_884_221, sha256: "f11ed871565207659c86c6d33060c106bef73882a2bc230413a3571f8922dfe0" },
  "de/female": { bytes: 1_624_585, sha256: "828cdddcde56136f696f874f84055e83a5bf6e42b63f005aa477e549e043531d" },
  "de/male": { bytes: 1_557_263, sha256: "ebd3cbef8c1f5d8f36b846630e74b23d266de536b6dea14ac04c58a1fdb1678d" },
  "en/female": { bytes: 1_737_182, sha256: "b28c8b8d55df52170338c1df667a9f52b339261ec00b093f22595e85019807da" },
  "en/male": { bytes: 1_615_418, sha256: "c3012d64b789dae4f1692f7f9be6a1bf79c037d76e6ffe235b37911e2ecf77e0" },
}
export const modelCache = "tutors-v1"

/** Models and portraits are stored with Brotli. The build copies the decoder to brotli/. */
const decoder = () => init(new URL("brotli/decompressor.wasm", document.baseURI))
async function unpack(name: string) {
  const [response] = await Promise.all([fetch("avatar/" + name + ".br"), decoder()])
  if (!response.ok) throw new Error(name + ": HTTP " + response.status)
  const bytes = new Uint8Array(await response.arrayBuffer())
  // Some static hosts label .br files with Content-Encoding, and the browser has already unpacked them.
  const magic = String.fromCharCode(...bytes.subarray(0, 4))
  return magic === "RIFF" ? bytes : decompress(bytes)
}

export async function model(teacher: Teacher) {
  const { files } = teachers[teacher]
  const store = fileStore(modelCache, "3D model", { tutor: { url: ownFile(`avatars/${files}.glb.br`), ...models[files]! } })
  const [{ tutor }] = await Promise.all([store.load(() => {}), decoder()])
  return decompress(tutor)
}

const portraits = new Map<Teacher, Promise<string>>()
/** URL of the still portrait. It stays valid for the whole session. */
export function portrait(teacher: Teacher) {
  let url = portraits.get(teacher)
  if (!url) {
    url = unpack(teachers[teacher].files + ".webp").then((bytes) =>
      URL.createObjectURL(new Blob([bytes as Uint8Array<ArrayBuffer>], { type: "image/webp" })),
    )
    url.catch(() => portraits.delete(teacher))
    portraits.set(teacher, url)
  }
  return url
}
