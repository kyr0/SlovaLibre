const questionWord = "(?<![\\p{L}-])(?:кто|кого|кому|кем|ком|что|чего|чему|чем|чём|где|куда|откуда|когда|почему|зачем|как|какой|какая|какое|какие|каким|какую|каких|какого|какому|каком|который|которая|которое|которые|сколько|чей|чья|чьё|чьи)(?![\\p{L}-])"
const preposition = "(?:(?:в|во|на|с|со|о|об|к|у|от|до|из|за|для|по) )?"
/**
 * A call, an answer or a greeting before the question itself: "Пап, где мыло?". In "Знаешь, где мыло?" the first word
 * asks. So its last part may only be one word, and none that looks like a verb of this kind.
 */
const opening = new RegExp(
  `^((?:[^?]*, )?(?:(?:добр\\p{L}+|с) )?(?!\\p{L}*(?:шь|шься|л|ла|ли|наете|мните|идите|ышите|маете|ется|ится),)\\p{L}+), (${preposition}${questionWord}[^]*)$|^([^?]*?), (а (?:[^,?]* )?${questionWord}[^]*)$`,
  "iu",
)
// The voice knows a question word at the start, also after "а". "Как" in the middle often compares: "такой же как ты".
const inside = new RegExp(`(?<=\\p{L} )(?<!^(?:а|и|но) )(?!как )${questionWord}`, "iu")
const choice = /(?<![\p{L}-])\p{L}[\p{L}\u0301-]*(?= или )/iu

/**
 * Help the voice with the melody of questions. It takes a question for one with "yes" or "no" unless the question word
 * comes first, and then it raises the last word. So the question starts a sentence of its own. Where the question word
 * or a choice stands inside, "^" says which word the question is about, and the voice leaves the last one alone.
 */
export const asked = (text: string) =>
  text.replace(/(?<=^|\s)[^\s.!?…][^.!?…]*\?/gu, (sentence) => {
    const [, call, question, answer, back] = opening.exec(sentence) ?? []
    const [front, rest] = [call ?? answer, question ?? back ?? sentence]
    const marked = rest.replace(inside.test(rest) ? inside : choice, "^$&")
    return front ? `${front}. ${marked[0].toUpperCase()}${marked.slice(1)}` : marked
  })
