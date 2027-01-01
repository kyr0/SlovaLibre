// Unpacks the two base heads into work/base-<name>/: one JSON file with every mesh in metres, and the textures.
// Positions are in the space of the scene. `posed` has the arms lowered, as the app does it.
import { mkdirSync } from "node:fs"
import { Matrix3, Matrix4, Quaternion, Vector3 } from "three"
import { MeshoptDecoder } from "meshoptimizer"

const here = import.meta.dir
const kinds = { 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array } as const
const widths: Record<string, number> = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 }
const full: Record<number, number> = { 5120: 127, 5121: 255, 5122: 32767, 5123: 65535 }
const round = (list: number[]) => list.map((x) => Math.round(x * 1e6) / 1e6)

await MeshoptDecoder.ready
for (const name of ["female", "male"]) {
  const file = Buffer.from(await Bun.file(`${here}/base/${name}.glb`).arrayBuffer())
  const length = file.readUInt32LE(12)
  const gltf = JSON.parse(file.toString("utf8", 20, 20 + length))
  const bin = file.subarray(28 + length)
  const views: Uint8Array[] = gltf.bufferViews.map((view: any) => {
    const packed = view.extensions?.EXT_meshopt_compression
    if (!packed) return bin.subarray(view.byteOffset ?? 0, (view.byteOffset ?? 0) + view.byteLength)
    const out = new Uint8Array(packed.count * packed.byteStride)
    MeshoptDecoder.decodeGltfBuffer(out, packed.count, packed.byteStride, bin.subarray(packed.byteOffset ?? 0, (packed.byteOffset ?? 0) + packed.byteLength), packed.mode, packed.filter)
    return out
  })
  const read = (index: number) => {
    const a = gltf.accessors[index]
    const width = widths[a.type]
    const Kind = kinds[a.componentType as keyof typeof kinds]
    const bytes = Uint8Array.from(views[a.bufferView]).buffer
    const step = (gltf.bufferViews[a.bufferView].byteStride ?? width * Kind.BYTES_PER_ELEMENT) / Kind.BYTES_PER_ELEMENT
    const from = new Kind(bytes, a.byteOffset ?? 0, (a.count - 1) * step + width)
    const scale = a.normalized ? full[a.componentType] : 1
    return Array.from({ length: a.count * width }, (_, i) => from[Math.floor(i / width) * step + (i % width)] / scale)
  }
  const worlds: Matrix4[] = []
  const lowered: Matrix4[] = []
  const walk = (id: number, parent: Matrix4, posed: Matrix4) => {
    const node = gltf.nodes[id]
    const turn = new Quaternion(...(node.rotation ?? [0, 0, 0, 1]))
    const at = new Vector3(...(node.translation ?? [0, 0, 0]))
    const size = new Vector3(...(node.scale ?? [1, 1, 1]))
    worlds[id] = parent.clone().multiply(new Matrix4().compose(at, turn, size))
    const arm = /^(Left|Right)Arm$/.test(node.name) ? turn.clone().multiply(new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), 0.48)) : turn
    lowered[id] = posed.clone().multiply(new Matrix4().compose(at, arm, size))
    for (const child of node.children ?? []) walk(child, worlds[id], lowered[id])
  }
  for (const root of gltf.scenes[0].nodes) walk(root, new Matrix4(), new Matrix4())

  const meshes = gltf.nodes.flatMap((node: any, id: number) => {
    if (node.mesh === undefined) return []
    const mesh = gltf.meshes[node.mesh]
    const part = mesh.primitives[0]
    const skin = node.skin === undefined ? undefined : gltf.skins[node.skin]
    const inverse = skin && read(skin.inverseBindMatrices)
    const bind = skin ? skin.joints.map((j: number, i: number) => worlds[j].clone().multiply(new Matrix4().fromArray(inverse!, i * 16))) : [worlds[id]]
    const bent = skin ? skin.joints.map((j: number, i: number) => lowered[j].clone().multiply(new Matrix4().fromArray(inverse!, i * 16))) : [lowered[id]]
    const local = read(part.attributes.POSITION)
    const joints = skin ? read(part.attributes.JOINTS_0) : []
    const weights = skin ? read(part.attributes.WEIGHTS_0) : []
    const position: number[] = []
    const posed: number[] = []
    for (let v = 0; v < local.length / 3; v++) {
      const from = new Vector3().fromArray(local, v * 3)
      position.push(...from.clone().applyMatrix4(bind[0]).toArray())
      const sum = new Vector3()
      let total = 0
      for (let k = 0; k < (skin ? 4 : 1); k++) {
        const weight = skin ? weights[v * 4 + k] : 1
        total += weight
        sum.addScaledVector(from.clone().applyMatrix4(bent[skin ? joints[v * 4 + k] : 0]), weight)
      }
      posed.push(...sum.divideScalar(total || 1).toArray())
    }
    const turn = new Matrix3().setFromMatrix4(bind[0])
    const morphs = Object.fromEntries(
      (part.targets ?? []).map((target: any, i: number) => {
        const moves = read(target.POSITION)
        for (let v = 0; v < moves.length; v += 3) new Vector3().fromArray(moves, v).applyMatrix3(turn).toArray(moves, v)
        return [mesh.extras.targetNames[i], round(moves)]
      }),
    )
    return [{
      name: node.name, position: round(position), posed: round(posed), uv: part.attributes.TEXCOORD_0 === undefined ? [] : round(read(part.attributes.TEXCOORD_0)),
      joints, weights: round(weights), indices: read(part.indices), morphs,
    }]
  })
  const out = `${here}/work/base-${name}`
  mkdirSync(out, { recursive: true })
  const joints = gltf.skins[0].joints as number[]
  await Bun.write(`${out}/base.json`, JSON.stringify({
    nodes: gltf.nodes.map((node: any) => ({ ...node, mesh: undefined, skin: undefined })), roots: gltf.scenes[0].nodes, joints,
    worlds: worlds.map((m) => m.elements), meshes,
  }))
  for (const image of gltf.images) await Bun.write(`${out}/${image.name}.${image.mimeType.split("/")[1]}`, views[image.bufferView] as Uint8Array<ArrayBuffer>)
  console.log(name, meshes.map((m: any) => `${m.name} ${m.position.length / 3}/${Object.keys(m.morphs).length}`).join(", "), "joints", joints.length)
}
