/** Text of a field and the part of it that is selected. Both ends are the same where only a cursor stands. */
export type Draft = { text: string; start: number; end: number }

/** Put spoken words where the cursor stands, with spaces around them. They replace a selection. `limit` is the length of the field. */
export function insert({ text, start, end }: Draft, words: string, limit = Infinity) {
  const [head, tail] = [text.slice(0, start), text.slice(end)]
  const before = /\S$/.test(head) ? " " : ""
  const after = /^[^\s.,!?…:;)»]/.test(tail) ? " " : ""
  const room = Math.max(0, limit - head.length - tail.length - after.length)
  const spoken = (before + words).slice(0, room).trimEnd()
  return { text: head + spoken + (spoken && after) + tail, cursor: head.length + spoken.length }
}
