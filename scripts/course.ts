/** The modules of the app read the chosen course from the browser. A script names it here before it imports them. */
export function choose(language: string) {
  const learning = { getItem: (key: string) => (key === "learning" ? language : null) }
  Object.defineProperty(globalThis, "localStorage", { value: learning, configurable: true })
}
