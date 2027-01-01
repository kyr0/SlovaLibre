/** The languages of the app. Each one has its dialogues in dialogues/, and those that can be learned a course in courses/. */
export const languages = {
  en: { name: "English", flag: "🇬🇧" },
  de: { name: "Deutsch", flag: "🇩🇪" },
  ru: { name: "Русский", flag: "🇷🇺" },
}
export type Language = keyof typeof languages
export const isLanguage = (text: unknown): text is Language => typeof text === "string" && Object.hasOwn(languages, text)

/** The languages that the app explains in. Each one has the texts of the interface in i18n/. */
export const natives = ["en", "de"] as const satisfies Language[]
export type Native = (typeof natives)[number]
export const isNative = (text: unknown): text is Native => natives.some((language) => language === text)
