import type { Notes } from "../../types"

/** The German words under an English sentence. The cards already name what a word can mean, and the translated line picks one of it. */
export default {
  senses: {
    fall: ["fallen", { Herbst: "view-salary-l5" }],
    going: ["gehen", { wird: "weather-l1", soll: "view-park-l0" }],
    walked: ["ging zu Fuß", { "ging Gassi": "free-dog-l0" }],
  },
  /** Two words that mean something else together. `…` at the end asks for a third one. */
  idioms: {
    "of course": "natürlich",
    "how much": "wie viel",
    "how many": "wie viele",
    "a lot": "viel",
    "a little": "ein bisschen",
    "a few": "ein paar",
    "at home": "zu Hause",
    "thank you": "danke",
    "to see": "sehen",
    "see you": "bis dann",
    "good morning": "guten Morgen",
    "good evening": "guten Abend",
    "good night": "gute Nacht",
    "excuse me": "Entschuldigung",
    "right now": "gerade jetzt",
    "all right": "na gut",
    "come on": "komm schon",
    "each other": "einander",
    "at least": "wenigstens",
    "as well": "auch",
    "have to": "müssen",
    "has to": "muss",
    "there is": "es gibt",
    "there are": "es gibt",
    "no one": "niemand",
    "at all": "überhaupt",
    "let me": "lass mich",
    "what about": "was ist mit",
    "how about": "wie wäre es mit",
    "too much": "zu viel",
    "so much": "so viel",
    "next to": "neben",
    "pick up": "einsammeln, abholen",
    "turn off": "ausschalten",
    "zip code": "Postleitzahl",
    "years old": "Jahre alt",
  },
  /** Short words that a dictionary explains badly. */
  everyday: `
a an|ein, eine
the|der, die, das
am|bin
is|ist
are|bist, sind
i'm|ich bin
you're|du bist, Sie sind
he's|er ist
she's|sie ist
it's|es ist
we're|wir sind
they're|sie sind
that's|das ist
do does|tun; in Fragen ein Hilfsverb
don't doesn't|nicht
did|tat; in Fragen ein Hilfsverb
didn't|nicht (früher)
can|können
can't|nicht können
will|werden
won't|wird nicht, werden nicht
i'll|ich werde
i've|ich habe
to|zu, nach
of|von
in|in
on|auf, an
at|an, um, bei
for|für, seit
from|von, aus
with|mit
about|über, ungefähr
by|von, bis, neben
and|und
or|oder
but|aber
not|nicht
i|ich
he|er
she|sie
it|es
we|wir
they|sie
me|mich, mir
him|ihn, ihm
her|sie, ihr
us|uns
them|sie, ihnen
my|mein
your|dein, Ihr
his|sein
our|unser
their|ihr
this|dieser, das hier
that|das da, dass
what|was
who|wer
where|wo, wohin
when|wann, als
why|warum
how|wie
if|wenn, ob
so|so, deshalb
just|nur, gerade
be|sein
was were|war, waren
have|haben
has|hat
had|hatte
would|würde
let's|lass uns
`,
} satisfies Notes
