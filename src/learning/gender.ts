import type { Teacher } from "./dialogue"
import { roles, type Lesson, type Phrase, type Role } from "./scene"

export type Gender = "m" | "f"
const pairs: [Role, Role][] = [
  ["man", "woman"],
  ["boy", "girl"],
  ["dad", "mom"],
  ["teenBoy", "teenGirl"],
  ["partnerM", "partnerF"],
]
const feminine: Partial<Record<Role, readonly [string, string]>> = {
  friend: ["Friend", "Freundin"],
  learner: ["Learner", "Lernende"],
  stylist: ["Stylist", "Friseurin"],
  customer: ["Customer", "Kundin"],
  waiter: ["Waitress", "Kellnerin"],
  neighbor: ["Neighbor", "Nachbarin"],
  driver: ["Driver", "Fahrerin"],
  doctor: ["Doctor", "Ärztin"],
  patient: ["Patient", "Patientin"],
  pharmacist: ["Pharmacist", "Apothekerin"],
  traveler: ["Traveler", "Reisende"],
  colleague: ["Colleague", "Kollegin"],
  boss: ["Boss", "Chefin"],
  applicant: ["Applicant", "Bewerberin"],
  landlord: ["Landlady", "Vermieterin"],
  tenant: ["Tenant", "Mieterin"],
}

// Words that agree with the speaker (s) or the person addressed (a), masculine then feminine.
// A German translation that differs follows in the same order. Everything else in the dialogues reads the same for everyone.
export const forms: Record<string, ["s" | "a", string, string, (readonly [string, string])?]> = {
  "basic-job-l1": ["s", "врач", "врач", ["Arzt", "Ärztin"]],
  "basic-job-l2": ["s", "учитель", "учительница", ["Lehrer", "Lehrerin"]],
  "kid-tired-l0": ["s", "устал", "устала"],
  "kid-fall-l0": ["s", "упал", "упала"],
  "kid-fall-l5": ["s", "осторожен", "осторожна"],
  "kid-school-l2": ["a", "нарисовал", "нарисовала"],
  "kid-sorry-l2": ["s", "разбил", "разбила"],
  "kid-sorry-l3": ["a", "порезался", "порезалась"],
  "kid-sorry-l5": ["s", "сам", "сама"],
  "kid-boundary-l3": ["a", "сказал", "сказала"],
  "kid-angry-l4": ["s", "первый", "первая"],
  "teen-maths-l5": ["a", "сам", "сама"],
  "teen-plans-l0": ["a", "свободен", "свободна"],
  "teen-friends-l0": ["a", "обиделся", "обиделась"],
  "teen-friends-l1": ["a", "пришёл", "пришла"],
  "teen-friends-l2": ["s", "забыл", "забыла"],
  "teen-friends-l3": ["s", "ждал", "ждала"],
  "couple-morning-l0": ["a", "спал", "спала"],
  "couple-morning-l2": ["s", "проснулся", "проснулась"],
  "couple-day-l2": ["a", "Устал", "Устала"],
  "couple-day-l4": ["s", "закончил", "закончила"],
  "couple-date-l0": ["a", "свободен", "свободна"],
  "couple-keys-l0": ["a", "видел", "видела"],
  "couple-keys-l4": ["s", "Нашёл", "Нашла"],
  "couple-listen-l1": ["a", "сказал", "сказала"],
  "couple-listen-l2": ["s", "спросил", "спросила"],
  "couple-listen-l3": ["s", "услышал", "услышала"],
  "couple-affection-l1": ["s", "рад", "рада"],
  "couple-affection-l2": ["s", "соскучился", "соскучилась"],
  "home-rubbish-l5": ["s", "пошёл", "пошла"],
  "food-lunch-l1": ["s", "проголодался", "проголодалась"],
  "food-dinner-l5": ["s", "купил", "купила"],
  "food-groceries-l2": ["s", "взял", "взяла"],
  "food-cooking-l5": ["s", "Нашёл", "Нашла"],
  "free-dog-l0": ["a", "гулял", "гуляла"],
  "trip-packing-l0": ["a", "собрал", "собрала"],
  "trip-packing-l3": ["a", "взял", "взяла"],
  "trip-packing-l4": ["s", "забыл", "забыла"],
  "care-doctor-l5": ["s", "мерил", "мерила"],
  "care-help-l2": ["s", "упал", "упала"],
  "care-clinic-l2": ["s", "Иванов", "Иванова"],
  "life-interview-l3": ["s", "работал", "работала"],
  "life-late-l2": ["a", "позвонил", "позвонила"],
  "life-late-l3": ["s", "мог", "могла"],
  "life-flat-l3": ["s", "рассчитывал", "рассчитывала"],
  "life-noise-l1": ["s", "думал", "думала"],
  "life-lost-l1": ["s", "оставил", "оставила"],
  "life-habit-l1": ["s", "привык", "привыкла"],
  "life-move-l1": ["a", "принял", "приняла"],
  "life-move-l3": ["s", "попробовал", "попробовала"],
  "life-return-l1": ["s", "купил", "купила"],
  "life-concert-l1": ["s", "слышал", "слышала"],
  "life-concert-l4": ["s", "Согласен", "Согласна"],
  "life-report-l2": ["s", "забыл", "забыла"],
  "life-report-l4": ["a", "спас", "спасла"],
  "life-chores-l3": ["a", "прав", "права"],
  "view-office-l4": ["a", "готов", "готова"],
  "view-phones-l3": ["s", "Согласен", "Согласна"],
  "view-climate-l0": ["s", "решил", "решила"],
  "view-climate-l5": ["a", "убедил", "убедила"],
  "view-news-l0": ["a", "читал", "читала"],
  "view-news-l1": ["s", "доверял", "доверяла"],
  "view-mistake-l0": ["a", "избегал", "избегала"],
  "view-mistake-l2": ["a", "ответил", "ответила"],
  "view-mistake-l3": ["s", "заметил", "заметила"],
  "view-quit-l2": ["s", "старался", "старалась"],
  "view-film-l1": ["s", "сказал", "сказала"],
  "view-languages-l2": ["s", "считал", "считала"],
}

