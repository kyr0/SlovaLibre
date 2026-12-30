// GPL-3.0-only

/**
 * Finds words in a sorted text of the form "word TAB sounds NEWLINE".
 * VERIFIED: It searches the text itself. A map of the 700,000 German words would take several times the memory.
 */
export function dictionary(text: string) {
  return (word: string) => {
    let from = 0
    let to = text.length
    while (from < to) {
      const start = text.lastIndexOf("\n", ((from + to) >> 1) - 1) + 1
      const tab = text.indexOf("\t", start)
      const next = text.indexOf("\n", tab) + 1 || text.length + 1
      const found = text.slice(start, tab)
      if (found === word) return text.slice(tab + 1, next - 1)
      if (found < word) from = next
      else to = start
    }
  }
}
