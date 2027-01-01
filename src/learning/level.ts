type Rules = { sentences: number }
/** How well the learner speaks: how many sentences the chat model may say. The course adds an instruction in words. */
export const levels = { A1: { sentences: 2 }, A2: { sentences: 2 }, B1: { sentences: 2 }, B2: { sentences: 3 } } satisfies Record<string, Rules>
export type Level = keyof typeof levels
export const rules = (level: Level): Rules => levels[level]
export const readLevel = (stored: string | null): Level => (stored !== null && Object.hasOwn(levels, stored) ? (stored as Level) : "A1")