/** Roles without a grammatical gender of their own were written in the masculine. */
export const genderOf = (role: Role): Gender => (role === "anya" || pairs.some(([, f]) => f === role) ? "f" : "m")
/** Who reads a line: the teacher their own, Masha or Maxim the learner's, depending on the learner's gender. */
export function readerOf(lesson: Lesson, id: string, teacher: Teacher, learner?: Gender): Teacher {
  if (lesson.lines.findIndex((line) => line.id === id) % 2 !== 1) return teacher
  return (learner ?? genderOf(lesson.speakers[1])) === "f" ? "anya" : "maxim"
}
export function cast(role: Role, gender: Gender): Role {
  const pair = pairs.find((p) => p.includes(role))
  return pair ? pair[gender === "f" ? 1 : 0] : role
}
export const roleName = (role: Role, gender?: Gender) => (gender === "f" && feminine[role]) || roles[role]

const wholeWord = (word: string) => new RegExp(`(?<!\\p{L})${word}(?!\\p{L})`, "u")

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
export const feminine1st = feminineAfter(about("я"))
/** The same for a sentence to a woman: "Что ты видела?" */
export const feminine2nd = feminineAfter(about("ты"))

/** The same scene with the teacher and, once chosen, the learner in roles of their own gender. */
export function personalize(lesson: Lesson, teacher: Gender, learner?: Gender): Lesson {
  const [first, second] = lesson.speakers
  const genders = [teacher, learner ?? genderOf(second)] as const
  const speakers = [cast(first, teacher), cast(second, genders[1])] as const
  const lines = lesson.lines.map((line, i): Phrase => {
    const self = genders[i % 2]
    const other = genders[1 - (i % 2)]
    let { ru, en, de } = line
    const form = forms[line.id]
    if (form) {
      const f = (form[0] === "s" ? self : other) === "f"
      ru = ru.replace(wholeWord(form[f ? 1 : 2]), form[f ? 2 : 1])
      if (form[3]) de = de.replace(wholeWord(form[3][f ? 0 : 1]), form[3][f ? 1 : 0])
    }
    // Children address their parent by name in the first words of a line.
    if (speakers[1 - (i % 2)] === "mom") {
      ru = ru.replace(/^Пап(?=а?,)/u, "Мам")
      en = en.replace(/^Dad(?=,)/, "Mom")
      de = de.replace(/^Papa(?=,)/, "Mama")
    } else if (speakers[1 - (i % 2)] === "dad") {
      ru = ru.replace(/^Мам(?=а?,)/u, "Пап")
      en = en.replace(/^Mom(?=,)/, "Dad")
      de = de.replace(/^Mama(?=,)/, "Papa")
    }
    // In the family portrait the other parent stands next to the child.
    if (line.id === "kid-school-l5" && other === "f") {
      ru = ru.replace("мама", "папа")
      en = en.replace("Mom", "Dad")
      de = de.replace("Mama", "Papa")
    }
    if (line.id === "care-clinic-l2" && self === "f") {
      en = en.replace("Ivanov", "Ivanova")
      de = de.replace("Iwanow", "Iwanowa")
    }
    return ru === line.ru && en === line.en && de === line.de ? line : { ...line, ru, en, de }
  })
  return { ...lesson, speakers, lines }
}
