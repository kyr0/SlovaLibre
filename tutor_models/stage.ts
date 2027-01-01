// The camera and the lamps of src/avatar/index.ts in a browser without a window, for pictures of the models.
import { chromium } from "playwright-core"

export type Pose = {
  yaw?: number
  pitch?: number
  roll?: number
  /** Walks around the model, in radians. The models are painted for the view from the front. */
  orbit?: number
  face?: Record<string, number>
  /** Names of parts that stay away. */
  hide?: string[]
}

const page = `
import * as T from "three"
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js"
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js"
import { whiten } from "../../src/avatar/teeth"
const scene = new T.Scene()
const camera = new T.OrthographicCamera(-667 / 3000, 667 / 3000, 589.5 / 3000, -589.5 / 3000, 0.1, 5)
const renderer = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true })
renderer.setPixelRatio(2)
renderer.setSize(1334, 1179)
scene.add(new T.HemisphereLight(0xfff0f3, 0xffeee7, 1.25))
for (const [color, power, x, y, z] of [[0xfff4e8, 2, -1.8, 1.6, 1.9], [0xffdaae, 3.8, 1, 1, -1.2], [0xd3e0ff, 0.78, 1, 0.2, 1.2]]) {
  const lamp = new T.DirectionalLight(color, power)
  lamp.position.set(x, y, z)
  scene.add(lamp)
}
let model, head, rest
window.load = async (data) => {
  if (model) scene.remove(model)
  const bytes = Uint8Array.from(atob(data), (c) => c.charCodeAt(0))
  model = (await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(bytes.buffer, "")).scene
  whiten(model, 0)
  scene.add(model)
  head = model.getObjectByName("Head")
  rest = head.quaternion.clone()
  for (const side of ["Left", "Right"]) model.getObjectByName(side + "Arm").rotateX(0.48)
  let bones = 0
  const shapes = new Set()
  model.traverse((o) => {
    bones += o.isBone ? 1 : 0
    if (o.isMesh && o.material.map) o.material.map.anisotropy = 8
    for (const name of Object.keys(o.morphTargetDictionary ?? {})) shapes.add(name)
  })
  return { bones, shapes: [...shapes].sort() }
}
window.draw = ({ yaw = 0, pitch = 0, roll = 0, orbit = 0, face = {}, hide = [] }) => {
  head.quaternion.copy(rest)
  head.rotateY(yaw).rotateX(pitch).rotateZ(roll)
  model.traverse((o) => {
    if (!o.isMesh) return
    o.visible = !hide.includes(o.name)
    for (const [k, i] of Object.entries(o.morphTargetDictionary ?? {})) o.morphTargetInfluences[i] = face[k] ?? 0
  })
  camera.position.set(-0.006 + 1.2 * Math.sin(orbit), 1.6515 - (1179 / 2 - 453) / 3000, 1.2 * Math.cos(orbit))
  camera.rotation.set(0, orbit, 0)
  renderer.render(scene, camera)
  return renderer.domElement.toDataURL("image/png")
}
window.ready = true`

export async function openStage() {
  const entry = `${import.meta.dir}/work/stage-${process.pid}.js`
  await Bun.write(entry, page)
  const built = await Bun.build({ entrypoints: [entry], target: "browser" })
  await Bun.file(entry).delete()
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
    args: ["--use-angle=metal", "--enable-gpu"],
  })
  const tab = await browser.newPage()
  tab.on("console", (message) => message.type() === "error" && console.error("stage:", message.text()))
  await tab.setContent("<body></body>")
  await tab.addScriptTag({ content: await built.outputs[0].text(), type: "module" })
  await tab.waitForFunction("window.ready")
  return {
    /** Shows a model and tells how many bones and which shapes it has. */
    load: (glb: Uint8Array) =>
      tab.evaluate(
        (data) => (window as unknown as { load(data: string): Promise<{ bones: number; shapes: string[] }> }).load(data),
        Buffer.from(glb).toString("base64"),
      ),
    /** A picture of 2668 × 2358 pixels with a clear background. */
    async draw(pose: Pose) {
      const url = await tab.evaluate((p) => (window as unknown as { draw(p: Pose): string }).draw(p), pose)
      return Buffer.from(url.slice(url.indexOf(",") + 1), "base64")
    },
    close: () => browser.close(),
  }
}
