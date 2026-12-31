import type { Teacher } from "./dialogue"

/** What the teacher says after a right answer. */
export type Skill = "say" | "write"
export type Praise = { id: string; ru: string; en: string; de: string; skill?: Skill }

const parse = (list: string, skill?: Skill): Praise[] =>
  list
    .trim()
    .split("\n")
    .map((line) => {
      const [id, ru, en, de] = line.split("|")
      return { id: "praise-" + id, ru, en, de, skill }
    })

/** The accent marks tell the voice model how to read words with two readings. They are not shown. */
export const praises: Praise[] = [
  ...parse(`
great|Отлично!|Excellent!|Ausgezeichnet!
well-done|Молодец!|Well done!|Gut gemacht!
correct|Правильно!|Correct!|Richtig!
super|Супер!|Super!|Super!
cool|Здо́рово!|Great!|Toll!
right|Верно!|That’s right!|Stimmt!
wonderful|Прекрасно!|Wonderful!|Wunderbar!
exactly|Точно!|Exactly!|Genau!
bravo|Браво!|Bravo!|Bravo!
class|Класс!|Cool!|Klasse!
clever|Умница!|Clever you!|Kluges Köpfchen!
very-good|Очень хорошо!|Very good!|Sehr gut!
magnificent|Великолепно!|Magnificent!|Großartig!
marvellous|Замечательно!|Marvellous!|Hervorragend!
keep-it-up|Так держа́ть!|Keep it up!|Weiter so!
just-so|Именно так!|Just like that!|Genau so!
you-did-it|У тебя получилось!|You did it!|Du hast es geschafft!
wow|Вот э́то да!|Wow!|Wow!
talent|У тебя талант!|You have talent!|Du hast Talent!
go-on|Отлично, продолжай!|Great, keep going!|Super, mach weiter!
yes|Да, верно!|Yes, that’s right!|Ja, stimmt!
all-right|Всё верно!|All correct!|Alles richtig!
perfect|Идеально!|Perfect!|Perfekt!
good|Хорошо!|Good!|Gut!
next|Молодец, идём дальше!|Well done, let’s go on!|Gut gemacht, weiter geht’s!
proud|Я горжу́сь тобой!|I’m proud of you!|Ich bin stolz auf dich!
progress|Ты делаешь успехи!|You’re making progress!|Du machst Fortschritte!
so-good|Как хорошо!|How nice!|Wie schön!`),
  ...parse(
    `
well-said|Красиво сказано!|Nicely said!|Schön gesagt!
pronunciation|Хорошее произношение!|Good pronunciation!|Gute Aussprache!
sounds-great|Звучит отлично!|Sounds great!|Klingt super!
clear|Ясно и чётко!|Loud and clear!|Klar und deutlich!
understood|Я всё понимаю!|I understand everything!|Ich verstehe alles!
speak-well|Ты хорошо говоришь!|You speak well!|Du sprichst gut!`,
    "say",
  ),
  ...parse(
    `
well-written|Красиво написано!|Nicely written!|Schön geschrieben!
write-well|Ты хорошо пишешь!|You write well!|Du schreibst gut!
spelled|Написано верно!|Spelled correctly!|Richtig geschrieben!
letters|Все буквы на ме́сте!|Every letter is in place!|Alle Buchstaben sitzen!
excellent-writing|Отлично написано!|Excellently written!|Ausgezeichnet geschrieben!
not-one|Ни одной ошибки!|Not a single mistake!|Kein einziger Fehler!`,
    "write",
  ),
]
/** So many other phrases come before one repeats. */
export const variety = 18

/** A random phrase that fits the exercise and is not among the last ones. `recent` starts with the newest ID. */
export function pickPraise(skill: Skill | undefined, recent: string[], random = Math.random) {
  const old = new Set(recent.slice(0, variety))
  const fitting = praises.filter((line) => (!line.skill || line.skill === skill) && !old.has(line.id))
  return fitting[Math.floor(random() * fitting.length)]
}
/** Both voices are recorded, so that the praise sounds at once and before a voice is downloaded. */
export const praiseClip = (line: Praise, teacher: Teacher) => `voice/${line.id}-${teacher === "maxim" ? "maxim" : "ru"}.mp3`
/** The text for the screen, without accent marks. */
export const praiseText = (line: Praise) => line.ru.replaceAll("\u0301", "")
