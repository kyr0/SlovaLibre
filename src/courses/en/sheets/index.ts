import { say, type Part } from "../../../exercises/sheet"
import { a1Sheets } from "./a1"
import { a2Sheets } from "./a2"
import { b1Sheets } from "./b1"
import { b2Sheets } from "./b2"
import { letterSheets } from "./letters"

/** On the title page of the workbook. */
export const title = say("Моя тетрадь по английскому")
export const parts: Part[] = [
  { id: "letters", level: "A0", name: say("Буквы и чтение"), goals: [say("читать и писать все буквы"), say("понимать вывески, имена и меню")], sheets: letterSheets },
  { id: "a1", level: "A1", name: say("Первые фразы"), goals: [say("знакомиться, заказывать, спрашивать дорогу"), say("рассказывать о семье, своём дне и погоде")], sheets: a1Sheets },
  { id: "a2", level: "A2", name: say("Быт"), goals: [say("говорить, что было, есть и будет"), say("приглашать, путешествовать, объяснять проблему")], sheets: a2Sheets },
  { id: "b1", level: "B1", name: say("Рассказ и совет"), goals: [say("рассказывать истории, объяснять причины, давать советы"), say("справляться с собеседованием, арендой и письмами")], sheets: b1Sheets },
  { id: "b2", level: "B2", name: say("Мнение и стиль"), goals: [say("спорить, не соглашаться, находить компромисс"), say("понимать и писать длинные тексты")], sheets: b2Sheets },
]
