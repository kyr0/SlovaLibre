import {
  board, check, choose, draw, fill, firstLetter, forms, hunt, match, matchPictures, order, pictureGaps, read, rule, say, sort, story, truth, whichWord, write,
  type Sheet, tracing,
} from "../../../exercises/sheet"
import { strokes } from "../../latin"

const trace = tracing(strokes)

/** The alphabet in small steps: first the letters that Russian knows, then the misleading ones, then the new ones and their combinations. */
export const letterSheets: Sheet[] = [
  {
    id: "abc-01", title: say("Старые знакомые: *A E K M O T*"), cover: "Tomate", tone: "orange",
    tasks: [
      rule({
        title: say("Эти шесть букв ты уже знаешь"),
        text: say("*A, E, K, M, O* и *T* выглядят как русские и звучат почти так же. Только *E* читается как э, а не как е. В конце слова она звучит коротко и неясно."),
        examples: ["Tomate", "Tee"],
      }),
      trace(["A a", "E e", "K k", "M m", "O o", "T t", "Oma", "Tee", "Tomate"]),
      pictureGaps(["{K}atze", "{A}pfel", "{M}aus", "{T}omate", "{E}nte", "{O}hr"]),
    ],
  },
  {
    id: "abc-02", title: say("Ложные друзья: *B C H P*"), cover: "Hund", tone: "orange",
    tasks: [
      match([["B", say("б, как в слове «банан»")], ["C", say("к, как в слове «кот»")], ["H", say("лёгкий выдох, как будто греешь руки")], ["P", say("п, как в слове «папа»")]], {
        how: say("Эти буквы похожи на русские, но звучат иначе. Соедини букву и звук."),
        extra: [say("в, как в слове «вода»"), say("р, как в слове «рыба»")],
      }),
      trace(["B b", "C c", "H h", "P p", "Bett", "Papa"]),
      pictureGaps(["{B}anane", "{H}und", "{P}ilz", "{C}omputer", "{H}aus", "{B}uch"], { extra: ["M"] }),
    ],
  },
  {
    id: "abc-03", title: say("Буквы с сюрпризом: *U X Y*"), cover: "Taxi", tone: "orange",
    tasks: [
      rule({
        title: say("Три буквы с секретом"),
        text: say("*U* это у, а *X* это кс. *Y* чаще всего звучит как *ü*, почти как ю в слове «тюль». Но в *Handy* это и, а в *Yoga* это й."),
        examples: ["Uhu", "Taxi", "Pyramide"],
      }),
      trace(["U u", "X x", "Y y", "Auto", "Box", "Taxi"]),
      truth([
        [say("*X* звучит как х в слове «хлеб»."), false],
        [say("В слове *Handy* буква *y* звучит как у."), false],
        [say("В слове *Yoga* буква *y* звучит как й."), true],
      ]),
      pictureGaps(["Ta{x}i", "{U}hr", "Hand{y}", "Bo{x}", "A{u}to", "P{y}ramide"], { extra: ["o"] }),
    ],
  },
  {
    id: "abc-04", title: say("Ты уже читаешь"), cover: "Auto", tone: "orange",
    tasks: [
      matchPictures(["Auto", "Tomate", "Uhu", "Bett", "Tee"]),
      pictureGaps(["{To}{ma}{te}", "{Au}{to}", "{Com}{pu}{ter}", "{O}{ma}"], { how: say("Собери слова из слогов."), size: "sm" }),
      choose([
        ["Text", say("+текст"), say("такси"), say("тесто")],
        ["Automat", say("автомобиль"), say("+автомат"), say("автор")],
        ["Theater", say("тетрадь"), say("телефон"), say("+театр")],
        ["Kasse", say("каска"), say("+касса"), say("каша")],
      ], say("Прочитай слово вслух. Что оно значит?")),
    ],
  },
  {
    id: "abc-05", title: say("Новые буквы: *D F G L N*"), cover: "Lampe", tone: "rose",
    tasks: [
      rule({
        title: say("Новый вид, знакомый звук"),
        text: say("Звуки ты знаешь: *D* это д, *F* это ф, *G* это г, *L* это л, *N* это н. Только *L* звучит мягче, чем в слове «лампа»."),
        examples: ["Lampe", "Delfin"],
      }),
      trace(["D d", "F f", "G g", "L l", "N n", "Mond"]),
      pictureGaps(["{L}öffel", "{G}abel", "{F}isch", "{N}ase", "{D}ach", "{G}eld"], { extra: ["K"] }),
    ],
  },
  {
    id: "abc-06", title: say("Не перепутай: *I J S Z*"), cover: "Sonne", tone: "rose",
    tasks: [
      match([["I", say("и, как в слове «игра»")], ["J", say("й, как в слове «йогурт»")], ["S", say("з, как в слове «зонт», если дальше гласная")], ["Z", say("ц, как в слове «цирк»")]], {
        how: say("Соедини букву и звук."),
        extra: [say("ж, как в слове «жук»")],
      }),
      trace(["I i", "J j", "S s", "Z z", "Insel", "Zug"]),
      firstLetter(["sieben: Z S C", "zwei: S Z T", "ja: I Y J"]),
      pictureGaps(["{S}onne", "{I}gel", "{Z}ebra"], { extra: ["G"] }),
    ],
  },
  {
    id: "abc-07", title: say("Последние четыре: *Q R V W*"), cover: "Vogel", tone: "rose",
    tasks: [
      truth([
        [say("*W* звучит как в в слове «вода»."), true],
        [say("*Q* всегда стоит вместе с *u*."), true],
        [say("*Qu* читается как ку."), false],
        [say("*R* произносят в горле, а не кончиком языка."), true],
      ]),
      trace(["Q q", "R r", "V v", "W w", "Vater", "Wolf"]),
      pictureGaps(["{Q}ualle", "{R}egen", "{V}ogel", "{W}olke", "{V}ase", "{R}ose"], { extra: ["F"] }),
      choose([
        ["Vogel", say("+ф"), say("в")],
        ["Vase", say("ф"), say("+в")],
        ["vier", say("+ф"), say("в")],
        ["Wasser", say("ф"), say("+в")],
        ["Vater", say("+ф"), say("в")],
      ], say("*V* в немецких словах звучит как ф, а в иностранных чаще как в. Какой звук в начале слова?")),
    ],
  },
  {
    id: "abc-08", title: say("Две точки: *Ä Ö Ü*"), cover: "Löwe", tone: "rose",
    tasks: [
      rule({
        title: say("Точки меняют звук и смысл"),
        text: say("*Ä* звучит как э. Для *ö* скажи э и округли губы, для *ü* скажи и и округли губы. Точки пропускать нельзя, получится другое слово."),
        examples: ["schon", "schön"],
      }),
      trace(["Ä ä", "Ö ö", "Ü ü", "Bär", "Öl", "Tür"]),
      pictureGaps(["B{ä}r", "L{ö}we", "T{ü}r", "K{ä}se", "M{ö}we", "Gem{ü}se"], { extra: ["u"] }),
      choose([
        [{ heard: "Apfel" }, "+Apfel", "Äpfel"],
        [{ heard: "schön" }, "schon", "+schön"],
        [{ heard: "Brüder" }, "Bruder", "+Brüder"],
        [{ heard: "Ofen" }, "+Ofen", "Öfen"],
      ], say("Послушай. Есть в слове точки или нет?")),
    ],
  },
  {
    id: "abc-09", title: say("Только в немецком: *ß*"), cover: "Fuß", tone: "rose",
    tasks: [
      rule({
        title: say("Буква *ß* называется эсце́т"),
        text: say("*ß* звучит как с и никогда не стоит в начале слова. Перед *ß* гласная долгая, перед *ss* короткая."),
        examples: ["Fuß", "Nuss"],
      }),
      trace(["ß ß", "Fuß", "heiß"]),
      sort([[say("долгая гласная"), ["Fuß", "Straße", "groß", "Soße"]], [say("короткая гласная"), ["Nuss", "Wasser", "Klasse", "Kuss"]]], { how: say("Прочитай слова вслух и разложи их по столбикам.") }),
      whichWord(["Straße: Strasse Straße", "Wasser: Wasser Waßer", "Fußball: Fußball Fussball", "Nuss: Nuß Nuss", "heiß: heiss heiß", "Schlüssel: Schlüssel Schlüßel"], say("Как пишется слово?")),
    ],
  },
  {
    id: "abc-10", title: say("Большие и маленькие"), cover: "Brot", tone: "violet",
    tasks: [
      match([["A", "a"], ["B", "b"], ["D", "d"], ["G", "g"], ["H", "h"], ["R", "r"]], { how: say("Соедини большую букву с маленькой."), variant: "across" }),
      forms(["E – {e}", "F – {f}", "L – {l}", "N – {n}", "Q – {q}", "T – {t}", "I – {i}", "J – {j}", "Ä – {ä}"], { how: say("Напиши маленькую букву."), columns: 3, exact: true }),
      match([["HUND", "Hund"], ["HAND", "Hand"], ["MUND", "Mund"], ["MOND", "Mond"], ["BROT", "Brot"], ["BOOT", "Boot"]], { how: say("Найди то же самое слово. Смотри внимательно на каждую букву."), variant: "across" }),
    ],
  },
  {
    id: "abc-11", title: say("От *A* до *Z*"), cover: "Buch", tone: "violet",
    tasks: [
      story("A B {C} D E {F} G H {I} J {K} L M {N} O {P} Q R {S} T U {V} W X {Y} Z", { how: say("Какие буквы пропущены?"), size: "end" }),
      rule({
        title: say("Как называются буквы"),
        text: say("В алфавите 26 букв, а ещё есть *ä, ö, ü* и *ß*. Названия многих букв понятны сразу: *a, be, ce*. А эти лучше запомнить, чтобы диктовать своё имя по буквам."),
        table: { head: ["J", "V", "W", "Y", "Z", "ß"], rows: [[say("йот"), say("фау"), say("вэ"), say("ю́псилон"), say("цэт"), say("эсце́т")]] },
      }),
      order(["Apfel", "Buch", "Fisch", "Hund", "Maus", "Sonne"], say("Расставь слова по алфавиту.")),
      choose([
        [say("после *G*"), "+H", "J", "F"],
        [say("после *U*"), "W", "+V", "T"],
        [say("перед *D*"), "B", "E", "+C"],
        [say("перед *R*"), "+Q", "P", "S"],
      ], say("Какая буква стоит рядом?")),
    ],
  },
  {
    id: "abc-12", title: say("Гласные и согласные"), cover: "Banane", tone: "violet",
    tasks: [
      sort([[say("гласные"), ["A", "E", "I", "O", "U", "Ö"]], [say("согласные"), ["B", "G", "K", "M", "R", "Z"]]], { how: say("Разложи буквы по столбикам.") }),
      pictureGaps(["B{a}n{a}n{e}", "M{o}nd", "H{u}nd", "F{i}sch", "S{o}nn{e}", "T{o}m{a}t{e}"], { how: say("Пропали только гласные. Верни их на место.") }),
      truth([
        [say("*Ä, ö* и *ü* это гласные."), true],
        [say("*J* это гласная, как русская и."), false],
        [say("В слове *Banane* три гласные."), true],
        [say("В слове *Mond* две гласные."), false],
      ]),
    ],
  },
  {
    id: "abc-13", title: say("Охота за буквами"), cover: "Elefant", tone: "violet",
    tasks: [
      hunt("G", "CQO"),
      hunt("R", "PBK", 5),
      board(say("Зачеркни всё, что начинается с *B*."), ["Banane", "Brot", "Buch", "Bär"], ["Hund", "Dose", "Pilz", "Vogel", "Rose", "Ohr", "Papagei", "Delfin"]),
    ],
  },
  {
    id: "abc-14", title: say("Буквы-двойники"), cover: "Qualle", tone: "violet",
    tasks: [
      whichWord(["Hund: Hund Hunb", "Buch: Duch Buch", "Qualle: Qualle Gualle", "Jacke: Iacke Jacke", "Lampe: Lampe Lamqe", "Nuss: Muss Nuss"], say("Где слово написано верно?")),
      hunt("b", "dpq"),
      hunt("u", "nvy", 5),
      choose([
        ["Hof", say("ноф"), say("+хоф")],
        ["Bett", say("+бэт"), say("вэт")],
        ["Post", say("рост"), say("+пост")],
        ["Uhu", say("+у́ху"), say("у́ну")],
        ["Hexe", say("не́хе"), say("+хэ́ксэ")],
      ], say("Русские глаза читают одно, а немецкие другое. Как звучит слово?")),
    ],
  },
  {
    id: "abc-15", title: say("*ei* и *ie*"), cover: "Eier", tone: "blue",
    tasks: [
      rule({
        title: say("Две буквы, один звук"),
        text: say("*ei* читается как ай, а *ie* как долгое и. Подсказка: в *drei* слышно ай, в *vier* слышно и."),
        table: { head: ["ei", "ie"], rows: [["drei", "vier"], ["mein", "sieben"]] },
      }),
      sort([[say("слышно ай"), ["eins", "zwei", "nein", "heiß"]], [say("слышно долгое и"), ["sie", "wie", "hier", "Liebe"]]], { how: say("Прочитай слова вслух. Что слышно?") }),
      pictureGaps(["{Ei}er", "Kn{ie}", "B{ei}n", "Klav{ie}r", "R{ei}s", "sp{ie}len"], { how: say("*ei* или *ie*?") }),
      choose([
        [{ heard: "Wein" }, "+Wein", "Wien"],
        [{ heard: "Lied" }, "Leid", "+Lied"],
        [{ heard: "Reise" }, "+Reise", "Riese"],
        [{ heard: "Biene" }, "Beine", "+Biene"],
      ], say("Послушай. Какое слово звучит?")),
    ],
  },
  {
    id: "abc-16", title: say("*eu, äu* и *au*"), cover: "Feuer", tone: "blue",
    tasks: [
      rule({
        title: say("Ой и ау"),
        text: say("*eu* и *äu* звучат одинаково, почти как ой. *au* звучит как ау в одном слоге. *äu* пишут, когда есть родственное слово с *au*."),
        table: { head: ["au", "äu", "eu"], rows: [["Traum", "Träume", "neu"], ["Raum", "Räume", "heute"]] },
      }),
      sort([[say("слышно ой"), ["neun", "Euro", "Freund", "Leute"]], [say("слышно ау"), ["blau", "laut", "Frau", "August"]]], { how: say("Прочитай слова вслух. Что слышно?") }),
      pictureGaps(["F{eu}er", "M{au}s", "n{eu}n", "{Au}to", "Fr{eu}nd", "H{au}s"], { extra: ["ie"] }),
      forms(["ein Haus – zwei {Häuser}", "eine Maus – zwei {Mäuse}", "ein Baum – zwei {Bäume}", "ein Zaun – zwei {Zäune}"], { how: say("Было одно, стало два. Впиши слово с *äu* и прочитай пару вслух.") }),
    ],
  },
  {
    id: "abc-17", title: say("Шипящие: *sch, st, sp*"), cover: "Schlüssel", tone: "blue",
    tasks: [
      rule({
        title: say("Откуда берётся ш"),
        text: say("*sch* всегда читается как ш. В начале слова *st* звучит как шт, а *sp* как шп. В середине и в конце слова *st* остаётся ст."),
        examples: ["Schule", "Stadt", "sprechen"],
      }),
      choose([
        ["Stock", say("+шт"), say("ст")],
        ["gestern", say("шт"), say("+ст")],
        ["Straße", say("+шт"), say("ст")],
        ["ist", say("шт"), say("+ст")],
        ["Stunde", say("+шт"), say("ст")],
      ], say("Как здесь звучит *st*?")),
      pictureGaps(["{Sch}ule", "{St}uhl", "{Sp}iegel", "Ti{sch}", "{St}raße", "{Sp}ielzeug"]),
      draw(["Fisch", "Stern", "Schirm", "Flasche", "Schiff", "Spinne"]),
    ],
  },
  {
    id: "abc-18", title: say("Два звука *ch*"), cover: "Milch", tone: "blue",
    tasks: [
      rule({
        title: say("Твёрдое и мягкое"),
        text: say("После *a, o, u* и *au* сочетание *ch* звучит как х в слове «мох». В остальных случаях оно мягкое, как хь в слове «хихикать»."),
        examples: ["Buch", "Milch"],
      }),
      sort([[say("как х"), ["acht", "noch", "auch", "Nacht"]], [say("как хь"), ["ich", "nicht", "rechts", "möchte"]]], { how: say("Прочитай слова вслух. Как звучит *ch*?") }),
      fill(["{Ich} trinke Tee.", "Das ist ein {Buch}.", "Gute {Nacht}!", "Das ist {nicht} gut."], { how: say("Впиши слова с *ch* и прочитай предложения вслух."), extra: ["acht"] }),
      choose([
        [{ heard: "Kirche" }, "Kirsche", "+Kirche"],
        [{ heard: "Busch" }, "+Busch", "Buch"],
        [{ heard: "doch" }, "Dock", "+doch"],
        [{ heard: "Nacht" }, "+Nacht", "Naht"],
      ], say("Послушай. Какое слово звучит?")),
    ],
  },
  {
    id: "abc-19", title: say("Немое *h* и долгие гласные"), cover: "Uhr", tone: "teal",
    tasks: [
      rule({
        title: say("Как увидеть долгую гласную"),
        text: say("После гласной *h* не читается, а сама гласная звучит долго. Долгая она и тогда, когда удвоена. Перед двойной согласной гласная короткая."),
        examples: ["Ohr", "Tee", "Suppe"],
      }),
      sort([[say("долгая гласная"), ["Sohn", "Uhr", "Zahl", "See"]], [say("короткая гласная"), ["Sonne", "Mann", "Zimmer", "Puppe"]]], { how: say("Прочитай слова вслух и разложи их по столбикам.") }),
      pictureGaps(["U{h}r", "Za{h}n", "T{ee}", "B{oo}t", "Stu{h}l", "M{ee}r"], { how: say("Что делает гласную долгой? Впиши буквы."), extra: ["e"] }),
      choose([
        [{ heard: "offen" }, "Ofen", "+offen"],
        [{ heard: "Beet" }, "Bett", "+Beet"],
        [{ heard: "Stadt" }, "+Stadt", "Staat"],
        [{ heard: "Miete" }, "+Miete", "Mitte"],
        [{ heard: "Hütte" }, "Hüte", "+Hütte"],
      ], say("Послушай. Гласная долгая или короткая?")),
    ],
  },
  {
    id: "abc-20", title: say("Глухой конец слова"), cover: "Zug", tone: "teal",
    tasks: [
      rule({
        title: say("Всё как в русском"),
        text: say("В слове «год» в конце слышно т, в слове «хлеб» слышно п. Так же и в немецком: в конце слова *b* звучит как п, *d* как т, *g* как к."),
        examples: ["Tag|день", "Hund"],
      }),
      choose([
        ["Rad", say("д"), say("+т")],
        ["Weg", say("г"), say("+к")],
        ["gelb", say("б"), say("+п")],
        ["Abend", say("д"), say("+т")],
        ["Berg", say("г"), say("+к")],
      ], say("Какой звук слышно в конце слова?")),
      forms(["Hunde – Hun{d}", "Brote – Bro{t}", "Züge – Zu{g}", "Boote – Boo{t}", "Körbe – Kor{b}", "Berge – Ber{g}"], { how: say("Слева много, справа один. Длинное слово подсказывает последнюю букву."), extra: ["p"] }),
      whichWord(["Geld: Gelt Geld", "Hand: Hand Hant", "Salat: Salat Salad", "Fahrrad: Fahrrat Fahrrad", "Mond: Mond Mont", "Brot: Brod Brot"], say("Где слово написано правильно?")),
    ],
  },
  {
    id: "abc-21", title: say("Слушай внимательно"), cover: "Ohr", tone: "teal",
    tasks: [
      choose([
        [{ heard: "Tür" }, "Tier", "+Tür"],
        [{ heard: "aus" }, "+aus", "Haus"],
        [{ heard: "kennen" }, "+kennen", "können"],
        [{ heard: "Katze" }, "Kasse", "+Katze"],
        [{ heard: "vier" }, "+vier", "für"],
        [{ heard: "Zeit" }, "seit", "+Zeit"],
        [{ heard: "Bär" }, "+Bär", "Bier"],
        [{ heard: "Mütter" }, "Mutter", "+Mütter"],
      ], say("Послушай. Какое слово ты слышишь?"), "columns"),
      choose([
        [{ heard: "Wasser" }, say("+вода"), say("молоко"), say("сок")],
        [{ heard: "Hund" }, say("кошка"), say("мышь"), say("+собака")],
        [{ heard: "Schule" }, say("магазин"), say("+школа"), say("парк")],
        [{ heard: "Buch" }, say("+книга"), say("письмо"), say("билет")],
      ], say("Послушай. Что значит слово?")),
    ],
  },
  {
    id: "abc-22", title: say("Большая буква у предметов"), cover: "Tisch", tone: "teal",
    tasks: [
      rule({
        title: say("Все существительные с большой буквы"),
        text: say("В русском с большой буквы пишут имена, а в немецком любое существительное, даже в середине предложения. Вежливое *Sie* тоже пишут с большой буквы, а *ich* с маленькой."),
        examples: ["Das ist ein Haus.", "Wo ist die Milch?"],
      }),
      sort([[say("существительные"), ["Lampe", "Zeit", "Wasser", "Freund"]], [say("другие слова"), ["trinken", "klein", "hier", "sehr"]]], { how: say("Разложи слова. Первая буква подскажет.") }),
      choose([
        ["Das ist mein …", "bruder", "+Bruder"],
        ["Mein Kaffee ist …", "+heiß", "Heiß"],
        ["Wo ist die …?", "+Kasse", "kasse"],
        ["Das ist sehr …", "Gut", "+gut"],
        ["Anna und … sind hier.", "+ich", "Ich"],
      ], say("С большой или с маленькой буквы?")),
      choose([
        [say("Вода холодная."), "Das wasser ist kalt.", "+Das Wasser ist kalt.", "Das Wasser ist Kalt."],
        [say("Где моя сумка?"), "+Wo ist meine Tasche?", "Wo ist Meine Tasche?", "wo ist meine tasche?"],
        [say("У меня нет времени."), "Ich habe keine zeit.", "Ich Habe keine Zeit.", "+Ich habe keine Zeit."],
      ], say("В каком предложении все буквы на месте?"), "stacked"),
    ],
  },
  {
    id: "abc-23", title: say("Имена"), cover: "Familie", tone: "green",
    tasks: [
      match([["Jonas", say("Йонас")], ["Sophie", say("Софи")], ["Julia", say("Юлия")], ["Hanna", say("Ханна")], ["Wolfgang", say("Вольфганг")], ["Michael", say("Михаэль")]], { how: say("Как это имя звучит по-русски? Соедини пары.") }),
      forms([[say("Саша"), "{Sascha}"], [say("Маша"), "{Mascha}"], [say("Иван"), "{Iwan}"], [say("Виктор"), "{Viktor}"], [say("Ольга"), "{Olga}"], [say("Соня"), "{Sonja}"]], { how: say("Как эти имена пишут по-немецки?"), exact: true }),
      write({
        how: say("Напиши своё имя по-немецки, звук за звуком. В паспорте оно может выглядеть иначе."),
        help: ["Ich heiße …", say("в – *w*, з – *s*, й – *j*, ц – *z*, х – *ch*"), say("ж и ш – *sch*, ч – *tsch*, ы – *y*"), say("ю – *ju*, я – *ja*, ё – *jo*")],
        lines: 2, model: "Ich heiße Tanja Wolkowa.",
      }),
    ],
  },
  {
    id: "abc-24", title: say("Города и страны"), cover: "Stadt", tone: "green",
    tasks: [
      match([["Köln", say("Кёльн")], ["München", say("Мюнхен")], ["Wien", say("Вена")], ["Zürich", say("Цюрих")], ["Leipzig", say("Лейпциг")], ["Hamburg", say("Гамбург")]], { how: say("Прочитай вслух и соедини города.") }),
      sort([[say("города"), ["Berlin", "Dresden", "Bern", "Salzburg"]], [say("страны"), ["Deutschland", "Österreich", "Polen", "Italien"]]]),
      truth([["Wien ist eine Stadt.|Вена – это город.", true], ["Österreich ist eine Stadt.|Австрия – это город.", false], ["Köln ist in Deutschland.|Кёльн находится в Германии.", true], ["Zürich ist in Italien.|Цюрих находится в Италии.", false]]),
    ],
  },
  {
    id: "abc-25", title: say("Вывески в городе"), cover: "Apotheke", tone: "green",
    tasks: [
      match([
        ["APOTHEKE", say("У тебя болит голова.")],
        ["BAHNHOF", say("Твой поезд отходит через час.")],
        ["CAFÉ", say("Тебе хочется кофе.")],
        ["TOILETTE", say("Дело очень срочное.")],
        ["KASSE", say("Ты хочешь заплатить.")],
      ], { how: say("Какую вывеску ты ищешь?") }),
      choose([
        ["EINGANG", say("+вход"), say("выход")],
        ["AUSGANG", say("вход"), say("+выход")],
        ["ZIEHEN", say("+на себя"), say("от себя")],
        ["DRÜCKEN", say("на себя"), say("+от себя")],
        ["GEÖFFNET", say("+открыто"), say("закрыто")],
        ["GESCHLOSSEN", say("открыто"), say("+закрыто")],
      ], say("Что написано на двери?")),
      forms(["VERBOTEN – {verboten}", "HALTESTELLE – {Haltestelle}", "FREI – {frei}", "BESETZT – {besetzt}"], { how: say("Найди то же слово в обычной записи."), exact: true, extra: ["bestellt"] }),
    ],
  },
  {
    id: "abc-26", title: say("Меню"), cover: "Suppe", tone: "green",
    tasks: [
      read([{ kind: "notice", title: "Café Sonne", text: "Tomatensuppe – 5 Euro\nSalat – 6 Euro\nPizza – 9 Euro\nApfelkuchen – 4 Euro\nKaffee – 3 Euro\nTee – 2 Euro" }], [], say("Прочитай меню вслух.")),
      choose([
        [say("Сколько стоит кофе?"), "2 Euro", "+3 Euro", "5 Euro"],
        [say("Что стоит шесть евро?"), "Pizza", "Tomatensuppe", "+Salat"],
        [say("Что дешевле всего?"), "+Tee", "Kaffee", "Apfelkuchen"],
        [say("Что дороже всего?"), "Salat", "+Pizza", "Tomatensuppe"],
      ]),
      truth([[say("В меню есть суп."), true], [say("В меню есть рыба."), false], [say("Яблочный пирог стоит четыре евро."), true]]),
      fill(["Zwei {Kaffee}, bitte.", "Ich möchte {Salat}.|Я хочу салат.", "Die {Rechnung}, bitte."], { how: say("Теперь закажи. Впиши слова из списка."), extra: ["Nase"] }),
    ],
  },
  {
    id: "abc-27", title: say("Первые предложения и диплом"), cover: "toll", tone: "red",
    tasks: [
      truth([["Katze: Das ist eine Katze.|Это кошка.", true], ["Fisch: Das ist ein Hund.|Это собака.", false], ["Brot: Das ist Brot.|Это хлеб.", true], ["Tür: Das ist ein Fenster.|Это окно.", false]], say("Предложение подходит к картинке?")),
      fill(["Das ist {mein} Haus.|Это мой дом.", "Wo ist {Mama}?", "Ich {trinke} gern Tee.", "Das ist unser {Bus}."], { extra: ["gut"] }),
      pictureGaps(["{V}ater", "{Z}ug", "Br{ö}tchen", "Mil{ch}", "Ta{sch}e", "B{ei}n"], { extra: ["F", "s"] }),
      check([say("читать все буквы, даже *ä, ö, ü* и *ß*."), say("читать короткие слова и вывески."), say("написать своё имя по-немецки.")]),
    ],
  },
]
