// Compresses finished models for the app and draws their still portraits: bun pack.ts <name>…
// Reads work/<name>/raw.glb, writes public/avatar/<file>.glb.br and <file>.webp.br.
import { mkdirSync } from "node:fs"
import { dirname } from "node:path"
import { compress, init } from "defuss-brotli/compressor"
import { MeshoptEncoder } from "meshoptimizer"
import sharp from "sharp"
import { openStage } from "./stage"
import tutors from "./tutors.json"

const meshopt = "EXT_meshopt_compression"
type View = { buffer: number; byteOffset: number; byteLength: number; extensions?: Record<string, unknown> }
type Gltf = {
  accessors: { bufferView: number; count: number; type: string }[]
  bufferViews: View[]
  buffers: { byteLength: number; extensions?: Record<string, unknown> }[]
  extensionsUsed: string[]
  extensionsRequired: string[]
}

/** Packs every array of numbers with Meshopt. Pictures stay as they are. */
function pack(glb: Uint8Array) {
  const view = new DataView(glb.buffer, glb.byteOffset, glb.byteLength)
  const end = 20 + view.getUint32(12, true)
  const json: Gltf = JSON.parse(new TextDecoder().decode(glb.subarray(20, end)))
  const numbers = glb.subarray(end + 8)
  const users = new Map(json.accessors.map((accessor) => [accessor.bufferView, accessor]))
  const chunks: Uint8Array[] = []
  let size = 0
  let plain = 0
  const place = (bytes: Uint8Array) => {
    const start = size
    const room = (4 - (bytes.length % 4)) % 4
    chunks.push(bytes, new Uint8Array(room))
    size += bytes.length + room
    return start
  }
  for (const [i, part] of json.bufferViews.entries()) {
    const bytes = numbers.subarray(part.byteOffset, part.byteOffset + part.byteLength)
    const user = users.get(i)
    if (!user) {
      part.byteOffset = place(bytes)
      continue
    }
    const stride = bytes.length / user.count
    const mode = user.type === "SCALAR" ? "TRIANGLES" : "ATTRIBUTES"
    const small = MeshoptEncoder.encodeGltfBuffer(bytes, user.count, stride, mode)
    const byteOffset = place(small)
    part.extensions = {
      [meshopt]: { buffer: 0, byteOffset, byteLength: small.length, byteStride: stride, count: user.count, mode },
    }
    // Without the extension the numbers would lie in a second buffer. It has no content, only a length.
    part.buffer = 1
    part.byteOffset = plain
    plain += (part.byteLength + 3) & ~3
  }
  json.buffers = [{ byteLength: size }, { byteLength: plain, extensions: { [meshopt]: { fallback: true } } }]
  json.extensionsUsed = json.extensionsRequired = [...json.extensionsUsed, meshopt]
  const text = new TextEncoder().encode(JSON.stringify(json))
  const wide = (text.length + 3) & ~3
  const out = new Uint8Array(28 + wide + size).fill(32)
  const head = new DataView(out.buffer)
  for (const [at, value] of [[0, 0x46546c67], [4, 2], [8, out.length], [12, wide], [16, 0x4e4f534a], [20 + wide, size], [24 + wide, 0x4e4942]]) head.setUint32(at, value, true)
  out.set(text, 20)
  let at = 28 + wide
  for (const chunk of chunks) {
    out.set(chunk, at)
    at += chunk.length
  }
  return out
}

const names = process.argv.slice(2)
if (!names.length || names.some((name) => !(name in tutors))) {
  console.error(`bun pack.ts <name>…\nNames: ${Object.keys(tutors).join(", ")}`)
  process.exit(1)
}
await Promise.all([MeshoptEncoder.ready, init()])
const stage = await openStage()
for (const name of names) {
  const { file } = tutors[name as keyof typeof tutors]
  const target = `${import.meta.dir}/../public/avatar/${file}`
  mkdirSync(dirname(target), { recursive: true })
  const model = pack(await Bun.file(`${import.meta.dir}/work/${name}/raw.glb`).bytes())
  // The app needs the same bones and shapes in every model.
  const { bones, shapes } = await stage.load(model)
  if (bones !== 67 || shapes.length !== 24) throw new Error(`${name}: ${bones} bones, ${shapes.length} shapes`)
  const portrait = await sharp(await stage.draw({})).resize({ width: 1334 }).webp({ quality: 90, alphaQuality: 95 }).toBuffer()
  const packed = [compress(model), compress(portrait)]
  await Bun.write(`${target}.glb.br`, packed[0])
  await Bun.write(`${target}.webp.br`, packed[1])
  console.log(`${name}: ${file}.glb ${kb(model)} KB, with Brotli ${kb(packed[0])} KB, portrait ${kb(packed[1])} KB`)
}
await stage.close()

function kb(bytes: Uint8Array) {
  return Math.round(bytes.length / 1024)
}
