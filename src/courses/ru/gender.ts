const short: Record<string, string> = {
  рад: "рада", готов: "готова", уверен: "уверена", согласен: "согласна", должен: "должна", занят: "занята",
  свободен: "свободна", голоден: "голодна", болен: "больна", сам: "сама", мог: "могла", помог: "помогла", смог: "смогла",
}
const shorts = Object.keys(short).join("|")
const verb = `[а-яё]*(?:[аеиоуыюя]л(?:ся)?|ш[её]л|[вмч]ёл)|${shorts}`
// Up to two adverbs may stand in between. After a verb such as "люблю" or "любишь", a word in -л is a noun: "Я люблю футбол".
// More forms can follow: "я был рад", "я должен был", "я проснулся и пошёл".
const about = (who: "я" | "ты") => new RegExp(
  `(?<![а-яё])(${who} (?:(?![а-яё]*(?:[юу]|шь|шься) )[а-яё]+ ){0,2}?)(${verb})(?![а-яё])( (?:(?:очень|так|уже|совсем|немного|всегда) )?(?:был|${shorts})(?![а-яё]))?( и (?:${verb})(?![а-яё]))?`,
  "giu",
)
const feminineForm = (word: string) =>
  short[word] ??
  word
    .replace(/ш[её]л$/u, "шла")
    .replace(/чёл$/u, "чла")
    .replace(/ёл$/u, "ела")
    .replace(/л(ся)?$/u, (_, self) => (self ? "лась" : "ла"))
const lastWord = (text = "") => text.replace(/[а-яё]+$/iu, feminineForm)
const feminineAfter = (who: RegExp) => (ru: string) =>
  ru.replace(who, (_, start: string, word: string, state?: string, second?: string) =>
    start + feminineForm(word) + lastWord(state) + lastWord(second),
  )
/** A translated sentence as a woman says it about herself. Translators write "Я устал" for everyone. */
export const byWoman = feminineAfter(about("я"))
/** The same for a sentence to a woman: "Что ты видела?" */
export const toWoman = feminineAfter(about("ты"))
