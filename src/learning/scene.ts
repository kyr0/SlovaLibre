import type { Cast, Gender } from "../dialogues/script"
import type { Key } from "../i18n"
import type { Native } from "../languages"

export const moods = ["neutral", "happy", "curious", "surprised", "encouraging", "thoughtful", "sad"] as const
export type Mood = (typeof moods)[number]
/** What the learner reads, hears or says, in the language of the course. meaning() in i18n/ gives its translation. */
export type Phrase = {
  id: string
  text: string
  mood: Mood
  /** Where the explanations of the course have its meaning, if that is not under its text. */
  key?: string
  /** Its translation, if it is not part of the course: from the chat model, the translator or the learner. One text counts for every language, and English where another one is missing. */
  own?: string | Partial<Record<Native, string>>
  /** Who says a line of a dialogue to whom. Some languages have other words then. */
  cast?: Cast
  /** The teacher whose name is in the line. */
  teacher?: Gender
}
/** The name of a role, for some also the one of a woman. */
const names = {
  woman: ["Woman"],
  man: ["Man"],
  girl: ["Girl"],
  boy: ["Boy"],
  mom: ["Mom"],
  dad: ["Dad"],
  teenGirl: ["Girl"],
  teenBoy: ["Boy"],
  friend: ["Friend", "Friend#woman"],
  stylist: ["Stylist", "Stylist#woman"],
  seller: ["Seller"],
  customer: ["Customer", "Customer#woman"],
  waiter: ["Waiter", "Waitress"],
  guest: ["Guest"],
  cashier: ["Cashier"],
  courier: ["Courier"],
  neighbor: ["Neighbor", "Neighbor#woman"],
  passenger: ["Passenger"],
  driver: ["Driver", "Driver#woman"],
  agent: ["Agent"],
  reception: ["Reception"],
  doctor: ["Doctor", "Doctor#woman"],
  patient: ["Patient", "Patient#woman"],
  nurse: ["Nurse"],
  pharmacist: ["Pharmacist", "Pharmacist#woman"],
  attendant: ["Attendant"],
  traveler: ["Traveler", "Traveler#woman"],
  partnerF: ["She"],
  partnerM: ["He"],
  tutor: ["Teacher"],
  learner: ["Learner", "Learner#woman"],
  colleague: ["Colleague", "Colleague#woman"],
  clerk: ["Clerk"],
  boss: ["Boss", "Boss#woman"],
  applicant: ["Applicant", "Applicant#woman"],
  landlord: ["Landlord", "Landlady"],
  tenant: ["Tenant", "Tenant#woman"],
} satisfies Record<string, [Key, Key?]>
export type Role = keyof typeof names
export const roles: Record<Role, [Key, Key?]> = names
export type Lesson = {
  id: string
  title: string
  speakers: readonly [Role, Role]
  lines: Phrase[]
  words: Phrase[]
}
