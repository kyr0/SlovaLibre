import { say, type Part } from "../../../exercises/sheet"
import { a1Sheets } from "./a1"
import { a2Sheets } from "./a2"
import { b1Sheets } from "./b1"
import { b2Sheets } from "./b2"
import { letterSheets } from "./letters"

/** On the title page of the workbook. */
export const title = say("My Russian workbook")
export const parts: Part[] = [
  { id: "letters", level: "A0", name: say("Alphabet and reading"), goals: [say("read and write all letters"), say("read signs, names and menus")], sheets: letterSheets },
  { id: "a1", level: "A1", name: say("First sentences"), goals: [say("introduce yourself, order, ask for the way"), say("talk about family, daily life and the weather")], sheets: a1Sheets },
  { id: "a2", level: "A2", name: say("Everyday life"), goals: [say("say what you did, are doing and will do"), say("invite people, travel, explain a problem")], sheets: a2Sheets },
  { id: "b1", level: "B1", name: say("Telling and explaining"), goals: [say("tell stories, give reasons and advice"), say("master job interviews, apartment hunting and letters")], sheets: b1Sheets },
  { id: "b2", level: "B2", name: say("Opinions and style"), goals: [say("argue, disagree and find a compromise"), say("understand and write longer texts")], sheets: b2Sheets },
]
