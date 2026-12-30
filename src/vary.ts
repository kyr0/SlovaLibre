/** A random number that is at most `spread` away from `middle`. */
export const around = (middle: number, spread: number, random = Math.random) => middle + spread * (2 * random() - 1)
