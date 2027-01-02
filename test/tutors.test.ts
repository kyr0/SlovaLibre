import { beforeAll, expect, test } from "bun:test"
import { decompress, init } from "defuss-brotli/decompressor"
import { models } from "../src/avatar/files"

type Model = {
  nodes: { name: string }[]
  skins: { joints: number[] }[]
  materials: { name: string }[]
  meshes: { primitives: { material: number }[]; extras?: { targetNames?: string[] } }[]
}
const unpack = async (file: string) => decompress(new Uint8Array(await Bun.file(`public/avatar/${file}.br`).arrayBuffer()))
async function model(file: string) {
  const bytes = await unpack(file + ".glb")
  const length = new DataView(bytes.buffer, bytes.byteOffset).getUint32(12, true)
  const gltf: Model = JSON.parse(new TextDecoder().decode(bytes.subarray(20, 20 + length)))
  return {
    gltf,
    bones: gltf.skins[0].joints.map((joint) => gltf.nodes[joint].name).sort(),
    shapes: [...new Set(gltf.meshes.flatMap((mesh) => mesh.extras?.targetNames ?? []))].sort(),
  }
}
let masha: Awaited<ReturnType<typeof model>>
beforeAll(async () => {
  await init()
  masha = await model("ru/female")
})

// The app moves every tutor with the same code, see src/avatar/index.ts.
for (const file of ["ru/male", "de/female", "de/male", "en/female", "en/male"]) {
  test(`${file} has the bones, face shapes and teeth that the app moves`, async () => {
    const { gltf, bones, shapes } = await model(file)
    expect(bones).toEqual(masha.bones)
    expect(shapes).toEqual(masha.shapes)
    const teeth = gltf.meshes.find((mesh) => gltf.materials[mesh.primitives[0].material].name === "Human.teeth_base")
    expect(teeth?.extras?.targetNames).toContain("jawOpen")
  })
  test(`${file} has a still portrait in the frame of the app`, async () => {
    const picture = await unpack(file + ".webp")
    const view = new DataView(picture.buffer, picture.byteOffset)
    // An extended WebP file holds width and height minus one in 24 bits each.
    expect(new TextDecoder().decode(picture.subarray(12, 16))).toBe("VP8X")
    expect([(view.getUint32(24, true) & 0xffffff) + 1, (view.getUint32(26, true) >>> 8) + 1]).toEqual([1334, 1179])
  })
}

test("the app knows size and checksum of every 3D model that it downloads", async () => {
  const files = [...new Bun.Glob("*/*.glb.br").scanSync("public/avatar")].sort()
  const known = await Promise.all(
    files.map(async (file) => {
      const data = await Bun.file("public/avatar/" + file).bytes()
      return [file.replace(".glb.br", ""), { bytes: data.length, sha256: new Bun.CryptoHasher("sha256").update(data).digest("hex") }]
    }),
  )
  expect(models).toEqual(Object.fromEntries(known))
})
