/** Holds every model of the app with the same bytes as at its author, see scripts/models.ts. A new file needs a new revision here. */
const repository = "https://huggingface.co/kyr0/slovalibre/resolve/"
const revision = "b07de8c104ed2474491d2033e1336a1cba82ad00"

/** For files that have no other origin. */
export const ownFile = (path: string) => `${repository}main/${path}`
/**
 * Where to download a file. Its address at the author stays its name in the code and in the storage of the browser. So
 * nobody has to load a model again because it moved, and the origin stays visible.
 */
export const mirrored = (address: string) =>
  address.startsWith(repository)
    ? address.replace("/main/", `/${revision}/`)
    : address.replace(/^https:\/\/huggingface\.co\/(.+?)\/resolve\/[\da-f]{40}\//, `${repository}${revision}/$1/`)
