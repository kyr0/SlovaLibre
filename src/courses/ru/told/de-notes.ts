import type { Notes } from "../../types"

/** The German words under a Russian sentence, written by a language model that saw the whole sentence. */
export default {
  /**
   * What an ambiguous word usually means, also in chat, and what else it means in which lines. "a0" stands for all sentences
   * of the first words. A semicolon separates the meanings of a word that occurs twice in its line.
   */
  senses: {
    а: ["und", { ach: "teen-maths-l4", aber: "home-teeth-l2 town-hair-l3 free-dog-l5", sondern: "view-art-l1" }],
    на: ["auf", { für: "station-l2 station-l3 teen-phone-l2 trip-holiday-l4 trip-hotel-l2 life-flat-l4", auf: "teen-money-l0 teen-money-l1 free-sofa-l2 trip-hotel-l1 kid-tired-l2 teen-friends-l0 life-stress-l3 view-news-l2 view-mistake-l2", gegen: "care-allergy-l1", zu: "food-breakfast-l0 food-lunch-l0 trip-gate-l0 teen-dance-l0 trip-taxi-l0 view-phones-l4", an: "trip-bus-l3 trip-metro-l2 trip-flight-l5 trip-holiday-l1 life-move-l3 view-park-l0", "an;in": "trip-metro-l3", in: "home-clean-l4 food-courier-l4 food-courier-l5 trip-hotel-l4 trip-hotel-l5 life-late-l5 life-flat-l0 view-office-l4 view-phones-l2", mit: "free-park-l1", um: "town-clothes-l3", bei: "town-work-l5" }],
    в: ["in", { in: "weather-l0 weather-l3 kid-toilet-l0 teen-privacy-l1 couple-date-l3 food-lunch-l2 free-park-l0 trip-bus-l0 town-post-l1 home-laundry-l3 home-tidy-l2 home-shower-l0 food-breakfast-l5 food-dishes-l4 trip-packing-l5 trip-holiday-l0 view-office-l0", nach: "town-post-l2 trip-platform-l0 trip-holiday-l2 trip-checkin-l1 trip-gate-l0 view-climate-l5", um: "teen-plans-l4 teen-game-l3 trip-boat-l1 free-guest-l2 care-appointment-l3 view-art-l1", an: "couple-date-l0 free-guest-l0 care-appointment-l1", beim: "teen-friends-l5 life-lost-l0 life-concert-l5", pro: "life-flat-l2", am: "life-stress-l2 life-chores-l5" }],
    во: ["in", { in: "kid-outside-l0" }],
    у: ["bei", { an: "station-l4 free-dog-l2 care-clinic-l5 teen-plans-l4 trip-taxi-l4", bei: "care-clinic-l2" }],
    давай: ["lass uns", { gerne: "teen-plans-l3 couple-date-l4 home-clean-l1 food-lunch-l1 free-piano-l1 trip-holiday-l3", komm: "kid-tired-l3 food-dishes-l2", gib: "kid-toilet-l5", klar: "kid-boundary-l5", gut: "teen-friends-l5" }],
    с: ["mit", { von: "market-l4 food-checkout-l2 food-bill-l3 trip-platform-l0" }],
    со: ["mit", { von: "trip-platform-l1", seit: "care-doctor-l3" }],
    есть: ["es gibt", { essen: "kid-snack-l0 a0-can-1", ist: "kid-dark-l2", "es gibt": "a0" }],
    что: ["was", { dass: "kid-boundary-l3 life-interview-l1 life-noise-l1 life-habit-l4 life-concert-l2 life-chores-l1 view-office-l2 view-news-l0 view-mistake-l0 view-mistake-l4 view-park-l2 view-film-l0 view-risk-l4", nein: "view-mistake-l1" }],
    ещё: ["noch", { noch: "kid-tired-l4 couple-late-l1 home-shower-l3 food-dinner-l2 food-bakery-l1 trip-bus-l4 trip-platform-l5 trip-flight-l4 trip-gate-l5 care-pharmacy-l3 life-concert-l1", wieder: "food-bill-l5" }],
    пожалуйста: ["bitte", { "gern geschehen": "town-work-l5" }],
    хорошо: ["gut", { gut: "kid-school-l1 couple-morning-l1 home-hands-l5 food-dinner-l5 a0 a0-hello-12 view-mistake-l4" }],
    по: ["nach", { nach: "kid-comfort-l2 couple-affection-l2 teen-test-l4 care-clinic-l0", an: "teen-dance-l2 teen-dance-l4", in: "teen-test-l1", auf: "home-rubbish-l0", mit: "food-groceries-l5", im: "free-tv-l0", laut: "trip-tram-l3" }],
    за: ["hinter", { an: "kid-toilet-l5 trip-metro-l5", für: "food-bill-l2 food-dishes-l5 view-quit-l3", um: "town-repeat-l3 town-repeat-l4", holen: "teen-plans-l2", in: "view-salary-l1" }],
    до: ["bis", { bis: "metro-l2 station-l1 kid-tired-l4 trip-boat-l3", vor: "view-art-l3" }],
    к: ["zu", { bis: "kid-outside-l5", um: "couple-listen-l5", gegen: "free-weather-l5", zu: "free-guest-l4" }],
    сколько: ["wie viel", { "wie lange": "trip-flight-l4 trip-boat-l2", "wie viele": "food-table-l1", "wie viel": "free-weather-l2", "wie sehr": "view-quit-l2" }],
    она: ["sie", { sie: "home-bath-l4 free-guitar-l1 life-flat-l1", es: "town-clothes-l2", er: "trip-bag-l4" }],
    он: ["er", { er: "food-groceries-l5 free-dog-l5 trip-bag-l1 life-return-l1 life-return-l3", sie: "free-dog-l2 trip-tram-l2 trip-tram-l4" }],
    дома: ["zu Hause", { Haus: "kid-tired-l4" }],
    раз: ["Mal"],
    учитель: ["Lehrer"],
    сестры: ["Schwester", { "meiner Schwester": "care-allergy-l5" }],
    люблю: ["ich liebe", { "ich mag": "basic-like-l1 basic-like-l2 basic-like-l4" }],
    русский: ["Russisch", { Russe: "basic-this-l4" }],
    правда: ["wirklich", { Wahrheit: "a0", wahr: "view-office-l3" }],
    ничего: ["schon gut", { nichts: "town-repeat-l1 view-climate-l2" }],
    её: ["sie", { ihr: "kid-outside-l2", es: "home-laundry-l3 care-clinic-l3" }],
    прямо: ["geradeaus", { gleich: "kid-comfort-l4", direkt: "food-breakfast-l5", mitten: "life-late-l1" }],
    какое: ["was für ein", { wie: "market-l1", welchen: "trip-hotel-l1" }],
    какая: ["was für eine", { wie: "kid-blocks-l5", welche: "a0", welches: "life-return-l0" }],
    номер: ["Nummer", { Zimmer: "trip-hotel-l4" }],
    чего: ["was", { wovor: "kid-dark-l1" }],
    ванна: ["Badewanne", { Bad: "home-bath-l0" }],
    держите: ["halten Sie", { "hier bitte": "food-bakery-l5" }],
    обещают: ["sie versprechen", { "sie sagen voraus": "free-weather-l5" }],
    держи: ["halte", { "hier bitte": "kid-snack-l5" }],
    сама: ["selbst", { selbst: "kid-sorry-l5 life-report-l3" }],
    сам: ["selbst", { selbst: "kid-sorry-l5" }],
    больше: ["mehr", { mehr: "kid-boundary-l1 life-noise-l5 view-climate-l0", größer: "town-clothes-l3" }],
    машинку: ["Spielzeugauto", { Waschmaschine: "home-laundry-l3" }],
    свободен: ["frei"],
    же: ["denn", { doch: "free-sofa-l5 life-chores-l1" }],
    ним: ["ihm", { ihm: "town-repeat-l5" }],
    просто: ["einfach"],
    всё: ["alles", { "das war’s": "home-wake-l5" }],
    убрать: ["wegräumen", { wegnehmen: "town-hair-l2" }],
    самый: ["ganz"],
    очереди: ["Reihe"],
    задачу: ["Aufgabe"],
    напиши: ["schreib"],
    классное: ["toll"],
    его: ["ihn", { es: "teen-privacy-l1", ihn: "life-lost-l1 life-lost-l4 life-report-l1 life-return-l4", sie: "view-news-l3 view-news-l4 view-mistake-l3", ihre: "view-film-l3" }],
    дела: ["Dinge", { Hausarbeit: "life-chores-l3" }],
    сил: ["Kraft"],
    письмо: ["Brief", { "E-Mail": "town-work-l2" }],
    нет: ["nein", { "nein;gibt es nicht": "basic-family-l5", "gibt es nicht": "trip-bag-l0 trip-beach-l5", "nicht da": "couple-keys-l2", nein: "a0", nicht: "a0-logic-1" }],
    вот: ["hier ist", { hier: "kid-fall-l2 free-guitar-l3 free-piano-l5 care-dentist-l2 food-groceries-l5" }],
    можно: ["darf ich", { möglich: "station-l3", "kann man": "trip-sights-l2 a0-time-2 a0-shopping-0 a0-shopping-10 a0-shopping-12 life-interview-l1" }],
    о: ["über", { oh: "hello-l4 free-radio-l2", an: "life-stress-l1 view-quit-l0" }],
    возьми: ["nimm"],
    ладно: ["na gut", { okay: "home-wake-l3 couple-quiet-l4" }],
    нам: ["uns"],
    один: ["ein", { einer: "a0-numbers-14" }],
    какой: ["welcher", { "was für eine": "trip-sights-l0" }],
    пока: ["tschüss", { "erst mal": "home-laundry-l1 care-dentist-l5", noch: "free-piano-l2" }],
    твоя: ["deine", { deine: "home-teeth-l1" }],
    знаю: ["ich weiß", { "ich kenne": "free-radio-l2" }],
    плохо: ["schlecht", { schlecht: "town-repeat-l0 life-stress-l0" }],
    было: ["es gab", { "es war": "a0", war: "life-lost-l2" }],
    будет: ["es wird geben", { wird: "a0 life-stress-l5" }],
    еду: ["ich bin unterwegs", { "ich fahre": "a0" }],
    идём: ["wir gehen", { "gehen wir": "a0" }],
    хочешь: ["möchtest du", { "du möchtest": "a0-logic-3" }],
    выход: ["Ausgang", { Gate: "trip-gate-l1 trip-gate-l2" }],
    осторожно: ["vorsichtig", { Vorsicht: "a0" }],
    идёт: ["geht", { fährt: "trip-bus-l0" }],
    будешь: ["du wirst", { "möchtest du": "food-breakfast-l0 food-tea-l0" }],
    пойдёт: ["wird gehen", { "wird fließen": "home-hands-l4" }],
    садится: ["setzt sich", { "wird leer": "teen-phone-l3" }],
    звонил: ["hat angerufen", { "hat geklingelt": "home-wake-l2" }],
    который: ["welcher", { welche: "a0" }],
    поставлю: ["ich stelle hin", { "ich stelle ein": "teen-game-l5", "ich stelle an": "food-tea-l4" }],
    прогулка: ["Spaziergang", { Fahrt: "trip-boat-l2" }],
    температура: ["Temperatur", { Fieber: "care-doctor-l4" }],
    играет: ["spielt", { läuft: "life-noise-l0", spielt: "view-climate-l3" }],
    может: ["vielleicht", { kann: "life-noise-l4" }],
    принял: ["nahm an", { getroffen: "life-move-l1" }],
    месте: ["Ort", { Stelle: "life-move-l3 view-park-l0" }],
    был: ["er war", { war: "life-concert-l2" }],
    была: ["sie war", { war: "life-concert-l3" }],
    такого: ["so etwas", { "so eine": "life-concert-l1" }],
    тебя: ["dich", { du: "life-chores-l2" }],
    том: ["dem", { das: "view-quit-l0" }],
    чтобы: ["um zu", { dass: "view-office-l0", zu: "view-quit-l0" }],
    вы: ["Sie", { ihr: "view-office-l5" }],
    учить: ["lernen", { beibringen: "view-phones-l3" }],
    их: ["sie", { ihnen: "view-phones-l3" }],
    одному: ["einem", { einer: "view-news-l1" }],
    стоит: ["kostet", { "lohnt sich": "view-news-l3" }],
    сразу: ["sofort", { gleich: "view-mistake-l5" }],
    него: ["ihn", { ihm: "view-art-l3 view-quit-l5" }],
    нашего: ["unserer", { unseres: "view-park-l0" }],
    даже: ["sogar", { einmal: "view-park-l1" }],
    свободно: ["frei", { fließend: "view-languages-l4" }],
    лучше: ["besser", { lieber: "kid-boundary-l4 teen-privacy-l2 free-park-l2 town-clothes-l4 life-return-l5" }],
    письма: ["Briefe", { "E-Mails": "life-stress-l3" }],
  },
  /** Two words that mean something else together. */
  idioms: {
    "как раз": "gerade",
    "во сколько": "um wie viel Uhr",
    "до свидания": "auf Wiedersehen",
    "рядом с": "neben",
    "по очереди": "abwechselnd",
    "как дела": "wie geht’s",
    "за дело": "los geht’s",
    "по секрету": "im Vertrauen",
    "потому что": "weil",
    "на себя": "zu sich hin",
    "от себя": "von sich weg",
    "было бы": "es wäre",
    "хотел бы": "möchte gern",
    "хотела бы": "möchte gern",
    "могли бы": "könnten",
    "что такое": "was ist los",
    "что такое …": "was ist",
    "ух ты": "wow",
    "хотя бы": "wenigstens",
    "чуть не": "beinahe",
    "не надо": "nicht nötig",
    "у меня": "bei mir",
    "у тебя": "bei dir",
    "у вас": "bei Ihnen",
    "у нас": "bei uns",
    "с вас": "von Ihnen",
    "к сожалению": "leider",
    "всё время": "ständig",
    "всё равно": "trotzdem",
    "всё чаще": "immer öfter",
    "скорее всего": "höchstwahrscheinlich",
    "больше всего": "am meisten",
    "важнее всего": "am wichtigsten",
    "то есть": "das heißt",
    "честно говоря": "ehrlich gesagt",
    "в расчёте": "quitt",
    "как давно": "seit wann",
    "прежде чем": "bevor",
    "мог бы": "könnte",
    "большое спасибо": "vielen Dank",
    "мало что": "wenig",
    "вот видишь": "siehst du",
    "почти нет": "kaum",
    "об этом": "darüber",
    "карманные деньги": "Taschengeld",
    "зубная щётка": "Zahnbürste",
    "посадочный талон": "Bordkarte",
    "ручная кладь": "Handgepäck",
    "багажную бирку": "Gepäckanhänger",
    "почтовый индекс": "Postleitzahl",
  },
  /**
   * Short words whose dictionary entries describe grammar instead of a meaning, or favour a rare one.
   * A vocabulary card comes first, so a row only shows for forms without a card.
   */
  everyday: `
в во|in, nach
на|auf, an
с со|mit, von
к ко|zu
о об обо|über
у|bei
из|aus
от|von
до|bis
за|hinter, für
по|entlang, nach
для|für
и|und
а|und, aber
не|nicht
ни|weder, noch
ли|ob
бы|würde
же|doch, denn
меня мне мной|mich, mir
тебя тебе тобой|dich, dir
его|ihn, sein
него|ihn
ему нему|ihm
им ним|ihnen, ihm
ее нее|sie, ihr
ей ней|ihr
нас нам нами|uns
вас вам вами|euch, Sie
их них|sie, ihr
ими ними|ihnen
себя себе собой|sich
это|das
есть|es gibt, essen
нет|nein, kein
день|Tag
дня|Tages
дней|Tage
лет|Jahre
лета|Sommers, Jahre
лето|Sommer
стал стала стали стало|wurde
дела|Dinge, Sachen
прошел прошла прошло прошли|verging, verlief
ваш ваше|Ihr
ваша ваши вашу|Ihre
вашего|Ihres
вашей ваших|Ihrer
вашем вашему вашим|Ihrem
наш наше|unser
наша наши нашу|unsere
нашего|unseres
нашей наших|unserer
нашем нашему нашим|unserem
вся всю|ganze
будут|werden
кого|wen
кому|wem
чем чему|was
семью|Familie
раньше|früher
разыграем разыграть|durchspielen
разыгрываем разыгрывать|durchspielen`,
} satisfies Notes
