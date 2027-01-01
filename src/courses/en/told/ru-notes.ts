import type { Notes } from "../../types"

/** The Russian words under an English sentence. The cards already name what a word can mean, and the translated line picks one of it. */
export default {
  senses: {},
  /** Two words that mean something else together. `…` at the end asks for a third one. */
  idioms: {
    "of course": "конечно",
    "how much": "сколько",
    "how many": "сколько",
    "a lot": "много",
    "a little": "немного",
    "a few": "несколько",
    "at home": "дома",
    "thank you": "спасибо",
    "see you": "увидимся",
    "good morning": "доброе утро",
    "good evening": "добрый вечер",
    "good night": "спокойной ночи",
    "excuse me": "извините",
    "right now": "прямо сейчас",
    "all right": "хорошо",
    "come on": "давай",
    "each other": "друг друга",
    "at least": "хотя бы",
    "as well": "тоже",
    "going to": "собираться",
    "have to": "должен, нужно",
    "has to": "должен, нужно",
    "there is": "есть",
    "there are": "есть",
    "no one": "никто",
    "at all": "совсем",
    "let me": "дай мне",
    "what about": "как насчёт",
    "how about": "как насчёт",
    "too much": "слишком много",
    "so much": "так много",
    "next to": "рядом с",
    "pick up": "забрать",
    "years old": "лет",
  },
  /** Short words that a dictionary explains badly. */
  everyday: `
a an|неопределённый артикль
the|определённый артикль
am is are|есть (глагол-связка)
i'm|я
you're|ты, вы
he's|он
she's|она
it's|это
we're|мы
they're|они
that's|это
do does|вспомогательный глагол
don't doesn't|не
did|вспомогательный глагол прошедшего времени
didn't|не (в прошлом)
can|мочь
can't|не мочь
will|будет
won't|не будет
i'll|я (в будущем)
i've|я (уже)
to|к, в
of|от, из
in|в
on|на
at|у, в
for|для, за
from|из, от
with|с
about|о, около
by|у, на
and|и
or|или
but|но
not|не
i|я
you|ты, вы
he|он
she|она
it|это, оно
we|мы
they|они
me|меня, мне
him|его, ему
her|её, ей
us|нас, нам
them|их, им
my|мой
your|твой, ваш
his|его
our|наш
their|их
this|это, этот
that|то, что
what|что, какой
who|кто
where|где, куда
when|когда
why|почему
how|как
if|если
so|так, поэтому
just|просто, только
be|быть
was were|был, были
have has|иметь
had|имел
would|бы
let's|давай
`,
} satisfies Notes
