import type { Teacher } from "../../learning/dialogue"

/** One of the four speaking styles of the model, how strong it may get, and how much slower it speaks at full strength. */
type Style = { emotion: number; most: number; slower: number }

/**
 * VERIFIED: The model draws random numbers, but they only change a noise that nobody hears. Pace, melody and stress stay
 * the same every time. A small dose of a speaking style changes all three and keeps the voice. So the seed picks a dose.
 * The limits and paces were measured with 80 words and lines per voice. Masha's voice reacts more to styles 1 and 3.
 */
const styles: Record<Teacher, Style[]> = {
  anya: [
    { emotion: 1, most: 0.2, slower: -0.47 },
    { emotion: 2, most: 0.3, slower: 0.27 },
    { emotion: 3, most: 0.2, slower: -0.29 },
    { emotion: 4, most: 0.3, slower: -0.09 },
  ],
  maxim: [
    { emotion: 1, most: 0.3, slower: 0 },
    { emotion: 2, most: 0.3, slower: 0.16 },
    { emotion: 3, most: 0.3, slower: 0.42 },
    { emotion: 4, most: 0.3, slower: 0.08 },
  ],
}

/** The style for a seed from 0 to 1. `pace` takes back what the style changes in the pace. */
export function styled(teacher: Teacher, seed: number) {
  const place = seed * styles[teacher].length
  const pick = Math.min(Math.floor(place), styles[teacher].length - 1)
  const { emotion, most, slower } = styles[teacher][pick]
  const strength = (place - pick) * most
  return { emotion, strength, pace: 1 + slower * strength }
}
