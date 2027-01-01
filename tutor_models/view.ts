// Draws models as the app does, in several poses side by side: bun view.ts <out.png|out.webp> <pose,pose…> <file.glb>…
import sharp from "sharp"
import { openStage, type Pose } from "./stage"

const both = (name: string, value: number) => ({ [name + "Left"]: value, [name + "Right"]: value })
/** `crop` is left, top, width and height in pixels of the portrait. */
const poses: Record<string, Pose & { crop?: [number, number, number, number] }> = {
  rest: {},
  smile: { roll: 0.05, face: { ...both("mouthSmile", 0.65), ...both("cheekSquint", 0.35) } },
  talk: { yaw: 0.05, face: { viseme_aa: 0.56, jawOpen: 0.1 } },
  o: { face: { viseme_O: 0.6 } },
  blink: { face: both("eyeBlink", 1) },
  half: { face: both("eyeBlink", 0.5) },
  surprised: {
    pitch: -0.05,
    face: { browInnerUp: 0.7, ...both("browOuterUp", 0.7), ...both("eyeWide", 0.51), jawOpen: 0.17 },
  },
  halfLids: { crop: [330, 330, 680, 260], face: both("eyeBlink", 0.5) },
  wide: { crop: [330, 330, 680, 260], face: { ...both("eyeWide", 0.51), browInnerUp: 0.7 } },
  tilt: { roll: -0.12, pitch: 0.03, yaw: -0.05 },
  tiltBack: { roll: 0.12, pitch: -0.04, yaw: 0.05 },
  eyes: { crop: [330, 330, 680, 260] },
  lids: { crop: [330, 330, 680, 260], face: both("eyeBlink", 1) },
  mouth: { crop: [420, 560, 500, 260], face: { viseme_aa: 0.56 } },
  say: { crop: [420, 560, 500, 260], face: { viseme_aa: 0.4, ...both("mouthSmile", 0.4) } },
  sayE: { crop: [420, 560, 500, 260], face: { viseme_E: 0.5, ...both("mouthSmile", 0.3) } },
  saySS: { crop: [420, 560, 500, 260], face: { viseme_SS: 0.5, ...both("mouthSmile", 0.3) } },
  sayO: { crop: [420, 560, 500, 260], face: { viseme_O: 0.5, ...both("mouthSmile", 0.2) } },
  hairline: { crop: [430, 130, 500, 260], yaw: 0.05, roll: 0.05 },
  ears: { crop: [380, 400, 580, 260] },
  chin: { crop: [420, 680, 500, 260] },
  collar: { crop: [300, 660, 740, 330], roll: -0.12, pitch: 0.03, yaw: -0.05 },
  collarBack: { crop: [300, 660, 740, 330], roll: 0.12, pitch: -0.04, yaw: 0.05 },
  side: { orbit: 0.3 },
}
const [out, wanted, ...files] = process.argv.slice(2)
const names = wanted?.split(",") ?? []
if (!out || !files.length || names.some((name) => !poses[name])) {
  console.error(`bun view.ts <out.png|out.webp> <pose,pose…> <file.glb>…\nPoses: ${Object.keys(poses).join(", ")}`)
  process.exit(1)
}
const width = names.length > 3 ? 560 : 800
const background = "#9fb0bd"
const stage = await openStage()
const cells: { input: Buffer; left: number; top: number }[] = []
let top = 0
for (const file of files) {
  await stage.load(await Bun.file(file).bytes())
  let tall = 0
  for (const [i, name] of names.entries()) {
    const { crop, ...pose } = poses[name]
    const full = await sharp(await stage.draw(pose)).flatten({ background }).png().toBuffer()
    const [left, y, w, h] = (crop ?? [0, 0, 1334, 1179]).map((n) => n * 2)
    const cell = await sharp(full).extract({ left, top: y, width: w, height: h }).resize({ width }).png().toBuffer({ resolveWithObject: true })
    cells.push({ input: cell.data, left: i * width, top })
    tall = Math.max(tall, cell.info.height)
  }
  top += tall
}
await stage.close()
await sharp({ create: { width: width * names.length, height: top, channels: 3, background } }).composite(cells).toFile(out)
