import type { Notes } from "../../types"

/** The Russian words under an English sentence. The cards already name what a word can mean, and the translated line picks one of it. */
export default {
  senses: {
    board: ["доска", { садиться: "trip-gate-l0" }],
    car: ["машина", { вагон: "trip-platform-l2" }],
    change: ["менять", { сдача: "food-checkout-l4 food-bill-l4", пересесть: "trip-metro-l1", изменит: "view-climate-l1" }],
    character: ["характер", { герой: "view-film-l2" }],
    check: ["счёт", { проверять: "view-news-l5" }],
    fall: ["падать", { осень: "view-salary-l5" }],
    floor: ["пол", { этаж: "food-courier-l4 trip-hotel-l4 trip-hotel-l5 life-flat-l0" }],
    going: ["идти", { собирается: "weather-l1", собираются: "view-park-l0" }],
    hurt: ["болеть", { болит: "kid-fall-l1 care-cold-l2 care-doctor-l2", задело: "view-mistake-l5" }],
    key: ["ключ", { клавиша: "free-piano-l4 free-piano-l5" }],
    left: ["налево", { слева: "home-hands-l2 free-tv-l3 care-dentist-l2", осталось: "home-shower-l3", оставил: "life-lost-l1" }],
    like: ["нравиться", { как: "free-weather-l0 life-concert-l1 view-climate-l2 view-art-l2 view-park-l5" }],
    look: ["смотри", { выглядишь: "a0-describing-4", посмотреть: "kid-fall-l3 care-dentist-l5" }],
    pack: ["пачка", { собрать: "trip-packing-l3" }],
    right: ["справа", { направо: "metro-l3", прав: "life-chores-l3", прямо: "kid-blocks-l4 food-breakfast-l5 life-late-l1" }],
    saved: ["сохранил", { сохранила: "life-report-l3", спас: "life-report-l4" }],
    show: ["показать", { сериал: "free-tv-l1" }],
    still: ["ещё", { "без газа": "food-restaurant-l5 trip-flight-l1 trip-flight-l2", "всё-таки": "life-move-l3" }],
    turn: ["повернуть", { выключить: "couple-quiet-l3", "сделать погромче": "free-radio-l4", "сделать потише": "life-noise-l3", очередь: "food-dishes-l1" }],
  },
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
    "you're welcome": "не за что",
    "to see": "видеть",
    "see you": "увидимся",
    "good morning": "доброе утро",
    "good evening": "добрый вечер",
    "good night": "спокойной ночи",
    "excuse me": "извините",
    "right now": "прямо сейчас",
    "right away": "сразу",
    "right here": "прямо здесь",
    "all right": "хорошо",
    "come on": "давай",
    "each other": "друг друга",
    "at least": "хотя бы",
    "as well": "тоже",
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
    "pick up": "собрать, забрать",
    "turn on": "включить",
    "turn off": "выключить",
    "show up": "прийти",
    "look for": "искать",
    "in writing": "письменно",
    "zip code": "почтовый индекс",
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
do does|делать; вспомогательный глагол
don't doesn't|не
did|делал; вспомогательный глагол прошедшего времени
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
