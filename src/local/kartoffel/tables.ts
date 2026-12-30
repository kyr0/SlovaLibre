// GPL-3.0-only

/** Rows of a table of dizione: columns are separated by tabs or at least two spaces, # starts a comment. */
export const rows = (text: string) =>
  text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"))
    .map((line) => line.split(/\t+| {2,}/).map((column) => column.trim()))
