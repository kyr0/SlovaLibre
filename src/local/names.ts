/** Some words with the full stop of their sentence, as the source of a regular expression. Before a number or a small letter the full stop belongs to an abbreviation: "max. 10 people". */
export const endingIn = (words: string) => String.raw`(?:${words})\.(?=["'”’)\]]*(?:\s+["'“‘„(]*\p{Lu}|\s*$))`
