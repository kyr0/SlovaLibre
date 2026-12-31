/** The best check of a worksheet so far. */
export type Result = { right: number; total: number }
export type Results = Record<string, Result>
export const resultsKey = "volna:exercises"

const share = ({ right, total }: Result) => right / total
/** A sheet counts as done with four of five points. */
export const isDone = (result: Result | undefined) => !!result && share(result) >= 0.8
/** Read what the browser or a progress file holds. Anything unexpected is left out. */
export function parseResults(stored: unknown): Results {
  if (typeof stored !== "object" || !stored) return {}
  return Object.fromEntries(
    Object.entries(stored as Record<string, Partial<Result> | null>).flatMap(([id, value]) => {
      const { right, total } = value ?? {}
      return Number.isSafeInteger(right) && Number.isSafeInteger(total) && right! >= 0 && total! > 0 && right! <= total! ? [[id, { right: right!, total: total! }]] : []
    }),
  )
}
/** Of two results of a sheet the better one stays. */
export function mergeResults(own: Results, other: Results): Results {
  const merged = { ...own }
  for (const [id, result] of Object.entries(other)) if (!merged[id] || share(result) > share(merged[id])) merged[id] = result
  return merged
}
export function readResults(): Results {
  try {
    return parseResults(JSON.parse(localStorage.getItem(resultsKey) ?? "{}"))
  } catch {
    return {}
  }
}
/** Add results to the ones that another tab may have stored in the meantime. */
export function addResults(results: Results): Results {
  const merged = mergeResults(readResults(), results)
  localStorage.setItem(resultsKey, JSON.stringify(merged))
  return merged
}
