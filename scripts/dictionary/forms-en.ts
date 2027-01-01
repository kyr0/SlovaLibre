/**
 * The forms of English words, so that the dictionary finds "went" under "go". A form too many does no harm:
 * nobody looks up a word that does not exist, and a word that does exist wins over a form made here.
 */
const irregular = new Map(
  `be am is are was were been being|have has had|do does did done|go went gone goes|say said|make made|take took taken|get got gotten|come came|see saw seen|know knew known|think thought|give gave given|find found|tell told|become became|leave left|feel felt|put|bring brought|begin began begun
keep kept|hold held|write wrote written|stand stood|hear heard|let|mean meant|set|meet met|run ran|pay paid|sit sat|speak spoke spoken|lie lay lain|lead led|read|grow grew grown|lose lost|fall fell fallen|send sent|build built|understand understood|draw drew drawn|break broke broken|spend spent
cut|rise rose risen|drive drove driven|buy bought|wear wore worn|choose chose chosen|eat ate eaten|drink drank drunk|sleep slept|sing sang sung|swim swam swum|fly flew flown|forget forgot forgotten|catch caught|teach taught|sell sold|win won|throw threw thrown|ring rang rung|ride rode ridden
wake woke woken|hide hid hidden|bite bit bitten|blow blew blown|burn burnt|cost|hit|hurt|shut|dream dreamt|fight fought|freeze froze frozen|hang hung|learn learnt|lend lent|light lit|shake shook shaken|shine shone|shoot shot|show shown|sink sank sunk|smell smelt|spell spelt|spread|steal stole stolen
stick stuck|sweep swept|tear tore torn|bend bent|beat beaten|bet|bleed bled|deal dealt|dig dug|feed fed|flee fled|forbid forbade forbidden|forgive forgave forgiven|lay laid|lean leant|quit|seek sought|sew sewn|slide slid|spin spun|split|spoil spoilt|spring sprang sprung|sting stung|stink stank stunk|strike struck
swear swore sworn|swing swung|weep wept|wind wound|bear bore born borne|breed bred|cling clung|creep crept|grind ground|kneel knelt|leap leapt|overcome overcame|mistake mistook mistaken|undergo underwent undergone|withdraw withdrew withdrawn
man men|woman women|child children|foot feet|tooth teeth|mouse mice|goose geese|person people|wife wives|life lives|knife knives|leaf leaves|half halves|shelf shelves|thief thieves|wolf wolves|loaf loaves|ox oxen|sheep|fish|policeman policemen|businessman businessmen
good better best|bad worse worst|far farther further farthest furthest|little less least|much more most|many more most
can could can't cannot couldn't|will would won't wouldn't|shall should shan't shouldn't|may might|must mustn't`
    .split(/[|\n]/).map((row) => { const [word, ...rest] = row.split(" "); return [word!, rest] as const }),
)
const doubled = (word: string) => (/^(?:[^aeiou]*|.*[^aeiou])[aeiou][bdgklmnprt]$/.test(word) && !/(?:en|er|on|it|et|or)$/.test(word.slice(3) ? word : "") ? word + word.at(-1) : word)
const withS = (word: string) => (/(?:s|x|z|ch|sh|o)$/.test(word) ? word + "es" : /[^aeiou]y$/.test(word) ? word.slice(0, -1) + "ies" : word + "s")
const soft = (word: string, end: string) => (word.endsWith("e") ? word.slice(0, -1) + end : /[^aeiou]y$/.test(word) && end[0] === "e" ? word.slice(0, -1) + "i" + end : doubled(word) + end)
const known = (word: string) => irregular.get(word) ?? []
const verb = (word: string) => [word, withS(word), soft(word, "ed"), soft(word, "ing"), word + "ed", word + "ing", ...(word.endsWith("ie") ? [word.slice(0, -2) + "ying"] : []), ...known(word)]
const noun = (word: string) => [word, withS(word), word + "'s", ...(word.endsWith("o") ? [word + "s"] : []), ...known(word)]
const adjective = (word: string) => [word, ...(word.length < 9 ? [soft(word, "er"), soft(word, "est")] : []), ...known(word)]
export const forms: Record<string, (word: string) => string[]> = { verb, noun, adjective, name: noun }
