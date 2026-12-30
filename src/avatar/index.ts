import type { Teacher } from "../learning/dialogue"
import {
  DirectionalLight,
  HemisphereLight,
  Mesh,
  OrthographicCamera,
  Scene,
  SkinnedMesh,
  Texture,
  WebGLRenderer,
} from "three"
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js"
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js"
import type { Mood } from "../learning/content"
import { around } from "../vary"
import { blinking, sway } from "./motion"
import { LipSync } from "./speech"
import { model as loadModel, portrait } from "./files"
import { whiten } from "./teeth"

// Expressions relative to the faces in the models. Those already rest with set brows, eyes and head.
const poses = {
  neutral: { smile: 0, frown: 0, cheeks: 0, brows: 0, inner: 0, wide: 0, tilt: 0, pitch: 0 },
  happy: { smile: 0.5, frown: 0, cheeks: 0.35, brows: 0.1, inner: 0.07, wide: 0, tilt: 0.046, pitch: -0.016 },
  curious: { smile: 0.12, frown: 0, cheeks: 0, brows: 0.3, inner: 0.23, wide: 0.13, tilt: -0.119, pitch: 0.028 },
  surprised: { smile: 0, frown: 0, cheeks: 0, brows: 0.7, inner: 0.7, wide: 0.51, tilt: -0.007, pitch: -0.052 },
  encouraging: { smile: 0.3, frown: 0, cheeks: 0.14, brows: 0.14, inner: 0.27, wide: 0.06, tilt: -0.074, pitch: 0.034 },
  thoughtful: { smile: 0, frown: 0, cheeks: 0, brows: 0, inner: 0.19, wide: 0, tilt: 0.073, pitch: 0.037 },
  sad: { smile: 0, frown: 0.2, cheeks: 0, brows: 0, inner: 0.59, wide: 0, tilt: -0.069, pitch: 0.061 },
} satisfies Record<Mood, Record<string, number>>

export type TutorAvatar = {
  setEmotion(mood: string): void
  setAnalyser(source: AnalyserNode | null): void
  dispose(): void
}

/** The model and decoder ship locally. Animation follows the Web Audio output
 * analyser; a streaming provider never needs to predict clip durations. */
