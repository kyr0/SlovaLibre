import { course } from "./courses/chosen"
import { readAnswers, storeAnswers } from "./exercises/answers"
import { addResults, readResults } from "./exercises/results"
import { languages, type Language } from "./languages"
import { mergeScores, type Backup, type Progress } from "./learning/backup"
import { readPlayed, readScores } from "./learning/challenge"
import { store } from "./local-data"
import { reviewsIn } from "./reviews"
import { stored } from "./stored"
import { addTests, readTests } from "./tests/results"

/** The cards of the open course. */
export const reviews = reviewsIn(store)

const scoresKey = "volna:alphabet"
const playedKey = "volna:dialogues"
export const storedScores = (language?: Language) => readScores(localStorage.getItem(stored(scoresKey, language)))
export const storeScores = (scores: ReturnType<typeof readScores>, language?: Language) => localStorage.setItem(stored(scoresKey, language), JSON.stringify(scores))
export const storedPlayed = (language?: Language) => readPlayed(localStorage.getItem(stored(playedKey, language)))
/** Remember dialogues that were played through. Another tab may have added some in the meantime. */
export function addPlayed(ids: Iterable<string>, language?: Language) {
  const all = new Set([...storedPlayed(language), ...ids])
  localStorage.setItem(stored(playedKey, language), JSON.stringify([...all]))
  return all
}

/** What the learner has done in every course. */
export async function allProgress(): Promise<Backup> {
  const cards = await reviews.byCourse()
  const courses = (Object.keys(languages) as Language[]).map((language): [Language, Progress] => [
    language,
    {
      reviews: cards[language] ?? [],
      alphabet: storedScores(language),
      dialogues: storedPlayed(language),
      exercises: readResults(language),
      answers: readAnswers(language),
      tests: readTests(language),
    },
  ])
  const isEmpty = ({ dialogues, ...rest }: Progress) => !dialogues.size && Object.values(rest).every((part) => !Object.keys(part).length)
  return Object.fromEntries(courses.filter(([language, progress]) => language === course.language || !isEmpty(progress)))
}
/** Add the progress from a file to the own one. Returns how many cards changed. */
export async function addProgress(saved: Backup) {
  const changed = await reviews.restore(Object.fromEntries(Object.entries(saved).map(([language, progress]) => [language, progress.reviews])))
  for (const [name, progress] of Object.entries(saved)) {
    const language = name as Language
    storeScores(mergeScores(storedScores(language), progress.alphabet), language)
    addPlayed(progress.dialogues, language)
    storeAnswers(progress.answers, language)
    addResults(progress.exercises, language)
    addTests(progress.tests, language)
  }
  return changed
}
