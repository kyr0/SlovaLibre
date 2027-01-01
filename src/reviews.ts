import { course } from "./courses/chosen"
import type { Language } from "./languages"
import { phrases } from "./learning/content"
import type { Rating, Review } from "./learning/schedule"
import type { Reviews } from "./local-data"
import { ownerOf, stored } from "./stored"

export type ReviewsByCourse = Partial<Record<Language, Review[]>>
type Store = Omit<Reviews, "close">

/** The cards of the open course on top of the store, which knows no course and no card. */
export function reviewsIn(store: Store) {
  const ids = new Set(phrases.map((p) => p.id))
  const named = (id: string) => {
    if (!ids.has(id)) throw new TypeError("Unknown phrase")
    return stored(id)
  }
  async function byCourse() {
    const found: ReviewsByCourse = {}
    for (const review of await store.list()) {
      const { language, name } = ownerOf(review.id)
      // A card can disappear with an update of the app. Its review stays stored, but nothing shows it.
      if (language !== course.language || ids.has(name)) (found[language] ??= []).push({ ...review, id: name })
    }
    return found
  }
  return {
    byCourse,
    list: async () => (await byCourse())[course.language] ?? [],
    save: async (id: string) => void (await store.save(named(id))),
    grade: async (id: string, rating: Rating, reps: number) => void (await store.grade(named(id), rating, reps)),
    /** Returns how many cards changed. */
    restore: (saved: ReviewsByCourse) =>
      store.restore(
        Object.entries(saved).flatMap(([language, reviews]) =>
          reviews.filter(({ id }) => language !== course.language || ids.has(id)).map((review) => ({ ...review, id: stored(review.id, language as Language) })),
        ),
      ),
  }
}