export async function createAvatar(host: HTMLElement, teacher: Teacher = "anya"): Promise<TutorAvatar> {
  // An offline render of this exact model remains visible during decoding,
  // or if this browser cannot create a WebGL2 context.
  const poster = new Image()
  poster.alt = ""
  host.append(poster)
  void portrait(teacher).then(
    (url) => (poster.src = url),
    () => {},
  )
  const surface = document.createElement("canvas")
  const context = surface.getContext("webgl2", { alpha: true, antialias: true })
  if (!context) throw new Error("WebGL2 unavailable")
  const { scene: model } = await new GLTFLoader()
    .setMeshoptDecoder(MeshoptDecoder)
    .parseAsync((await loadModel(teacher)).buffer as ArrayBuffer, "")
  // Masha's upper lip rises further. Higher teeth fill the gap instead of gums.
  whiten(model, teacher === "anya" ? 0.0035 : 0)
  const scene = new Scene()
  // The portraits show 3000 pixels per metre in a frame 1179 pixels tall, with the eyes at row 453.
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 5)
  // Maxim lowers his head a little. Moving the camera down by 60 pixels brings his eyes to the same row.
  const lower = teacher === "maxim" ? 60 : 0
  camera.position.set(-0.006, 1.6515 - (1179 / 2 - 453 + lower) / 3000, 1.2)
  scene.add(model, new HemisphereLight(0xfff0f3, 0xffeee7, 1.25))
  function light(color: number, strength: number, x: number, y: number, z: number) {
    const lamp = new DirectionalLight(color, strength)
    lamp.position.set(x, y, z)
    scene.add(lamp)
  }
  light(0xfff4e8, 2, -1.8, 1.6, 1.9)
  light(0xffdaae, 3.8, 1, 1, -1.2)
  light(0xd3e0ff, 0.78, 1, 0.2, 1.2)

  const meshes: Mesh[] = []
  model.traverse((object) => {
    if (!(object instanceof Mesh)) return
    meshes.push(object)
    const mat = object.material
    if (!Array.isArray(mat) && mat.map) mat.map.anisotropy = 8
  })
  const targets = meshes.flatMap((mesh) =>
    Object.entries(mesh.morphTargetDictionary ?? {}).map(([name, index]) => ({
      name,
      index,
      weights: mesh.morphTargetInfluences!,
    })),
  )

  const head = model.getObjectByName("Head")!
  const rest = head.quaternion.clone()
  for (const side of ["Left", "Right"]) model.getObjectByName(side + "Arm")!.rotateX(0.48)

  const renderer = new WebGLRenderer({ canvas: surface, context, alpha: true, antialias: true })
  const gl = renderer.getContext() as WebGL2RenderingContext
  const info = gl.getExtension("WEBGL_debug_renderer_info")
  const software =
    !!info && /SwiftShader|llvmpipe|Software Rasterizer/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL))
  const canvas = renderer.domElement
  canvas.style.cssText = "width:100%;height:100%;display:block;pointer-events:none"
  canvas.setAttribute("aria-hidden", "true")
  let pending: WebGLSync | null = null
  let dirty = true
  let visible = false
  let late = 0
  /** When the live model first appeared, in seconds. */
  let arrived = 0
  let fade: Animation | undefined
  /** Put the drawn canvas below the still image. The first time the image fades out, after a resize it leaves at once. */
  function reveal() {
    if (fade?.playState === "running") return
    if (fade) return poster.remove()
    host.prepend(canvas)
    arrived = performance.now() / 1000
    fade = poster.animate({ opacity: [1, 0] }, { duration: 1000, easing: "ease-in-out", fill: "forwards" })
    fade.onfinish = () => {
      poster.remove()
      fade!.cancel()
    }
  }
  function fit() {
    const width = host.clientWidth
    const height = host.clientHeight
    visible = width > 0 && height > 0
    if (!visible) return
    // A new size clears the canvas, so the still image covers it until the next frame.
    if (fade && fade.playState !== "running") host.append(poster)
    // On narrow stages keep the shoulders in view and add space below them. The CSS of the still image does the same.
    const aspect = width / height
    const tall = Math.max(1179, 960 / aspect) / 3000
    camera.top = 1179 / 6000
    camera.bottom = camera.top - tall
    camera.right = (aspect * tall) / 2
    camera.left = -camera.right
    camera.updateProjectionMatrix()
    // On a GPU draw up to twice as many pixels as shown. Scaling down smooths hair, lashes and texture
    // edges that multisampling alone misses. FXAA would blur exactly those fine details.
    const size = Math.max(width, height)
    renderer.setPixelRatio(
      software
        ? Math.min(0.8, 1080 / size)
        : Math.max(1, Math.min(2 * devicePixelRatio, (late > 20 ? 1080 : 2160) / size)),
    )
    renderer.setSize(width, height, false)
    dirty = true
  }
  const resize = new ResizeObserver(fit)
  resize.observe(host)
  function restore() {
    pending = null
    fit()
  }
  canvas.addEventListener("webglcontextrestored", restore)
  fit()
  const lips = new LipSync()
  const reduced = matchMedia("(prefers-reduced-motion: reduce)")
  const face: Record<string, number> = {}
  // Maxim smiles in the model. Masha would look stern without this. She starts like the still image and smiles then.
  const warmth = teacher === "anya" ? 0.2 : 0
  const expression = (name: Mood) => ({
    ...poses[name],
    smile: poses[name].smile + (name === "sad" ? 0 : warmth),
  })
  /** The same expression, a little different each time. */
  const varied = ({ tilt, pitch, ...face }: ReturnType<typeof expression>) => ({
    ...(Object.fromEntries(Object.entries(face).map(([key, value]) => [key, value * around(1, 0.15)])) as typeof face),
    tilt: tilt * around(1, 0.3) + around(0, 0.015),
    pitch: pitch * around(1, 0.3) + around(0, 0.008),
  })
  const pose: Record<keyof typeof poses.neutral, number> = { ...poses.neutral }
  let goal = expression("neutral")
  const features = Object.keys(pose) as (keyof typeof pose)[]
  let mood: keyof typeof poses = "neutral"
  let since = 0
  let previous = 0
  let speaking = false
  /** How fast the face changes, and the nod of an encouraging line. Each line sets them anew. */
  let haste = 9
  let nodding = { depth: 0.105, speed: 11 }
  const lids = blinking(performance.now() / 1000 + 2.8)
  const turn = [sway(3.5), sway(7.8)]
  const [nodSlowly, lean, breathe] = [sway(2.6), sway(3.7), sway(3)]
  let raf = 0
  function tick(ms: number) {
    raf = requestAnimationFrame(tick)
    if (!visible || document.hidden || ms - previous < 1000 / (software ? 12 : 48)) return
    const still = software || reduced.matches
    if (software && pending) gl.flush()
    if (dirty && pending) {
      gl.deleteSync(pending)
      pending = null
    }
    if (still && !speaking && !dirty) return
    // Drop stale frames on slower GPUs instead of queueing obsolete mouth poses.
    if (pending) {
      if (gl.clientWaitSync(pending, 0, 0) === gl.TIMEOUT_EXPIRED) {
        // A GPU that keeps missing frames gets the smaller image for the rest of the session.
        if (!software && ++late === 21) fit()
        return
      }
      late = late > 20 ? late : Math.max(0, late - 0.5)
      gl.deleteSync(pending)
      pending = null
    }
    const dt = Math.min(0.1, (ms - previous) / 1000)
    previous = ms
    const t = ms / 1000
    const level = lips.update(dt)
    // The model holds the pose of the still image during the fade, or both would show side by side.
    const settled = arrived ? Math.min(1, Math.max(0, t - arrived - 0.6)) : 0
    const motion = still ? 0 : settled
    const relax = still ? 1 : 1 - Math.exp(-dt * haste)
    for (const key of features) pose[key] += (goal[key] - pose[key]) * relax
    const age = Math.max(0, t - since)
    const nod = mood === "encouraging" ? nodding.depth * Math.sin(age * nodding.speed) * Math.exp(-age * 2.4) : 0
    const yaw = motion * (0.018 * turn[0](t) + 0.022 * turn[1](t))
    const pitch = pose.pitch + motion * (nod + 0.016 * nodSlowly(t) + level * 0.017)
    model.position.y = motion * 0.002 * breathe(t)
    head.quaternion.copy(rest)
    head
      .rotateY(yaw)
      .rotateX(pitch)
      .rotateZ(pose.tilt + motion * 0.013 * lean(t))

    const blink = motion * lids(t)
    face.browInnerUp = pose.inner
    face.jawOpen = mood === "surprised" ? 0.17 * (still ? 0.55 : Math.exp(-age * 2.5)) * (1 - level) : 0
    const smile = lips.corners(pose.smile, mood === "sad" ? 0.1 : 0.2 + warmth / 2)
    for (const side of ["Left", "Right"]) {
      const dir = side === "Left" ? 1 : -1
      face["eyeBlink" + side] = blink
      face["eyeWide" + side] = pose.wide * (1 - blink)
      face["eyeLookOut" + side] = Math.max(0, -yaw * dir)
      face["eyeLookUp" + side] = Math.max(0, pitch)
      face["mouthSmile" + side] = smile
      face["mouthFrown" + side] = pose.frown * (1 - level)
      face["cheekSquint" + side] = pose.cheeks
      face["browOuterUp" + side] = pose.brows * (mood === "curious" ? 1 + dir * 0.51 : 1)
      face["browDown" + side] = mood === "thoughtful" ? 0.3 : 0
    }
    Object.assign(face, lips.weights)
    for (const { name, index, weights } of targets) weights[index] = face[name] ?? 0
    renderer.render(scene, camera)
    pending = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
    if (poster.parentNode === host) reveal()
    dirty = false
  }
  tick(performance.now())
  return {
    setEmotion(name) {
      mood = Object.hasOwn(poses, name) ? (name as keyof typeof poses) : "neutral"
      goal = varied(expression(mood))
      haste = around(9, 3)
      nodding = { depth: around(0.105, 0.025), speed: around(11, 2) }
      dirty = true
      since = performance.now() / 1000
    },
    setAnalyser(source) {
      lips.setSource(source)
      speaking = source !== null
      dirty = true
    },
    dispose() {
      cancelAnimationFrame(raf)
      if (pending) gl.deleteSync(pending)
      resize.disconnect()
      canvas.removeEventListener("webglcontextrestored", restore)
      lips.setSource(null)
      for (const mesh of meshes) {
        mesh.geometry.dispose()
        if (mesh instanceof SkinnedMesh) mesh.skeleton.dispose()
        for (const material of [mesh.material].flat()) {
          for (const value of Object.values(material)) {
            if (value instanceof Texture) value.dispose()
          }
          material.dispose()
        }
      }
      renderer.dispose()
      renderer.forceContextLoss()
      poster.remove()
      canvas.remove()
    },
  }
}
