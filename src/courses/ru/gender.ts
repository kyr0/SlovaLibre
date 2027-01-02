const short: Record<string, string> = {
  рад: "рада", готов: "готова", уверен: "уверена", согласен: "согласна", должен: "должна", занят: "занята",
  свободен: "свободна", голоден: "голодна", болен: "больна", сам: "сама", мог: "могла", помог: "помогла", смог: "смогла",
}
const shorts = Object.keys(short).join("|")
const past = `[а-яё]*(?:[аеиоуыюя]л(?:ся)?|ш[её]л|[вмч]ёл)`
const verb = `${past}|${shorts}`
const skip = `(?:[а-яё]*(?:[юу]|шь|шься)|в|во|на|за|к|ко|с|со|у|от|до|по|под|над|про|без|для|из|о|об|при|через|мой|твой|наш|ваш|его|свой|вытри|открой|закрой|дай|возьми|поставь|положи|убери|купи|посмотри|найди)`
const noun = `(?:ангел|вокзал|зал|пол|стол|стул|футбол|баскетбол|волейбол|канал|журнал|финал|сериал|сигнал|материал|идеал|металл|персонал|филиал|потенциал|скандал|квартал|подвал|привал|бокал|пенал|укол|ос[её]л|коз[её]л|ор[её]л|дятел|факел|мускул|титул|модуль|стимул|консул|узел|кот[её]л|чехол|прикол|глагол|мел|дел)`
// Up to two adverbs may stand in between. After a verb such as "люблю" or "любишь", or a preposition, a word in -л is a noun: "Я люблю футбол", "Я на вокзал".
// More forms can follow: "я был рад", "я был бы рад", "я должен был", "я сам сделал", "я проснулся и пошёл".
const about = (who: "я" | "ты") => new RegExp(
  `(?<![а-яё])(${who} (?:(?!${skip} )[а-яё]+ ){0,2}?)(?:(сам (?:(?:не|бы|уже|всегда|тоже|всё|все) )?)(?=(?!${noun}(?![а-яё]))(?:${past})(?![а-яё])))?(?!${noun}(?![а-яё]))(${verb})(?![а-яё])( (?:(?:очень|так|уже|совсем|немного|всегда|бы|не) ){0,2}(?:был|${shorts})(?![а-яё]))?( и (?!${noun}(?![а-яё]))(?:${verb})(?![а-яё]))?`,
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
  ru.replace(who, (_, start: string, self = "", word: string, state?: string, second?: string) =>
    start + self.replace(/^сам/iu, (m: string) => (m[0] === "С" ? "Сама" : "сама")) + feminineForm(word) + lastWord(state) + lastWord(second),
  )
/** A translated sentence as a woman says it about herself. Translators write "Я устал" for everyone. */
export const byWoman = feminineAfter(about("я"))
/** The same for a sentence to a woman: "Что ты видела?" */
export const toWoman = feminineAfter(about("ты"))
