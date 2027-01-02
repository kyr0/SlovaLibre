import type { Notes } from "../../types"

/** The English words under a Russian sentence, written by a language model that saw the whole sentence. */
export default {
  /**
   * What an ambiguous word usually means, also in chat, and what else it means in which lines. "a0" stands for all sentences
   * of the first words. A semicolon separates the meanings of a word that occurs twice in its line.
   */
  senses: {
    а: ["and", { oh: "teen-maths-l4", but: "home-teeth-l2 town-hair-l3 free-dog-l5 view-art-l1" }],
    на: ["on", { for: "station-l2 station-l3 teen-phone-l2 trip-holiday-l4 trip-hotel-l2 teen-money-l0 teen-money-l1 food-breakfast-l0 food-lunch-l0 trip-gate-l0 life-flat-l4 a0-places-25", to: "teen-dance-l0 trip-taxi-l0 food-courier-l4 food-courier-l5 free-sofa-l2 care-allergy-l1 trip-holiday-l1 life-late-l5 life-stress-l3 view-news-l2 view-mistake-l2", at: "trip-bus-l3 trip-metro-l2 trip-flight-l5 town-work-l5 teen-friends-l0 view-office-l4", "at;to": "trip-metro-l3", in: "home-clean-l4 kid-tired-l2 life-move-l3 view-park-l0 view-phones-l2", by: "free-park-l1 town-clothes-l3", under: "trip-hotel-l1", on: "life-flat-l0", of: "view-phones-l4" }],
    в: ["in", { to: "weather-l0 weather-l3 kid-toilet-l0 teen-privacy-l1 couple-date-l3 food-lunch-l2 free-park-l0 trip-bus-l0 town-post-l1 town-post-l2 trip-platform-l0 trip-holiday-l2 trip-checkin-l1 trip-gate-l0 view-office-l0 view-climate-l5 a0-places-30", into: "home-laundry-l3 home-tidy-l2 home-shower-l0 food-breakfast-l5 food-dishes-l4 trip-packing-l5", at: "teen-plans-l4 teen-game-l3 trip-boat-l1 free-guest-l2 care-appointment-l3 a0-time-29", on: "couple-date-l0 free-guest-l0 care-appointment-l1 trip-holiday-l0 teen-friends-l5 life-lost-l0 life-concert-l5 life-stress-l2 life-chores-l5", per: "life-flat-l2", about: "view-art-l1" }],
    во: ["in", { to: "kid-outside-l0" }],
    у: ["with", { by: "station-l4 free-dog-l2 care-clinic-l5", at: "teen-plans-l4 trip-taxi-l4 care-clinic-l2" }],
    давай: ["let’s", { sure: "teen-plans-l3 couple-date-l4 home-clean-l1 food-lunch-l1 free-piano-l1 trip-holiday-l3 kid-boundary-l5", "come on": "kid-tired-l3 food-dishes-l2", give: "kid-toilet-l5", okay: "teen-friends-l5" }],
    с: ["with", { from: "market-l4 food-checkout-l2 food-bill-l3 trip-platform-l0" }],
    со: ["with", { from: "trip-platform-l1", since: "care-doctor-l3" }],
    есть: ["there is", { "to eat": "kid-snack-l0 a0-can-1", is: "kid-dark-l2", "there is": "a0" }],
    что: ["what", { that: "kid-boundary-l3 life-interview-l1 life-noise-l1 life-habit-l4 life-concert-l2 life-chores-l1 view-office-l2 view-news-l0 view-mistake-l0 view-mistake-l4 view-park-l2 view-film-l0 view-risk-l4", no: "view-mistake-l1" }],
    ещё: ["more", { still: "kid-tired-l4 couple-late-l1 home-shower-l3 food-dinner-l2 food-bakery-l1 trip-bus-l4 trip-platform-l5 trip-flight-l4 a0-time-15 a0-time-18", yet: "trip-gate-l5 life-concert-l1", again: "food-bill-l5", else: "care-pharmacy-l3" }],
    пожалуйста: ["please", { "you’re welcome": "town-work-l5" }],
    хорошо: ["okay", { good: "basic-how-l1 basic-how-l2 basic-speak-l4 kid-school-l1 home-hands-l5 food-dinner-l5 town-hair-l4 a0 view-mistake-l4", well: "basic-polite-l4 couple-morning-l1 a0-hello-12" }],
    по: ["on", { for: "kid-comfort-l2 couple-affection-l2", on: "teen-dance-l2 teen-dance-l4 home-rubbish-l0 free-tv-l0", in: "teen-test-l1", by: "teen-test-l4 care-clinic-l0", at: "food-groceries-l5", "according to": "trip-tram-l3" }],
    за: ["behind", { by: "kid-toilet-l5 trip-metro-l5", for: "food-bill-l2 food-dishes-l5 teen-plans-l2 view-quit-l3", around: "town-repeat-l3 town-repeat-l4", over: "view-salary-l1" }],
    до: ["until", { to: "metro-l2 station-l1 kid-tired-l4 trip-boat-l3", before: "view-art-l3" }],
    к: ["to", { by: "kid-outside-l5 couple-listen-l5 free-weather-l5", with: "free-guest-l4" }],
    сколько: ["how much", { "how long": "trip-flight-l4 trip-boat-l2", "how many": "basic-age-l0 a0-numbers-10 food-table-l1 free-weather-l2", "however much": "view-quit-l2" }],
    она: ["she", { it: "home-bath-l4 free-guitar-l1 town-clothes-l2 trip-bag-l4 life-flat-l1" }],
    он: ["he", { it: "food-groceries-l5 free-dog-l2 free-dog-l5 trip-tram-l2 trip-tram-l4 trip-bag-l1 life-return-l1 life-return-l3" }],
    дома: ["at home", { home: "kid-tired-l4" }],
    раз: ["time"],
    учитель: ["teacher"],
    сестры: ["sister", { "my sister": "care-allergy-l5" }],
    люблю: ["I love", { "I like": "basic-like-l1 basic-like-l2 basic-like-l4" }],
    русский: ["Russian", { Russian: "basic-this-l4" }],
    правда: ["really", { truth: "a0", true: "view-office-l3" }],
    ничего: ["it’s okay", { nothing: "town-repeat-l1 view-climate-l2" }],
    её: ["it", { her: "kid-outside-l2" }],
    прямо: ["straight", { right: "kid-comfort-l4 food-breakfast-l5 life-late-l1" }],
    какое: ["what a", { how: "market-l1", what: "trip-hotel-l1 life-concert-l0" }],
    какая: ["what", { how: "kid-blocks-l5", which: "a0", what: "life-return-l0" }],
    номер: ["number", { room: "trip-hotel-l4" }],
    чего: ["what", { "of what": "kid-dark-l1" }],
    ванна: ["bathtub", { bath: "home-bath-l0" }],
    держите: ["hold", { "here you go": "food-bakery-l5" }],
    обещают: ["they promise", { "they predict": "free-weather-l5" }],
    держи: ["hold", { "here you go": "kid-snack-l5" }],
    сама: ["yourself", { myself: "kid-sorry-l5", itself: "life-report-l3" }],
    сам: ["yourself", { myself: "kid-sorry-l5" }],
    больше: ["more", { anymore: "kid-boundary-l1 life-noise-l5 view-climate-l0", bigger: "town-clothes-l3" }],
    машинку: ["toy car", { "washing machine": "home-laundry-l3" }],
    свободен: ["free"],
    же: ["then", { really: "free-sofa-l5", but: "life-chores-l1" }],
    ним: ["him", { it: "town-repeat-l5" }],
    просто: ["just"],
    всё: ["everything", { "that’s it": "home-wake-l5 a0-hello-23" }],
    убрать: ["to put away", { "to take off": "town-hair-l2" }],
    самый: ["the very"],
    очереди: ["turn"],
    задачу: ["problem"],
    напиши: ["write"],
    классное: ["great"],
    его: ["him", { it: "teen-privacy-l1 life-lost-l1 life-lost-l4 life-report-l1 life-return-l4 view-news-l3 view-news-l4 view-mistake-l3", his: "view-film-l3" }],
    дела: ["things", { chores: "life-chores-l3" }],
    сил: ["strength"],
    письмо: ["letter", { email: "town-work-l2" }],
    нет: ["no", { "no;there is no": "basic-family-l5", "there is no": "trip-bag-l0 trip-beach-l5", "not there": "couple-keys-l2", no: "a0", not: "a0-logic-1" }],
    вот: ["here is", { here: "kid-fall-l2 free-guitar-l3 free-piano-l5 care-dentist-l2 food-groceries-l5" }],
    можно: ["may I", { possible: "station-l3", "can one": "trip-sights-l2 a0-time-2 a0-shopping-0 a0-shopping-10 a0-shopping-12", "one can": "life-interview-l1" }],
    о: ["about", { oh: "hello-l4 free-radio-l2", about: "life-stress-l1 view-quit-l0" }],
    возьми: ["take"],
    ладно: ["all right", { okay: "home-wake-l3 couple-quiet-l4" }],
    нам: ["us"],
    один: ["one", { one: "a0-numbers-14" }],
    какой: ["which", { "what a": "trip-sights-l0" }],
    пока: ["bye", { "for now": "home-laundry-l1 care-dentist-l5", still: "free-piano-l2" }],
    твоя: ["your", { yours: "home-teeth-l1" }],
    знаю: ["I know", { "I know": "free-radio-l2" }],
    плохо: ["bad", { badly: "town-repeat-l0 life-stress-l0" }],
    было: ["there was", { "it was": "a0", was: "life-lost-l2" }],
    будет: ["there will be", { "will be": "a0 life-stress-l5" }],
    еду: ["I’m on my way", { "I’m going": "a0" }],
    идём: ["we’re going", { "let’s go": "a0" }],
    хочешь: ["would you like", { "you want": "a0-logic-3" }],
    выход: ["exit", { gate: "trip-gate-l1 trip-gate-l2" }],
    осторожно: ["carefully", { careful: "a0" }],
    идёт: ["goes", { goes: "trip-bus-l0" }],
    будешь: ["you will", { "would you like": "food-breakfast-l0 food-tea-l0" }],
    пойдёт: ["will go", { "will flow": "home-hands-l4" }],
    садится: ["sits down", { "is running low": "teen-phone-l3" }],
    звонил: ["called", { rang: "home-wake-l2" }],
    который: ["which", { which: "a0" }],
    поставлю: ["I’ll put", { "I’ll set": "teen-game-l5", "I’ll put on": "food-tea-l4" }],
    прогулка: ["walk", { ride: "trip-boat-l2" }],
    температура: ["temperature", { fever: "care-doctor-l4" }],
    играет: ["is playing", { "is playing": "life-noise-l0", plays: "view-climate-l3" }],
    может: ["maybe", { can: "life-noise-l4" }],
    принял: ["accepted", { made: "life-move-l1" }],
    месте: ["place", { place: "life-move-l3 view-park-l0" }],
    был: ["he was", { was: "life-concert-l2" }],
    была: ["she was", { was: "life-concert-l3" }],
    такого: ["such a thing", { "such a": "life-concert-l1" }],
    тебя: ["you", { you: "life-chores-l2" }],
    том: ["that", { that: "view-quit-l0" }],
    чтобы: ["in order to", { for: "view-office-l0", to: "view-quit-l0" }],
    вы: ["you", { you: "view-office-l5" }],
    учить: ["to learn", { teach: "view-phones-l3" }],
    их: ["them", { them: "view-phones-l3" }],
    одному: ["one", { "a single": "view-news-l1" }],
    стоит: ["costs", { "is worth": "view-news-l3" }],
    сразу: ["at once", { "right away": "view-mistake-l5" }],
    него: ["him", { him: "view-art-l3", it: "view-quit-l5" }],
    нашего: ["of our"],
    даже: ["even", { even: "view-park-l1" }],
    свободно: ["free", { fluently: "view-languages-l4" }],
    лучше: ["better", { rather: "life-return-l5" }],
    письма: ["letters", { emails: "life-stress-l3" }],
    ни: ["neither", { ever: "view-quit-l2" }],
  },
  /** Two words that mean something else together. */
  idioms: {
    "как раз": "just",
    "во сколько": "what time",
    "до свидания": "goodbye",
    "рядом с": "next to",
    "по очереди": "in turns",
    "как дела": "how are things",
    "за дело": "let’s get started",
    "по секрету": "in confidence",
    "потому что": "because",
    "на себя": "toward you",
    "от себя": "away from you",
    "было бы": "it would be",
    "хотел бы": "would like",
    "хотела бы": "would like",
    "могли бы": "could",
    "что такое": "what’s wrong",
    "что такое …": "what is",
    "ух ты": "wow",
    "хотя бы": "at least",
    "чуть не": "almost",
    "не надо": "no need",
    "у меня": "with me",
    "у тебя": "with you",
    "у вас": "with you",
    "у нас": "with us",
    "с вас": "from you",
    "к сожалению": "unfortunately",
    "всё время": "all the time",
    "всё равно": "all the same",
    "всё чаще": "more and more often",
    "скорее всего": "most likely",
    "больше всего": "most of all",
    "важнее всего": "most important",
    "то есть": "that is",
    "честно говоря": "to be honest",
    "в расчёте": "even",
    "как давно": "how long",
    "прежде чем": "before",
    "мог бы": "could",
    "большое спасибо": "many thanks",
    "мало что": "not much",
    "вот видишь": "you see",
    "почти нет": "hardly",
    "об этом": "about it",
    "карманные деньги": "allowance",
    "зубная щётка": "toothbrush",
    "посадочный талон": "boarding pass",
    "ручная кладь": "carry-on luggage",
    "багажную бирку": "baggage tag",
    "почтовый индекс": "postal code",
  },
  /**
   * Short words whose dictionary entries describe grammar instead of a meaning, or favour a rare one.
   * A vocabulary card comes first, so a row only shows for forms without a card.
   */
  everyday: `
в во|in, to
на|on, at
с со|with, from
к ко|to
о об обо|about
у|at, by
из|from, out of
от|from
до|until, to
за|behind, for
по|along, by
для|for
и|and
а|and, but
не|not
ни|neither, nor
ли|whether
бы|would
же|(emphasis)
меня мне мной|me
тебя тебе тобой|you
его|him, his
него|him
ему нему|him
им ним|them, him
ее нее|her
ей ней|her
нас нам нами|us
вас вам вами|you
их них|them, their
ими ними|them
себя себе собой|oneself
это|this, that
есть|there is, to eat
нет|no, there is no
день|day
дня|day
дней|days
лет|years
лета|summer, years
лето|summer
стал стала стали стало|became
дела|things, matters
прошел прошла прошло прошли|passed, went
ваш ваше|your
ваша ваши вашу|your
вашего|your
вашей ваших|your
вашем вашему вашим|your
наш наше|our
наша наши нашу|our
нашего|our
нашей наших|our
нашем нашему нашим|our
вся всю|all, whole
будут|will, will be
кого|whom
кому|to whom
чем чему|what
семью|family
раньше|earlier, before
разыграем разыграть|act out
разыгрываем разыгрывать|act out`,
} satisfies Notes
