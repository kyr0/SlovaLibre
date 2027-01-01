/** The languages of the app, `persons` are the words that stand before a verb. Each one has its dialogues in dialogues/, and those that can be learned a course in courses/. */
export const languages = {
  en: { name: "English", english: "English", flag: "🇬🇧", persons: "I|you|he|she|it|we|they" },
  de: { name: "Deutsch", english: "German", flag: "🇩🇪", persons: "ich|du|er|sie|es|wir|ihr" },
  ru: { name: "Русский", english: "Russian", flag: "🇷🇺", persons: "я|ты|он|она|оно|мы|вы|они" },
} as const
export type Language = keyof typeof languages
export const isLanguage = (text: unknown): text is Language => typeof text === "string" && Object.hasOwn(languages, text)

/** The languages that the app explains in. Each one has the texts of the interface in i18n/. */
export const natives = ["en", "de", "ru"] as const satisfies Language[]
export type Native = (typeof natives)[number]
export const isNative = (text: unknown): text is Native => natives.some((language) => language === text)
