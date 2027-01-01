// Header pictures of the views without a lesson scene. They share the picture-book style of scene-art.ts.
import {
  at,
  cloud,
  glow,
  gradient,
  group,
  oval,
  path,
  pendant,
  plant,
  rect,
  repeat,
  skyline,
  spark,
  windowArt,
} from "./scene-art"

const picture = (gradients: string, art: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 200"><defs>${gradients}${glow}</defs>${art}</svg>`
const shadow = (x: number, y: number, width: number) => oval(x, y, width, width * 0.13, "url(#shadow)")
const stroke = (d: string, color: string, width: number) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`

/** Letters are paths, because a picture cannot use the fonts of the page. Each fills 30 × 38. */
const letters = {
  А: "M0 38 15 0 30 38M6 26H24",
  Б: "M26 0H3V38H16a11.500 11.500 0 0 0 0-23H3",
  В: "M3 0V38H17a10.500 10.500 0 0 0 0-21H3M3 0H15a8.500 8.500 0 0 1 0 17",
  C: "M27 8A15 19 0 1 0 27 30",
}
function block(letter: keyof typeof letters, x: number, y: number, tilt: number, side: string, face: string) {
  return group(
    `translate(${x} ${y}) rotate(${tilt})`,
    rect(-36, -68, 72, 72, side, 12) +
      rect(-36, -72, 72, 72, face, 12) +
      rect(-28, -64, 56, 56, "#fffaf0", 8) +
      group("translate(-15 -55)", stroke(letters[letter], side, 9)),
  )
}
const pencil = (x: number, y: number, tilt: number) =>
  group(
    `translate(${x} ${y}) rotate(${tilt})`,
    path("M-9-22 0 0 9-22Z", "#ffe0b4") +
      path("M-3.400-8 0 0 3.400-8Z", "#5b4a86") +
      rect(-9, -92, 6, 70, "#ffb84f") +
      rect(-3, -92, 6, 70, "#ffd05f") +
      rect(3, -92, 6, 70, "#f0993f") +
      rect(-9, -98, 18, 8, "#c9cbe0") +
      rect(-9, -110, 18, 14, "#f38a95", 5),
  )

const alphabet = (left: keyof typeof letters, right: keyof typeof letters) => picture(
  gradient("sky", "#8fd3f0", "#fff1d2") + gradient("ground", "#b9e39a", "#74c090"),
  rect(0, 0, 360, 200, "url(#sky)") +
    oval(284, 40, 62, 62, "url(#glow)") +
    oval(284, 40, 18, 18, "#ffe69c") +
    at(66, 42, cloud(0, 0, 0.95)) +
    at(226, 34, cloud(0, 0, 0.5)) +
    `<g opacity=".7">${skyline}</g>` +
    path("M0 146Q90 122 180 142T360 136V200H0Z", "url(#ground)") +
    path("M0 172Q110 156 220 172T360 166V200H0Z", "#63b487") +
    shadow(180, 181, 104) +
    block(left, 142, 178, 0, "#5a3fd0", "#8b72f2") +
    block(right, 218, 178, 0, "#128a86", "#45bfae") +
    block("А", 181, 105, -5, "#d94f5c", "#ff8a7c") +
    shadow(74, 184, 26) +
    pencil(70, 184, 14) +
    shadow(292, 184, 25) +
    at(292, 184, group("scale(1.25)", at(0, -19, plant))) +
    spark(116, 66, 1.1) +
    spark(247, 82, 1.2) +
    spark(104, 104, 0.6),
)

const glass = (x: number, y: number) =>
  at(
    x,
    y,
    shadow(0, 0, 27) +
      stroke("M-5-50Q-11-58-5-66M6-50Q0-58 6-66", "#ffffffb0", 3) +
      path("M-15-44H15L12-3Q0 2-12-3Z", "#ffffff90") +
      path("M-13.500-35H13.500L11.500-4Q0 0-11.500-4Z", "#d9762f") +
      path("M-13.500-35H13.500L13-29H-13Z", "#f2a04f") +
      path("M-15-22H15L13-1Q0 4-13-1Z", "#cfd3e6") +
      repeat(4, (i) => oval(-9 + i * 6, -11, 2.2, 5, "#9aa0c4")) +
      stroke("M15-20H20a5 5 0 0 1 0 12H14", "#b4b9d6", 4),
  )
const chat = picture(
  gradient("wall", "#ffd2b8", "#fff0da") + gradient("sky", "#8ed0ef", "#fff0cf") + gradient("ground", "#c77f5e", "#a65f4b"),
  rect(0, 0, 360, 200, "url(#wall)") +
    at(12, 14, windowArt(false)) +
    pendant(312, 62) +
    rect(0, 160, 360, 40, "url(#ground)") +
    rect(0, 157, 360, 7, "#e6a37c") +
    shadow(180, 172, 128) +
    // The teacher speaks, so this bubble holds a voice message.
    path("M84 26H212a20 20 0 0 1 20 20V76a20 20 0 0 1-20 20H118L94 116 97 96H84a20 20 0 0 1-20-20V46a20 20 0 0 1 20-20Z", "#4b31c4") +
    path("M84 22H212a20 20 0 0 1 20 20V72a20 20 0 0 1-20 20H118L94 112 97 92H84a20 20 0 0 1-20-20V42a20 20 0 0 1 20-20Z", "#7357ee") +
    [10, 22, 36, 26, 46, 30, 18, 34, 22, 12]
      .map((h, i) => stroke(`M${89 + i * 13} ${57 - h / 2}V${57 + h / 2}`, "#fff", 6))
      .join("") +
    // The learner writes back.
    path("M166 86H280a18 18 0 0 1 18 18V132a18 18 0 0 1-18 18H274L278 168 252 150H166a18 18 0 0 1-18-18V104a18 18 0 0 1 18-18Z", "#e0b79c") +
    path("M166 82H280a18 18 0 0 1 18 18V128a18 18 0 0 1-18 18H274L278 164 252 146H166a18 18 0 0 1-18-18V100a18 18 0 0 1 18-18Z", "#fffdf8") +
    stroke("M170 104H262M170 123H226", "#b9a8f5", 7) +
    group("translate(238 132) rotate(48) scale(.5)", pencil(0, 0, 0)) +
    glass(108, 184) +
    glass(312, 188) +
    spark(252, 38, 1.1) +
    spark(46, 128, 0.7),
)

const card = (x: number, y: number, tilt: number, color: string, art: string) =>
  group(
    `translate(${x} ${y}) rotate(${tilt})`,
    rect(-45, -61, 90, 126, "#3d2a7033", 13) +
      rect(-45, -65, 90, 126, "#fffdf8", 13) +
      rect(-37, -57, 74, 74, color, 9) +
      art +
      stroke("M-26 31H26", "#6a4fe0", 7) +
      stroke("M-17 46H17", "#d3cbea", 5),
  )
const apple =
  path("M0-32C-8-40-27-37-27-17-27 0-15 10-8 9-4 8 4 8 8 9 15 10 27 0 27-17 27-37 8-40 0-32Z", "#ee5a5f") +
  path("M-17-27Q-23-20-20-9-13-15-10-29-14-30-17-27Z", "#ff9d94") +
  stroke("M0-31Q0-41 5-46", "#7a4b35", 4) +
  path("M4-39Q12-52 26-46 20-34 4-39Z", "#58b36b")
const house =
  path("M-24-16H24V9H-24Z", "#fff1cf") +
  path("M-31-14 0-42 31-14Z", "#e8685c") +
  rect(-7, -9, 14, 18, "#8f5f43", 2) +
  rect(11, -9, 9, 9, "#7cc6e6", 2) +
  rect(-20, -9, 9, 9, "#7cc6e6", 2)
const moon = path("M9-45A25 25 0 1 0 24-6 21 21 0 0 1 9-45Z", "#ffe08a") + spark(21, -31, 0.75) + spark(-23, -42, 0.45)
const vocab = picture(
  gradient("wall", "#a9e0dc", "#f1fbe9") + gradient("ground", "#f0b987", "#d98f62"),
  rect(0, 0, 360, 200, "url(#wall)") +
    repeat(9, (i) => rect(i * 42 - 6, 0, 18, 160, "#ffffff2e")) +
    // Learned cards wait on the shelf.
    rect(0, 58, 74, 7, "#b97a55", 3) +
    repeat(5, (i) =>
      rect(6 + i * 12, [22, 14, 26, 18, 24][i], 10, [36, 44, 32, 40, 34][i], ["#ef7a6d", "#7357ee", "#ffc65c", "#37a79b", "#f29bb4"][i], 2),
    ) +
    rect(290, 58, 74, 7, "#b97a55", 3) +
    at(326, 58, group("scale(1.05)", at(0, -19, plant))) +
    rect(0, 158, 360, 42, "url(#ground)") +
    rect(0, 155, 360, 7, "#ffd9ae") +
    oval(180, 92, 130, 96, "url(#glow)") +
    shadow(180, 182, 124) +
    card(109, 116, -15, "#5d52b8", moon) +
    card(251, 116, 15, "#a5dcf2", house) +
    card(180, 108, 0, "#ffe3a6", apple) +
    oval(222, 166, 21, 21, "#1c8f6a") +
    oval(222, 163, 21, 21, "#35bd8b") +
    stroke("M212 164 219 171 233 155", "#fff", 6) +
    spark(116, 30, 1.2) +
    spark(250, 34, 0.9) +
    spark(38, 104, 0.7),
)
/** Dots to draw over. */
const dots = (d: string, width: number) =>
  `<path d="${d}" fill="none" stroke="#6a4fe0" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0.100 ${width * 1.6}"/>`
const task = (y: number, done: boolean) =>
  `<rect x="16" y="${y}" width="20" height="20" rx="5" fill="#fff" stroke="${done ? "#35bd8b" : "#c9c0e6"}" stroke-width="3"/>` +
  stroke(`M46 ${y + 6}H84M46 ${y + 16}H70`, "#d3cbea", 5) +
  (done ? stroke(`M20 ${y + 10} 25 ${y + 15} 34 ${y + 2}`, "#1f9d6d", 5) : "")
const exercises = picture(
  gradient("wall", "#c3b8f4", "#fbeaf3") + gradient("ground", "#f3c493", "#dd9a68"),
  rect(0, 0, 360, 200, "url(#wall)") +
    repeat(9, (i) => rect(i * 42 - 6, 0, 18, 160, "#ffffff2e")) +
    oval(180, 84, 140, 100, "url(#glow)") +
    rect(0, 150, 360, 50, "url(#ground)") +
    rect(0, 147, 360, 7, "#ffe0b8") +
    // A cup of pencils.
    at(
      46,
      92,
      path("M12 10 6-34l7-10 6 9 4 45Z", "#ffd35c") +
        path("M6-34 13-44 19-35Z", "#ffeccb") +
        path("M26 10V-40l6-9 7 9V10Z", "#ef7a6d") +
        path("M26-40 32-49 39-40Z", "#ffeccb") +
        path("M42 10 50-28l8-7 4 10-7 35Z", "#48b8a0") +
        path("M50-28 58-35 62-25Z", "#ffeccb") +
        path("M4 6H64L59 66H9Z", "#5d52b8") +
        path("M4 6H64L62.800 20H5.200Z", "#7a6fd6") +
        spark(34, 42, 1.3, "#ffe08a"),
    ) +
    shadow(206, 180, 124) +
    // The open workbook: letters to trace on the left, solved exercises on the right.
    group(
      "translate(206 100) rotate(-3)",
      rect(-104, -62, 208, 134, "#5a3fd0", 12) +
        path("M0-58Q-46-72-97-60V60Q-46 50 0 66Z", "#fffdf8") +
        path("M0-58Q46-72 97-60V60Q46 50 0 66Z", "#fffaf0") +
        stroke("M0-58V66", "#d9cfee", 3) +
        dots("M-78-6-58-50-38-6M-71-22H-45", 6) +
        dots("M-29-29Q-32-37-22-37-13-37-13-28V-8M-13-20Q-31-24-31-13-31-6-23-6-15-6-13-14", 5) +
        stroke("M-82 14Q-48 6-14 15M-82 29Q-48 21-14 30M-82 44Q-58 38-40 40", "#d3cbea", 5) +
        task(-44, true) +
        task(-14, true) +
        task(16, false),
    ) +
    group("translate(243 155) rotate(52) scale(.95)", pencil(0, 0, 0)) +
    spark(118, 26, 1.1) +
    spark(318, 40, 0.9) +
    spark(30, 40, 0.7),
)
/** One stair per level. The first ones are done. */
const stairs = (["#35bd8b", "#35bd8b", "#ffc65c", "#8b72f2", "#ef7a6d"] as const).map((color, i) => {
  const [x, height] = [66 + i * 46, 26 + i * 21]
  return rect(x, 178 - height, 47, height, color, 4) + rect(x, 178 - height, 47, 8, "#ffffff66", 4) + (i < 2 ? stroke(`M${x + 14} ${200 - height} ${x + 21} ${207 - height} ${x + 34} ${193 - height}`, "#fff", 6) : "")
})
const tests = picture(
  gradient("sky", "#9fc9f5", "#fdeedd") + gradient("ground", "#b9e39a", "#74c090"),
  rect(0, 0, 360, 200, "url(#sky)") +
    oval(272, 48, 82, 70, "url(#glow)") +
    at(62, 44, cloud(0, 0, 0.9)) +
    at(158, 28, cloud(0, 0, 0.55)) +
    path("M0 150Q90 126 180 146T360 140V200H0Z", "url(#ground)") +
    path("M0 178Q110 164 220 178T360 172V200H0Z", "#63b487") +
    shadow(181, 181, 132) +
    stairs.join("") +
    // The flag on the last stair.
    rect(271, 14, 6, 56, "#7a5a49", 3) +
    path("M277 17Q293 9 306 17T332 17V45Q318 53 306 45T277 45Z", "#5a3fd0") +
    group("translate(304 31) scale(.95)", path("M0-11 3-3.500 11-3 5 2.500 7 10.500 0 6-7 10.500-5 2.500-11-3-3-3.500Z", "#ffe08a")) +
    spark(112, 86, 1.1) +
    spark(206, 52, 0.9) +
    spark(340, 78, 0.7),
)
/** Cyrillic А and В look like the Latin letters. */
export const headerArt = { alphabet: alphabet("Б", "В"), "alphabet-latin": alphabet("В", "C"), chat, vocab, exercises, tests }
