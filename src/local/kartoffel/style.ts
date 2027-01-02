import type { Gender } from "../../dialogues/script"

/** Numbers of two emotions in the model. It also knows anger, which no tutor needs. */
const happy = 2
const sad = 3
/** How much slower the model speaks at full strength. */
const slower: Record<Gender, Record<typeof happy | typeof sad, number>> = {
  f: { [happy]: 0.38, [sad]: 0.06 },
  m: { [happy]: 0.17, [sad]: 0.43 },
}
/** How far the seed moves the joy of a line up or down. */
const spread = 0.15

/**
 * The emotion for a line. `joy` from -1 to 1 goes from sad over neutral to happy. The model takes one emotion at a time.
 * VERIFIED: The model draws random numbers, but they only change a noise that nobody hears. Pace, melody and stress stay
 * the same every time. A little more or less joy changes all three and keeps the voice, so the `seed` from 0 to 1 does
 * that. `pace` takes back what the emotion changes in the pace.
 */
export function styled(speaker: Gender, joy: number, seed: number) {
  const felt = joy + (2 * seed - 1) * spread
  const emotion = felt < 0 ? sad : happy
  const strength = Math.abs(felt)
  return { emotion, strength, pace: 1 + slower[speaker][emotion] * strength }
}
