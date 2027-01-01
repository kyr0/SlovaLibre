import {
  board, build, check, choose, draw, fill, firstLetter, forms, hunt, match, matchPictures, order, pictureGaps, read, rule, say, sort, story, truth, whichWord, write,
  type Sheet, tracing,
} from "../../../exercises/sheet"
import { strokes } from "../../latin"

const trace = tracing(strokes)

const heardWord = say("Послушай. Какое слово ты слышишь?")
const howWritten = say("Как пишется слово?")
/** From the letters that look Russian to the new ones, then the sounds that two letters make together. */
export const letterSheets: Sheet[] = [
  {
    id: "abc-01", title: say("Старые знакомые: *A K M O T*"), cover: "tomato", tone: "orange",
    tasks: [
      rule({
        title: say("Эти пять ты уже знаешь"),
        text: say("*A, K, M, O* и *T* выглядят как русские буквы. *K, M* и *T* звучат почти так же, только после *K* и *T* слышен лёгкий выдох. *A* и *O* в разных словах читаются по-разному."),
        examples: ["tea", "milk"],
      }),
      trace(["A a", "K k", "M m", "O o", "T t", "tomato"]),
      firstLetter(["apple: O A K", "kite: K T M", "moon: T K M", "octopus: A O T", "tree: T M K", "mouse: K O M"]),
    ],
  },
  {
    id: "abc-02", title: say("Ложные друзья: *B C H P*"), cover: "hat", tone: "orange",
    tasks: [
      match([["B", say("б, как в слове «банан»")], ["C", say("к, как в слове «кот»")], ["H", say("лёгкий выдох, мягче русского х")], ["P", say("п, как в слове «парк»")]], {
        how: say("Они похожи на русские буквы, но звучат иначе. Соедини букву и звук."),
        extra: [say("р, как в слове «рука»")],
      }),
      trace(["B b", "C c", "H h", "P p", "cat", "hat"]),
      firstLetter(["bear: P B H", "car: C B H", "house: C P H", "pizza: P H B", "banana: H P B", "cat: B C P"]),
    ],
  },
  {
    id: "abc-03", title: say("С сюрпризом: *E U X Y*"), cover: "fox", tone: "orange",
    tasks: [
      trace(["E e", "U u", "X x", "Y y", "box", "cup"]),
      truth([
        [say("*E* называется «и», а в слове *egg* звучит как э."), true],
        [say("*X* звучит как русская х."), false],
        [say("*Y* в начале слова звучит как й."), true],
        [say("*Y* звучит как русская у."), false],
        [say("*U* в слове *cup* звучит почти как а."), true],
      ]),
      pictureGaps(["bo{x}", "{e}gg", "{y}oga", "{u}mbrella", "fo{x}", "c{u}p"], { extra: ["h"] }),
    ],
  },
  {
    id: "abc-04", title: say("Ты уже читаешь"), cover: "cat", tone: "orange",
    tasks: [
      matchPictures(["cat", "hat", "box", "tea", "tomato"]),
      choose([
        ["hat", say("нат"), say("+хэт"), say("нэт")],
        ["cup", say("суп"), say("сур"), say("+кап")],
        ["tea", say("+ти"), say("теа"), say("тя")],
        ["cat", say("+кэт"), say("сат"), say("сэт")],
      ], say("Как читается слово? Осторожно, ложные друзья!")),
      choose([
        ["text", say("+текст"), say("тест"), say("такси")],
        ["echo", say("окно"), say("+эхо"), say("ночь")],
        ["comet", say("комната"), say("конфета"), say("+комета")],
        ["team", say("тема"), say("+команда"), say("время")],
      ], say("Что значит слово?")),
    ],
  },
  {
    id: "abc-05", title: say("Русский звук, новая буква: *D F G L N*"), cover: "dog", tone: "rose",
    tasks: [
      rule({
        title: say("Д, Ф, Г, Л и Н"),
        text: say("Эти звуки ты знаешь, меняется только буква. *N* похожа на русскую И, но это Н. А маленькая *g* похожа на д из прописей, но это Г."),
      }),
      trace(["D d", "F f", "G g", "L l", "N n", "dog"]),
      pictureGaps(["{d}oor", "{f}ish", "{g}uitar", "{l}emon", "{n}ose", "{f}lower"], { extra: ["h"] }),
    ],
  },
  {
    id: "abc-06", title: say("Четыре новые буквы: *I J S Z*"), cover: "zebra", tone: "rose",
    tasks: [
      rule({
        title: say("Имя буквы и звук"),
        text: say("*I* называется «ай», но в коротких словах звучит между и и ы. *J* звучит как дж, *S* как с, *Z* как з."),
        examples: ["ice", "jeans"],
      }),
      trace(["I i", "J j", "S s", "Z z", "zoo", "sun"]),
      firstLetter(["island: E I J", "jacket: J Z G", "snake: Z C S", "zebra: S Z J", "juice: I J S", "soup: C Z S"]),
    ],
  },
  {
    id: "abc-07", title: say("Последние: *Q R V W*"), cover: "queen", tone: "rose",
    tasks: [
      match([["Q", say("вместе с *u* звучит как кв")], ["R", say("р, но язык не дрожит")], ["V", say("в, зубы касаются губы")], ["W", say("короткое у, губы трубочкой")]], {
        how: say("Соедини букву и звук."),
      }),
      trace(["Q q", "R r", "V v", "W w", "queen", "river"]),
      firstLetter(["queen: K Q O", "rose: P B R", "violin: V W B", "window: V U W", "robot: R P F", "volcano: B V W"]),
    ],
  },
  {
    id: "abc-08", title: say("Большие и маленькие"), cover: "book", tone: "violet",
    tasks: [
      match([["A", "a"], ["B", "b"], ["D", "d"], ["G", "g"], ["Q", "q"], ["R", "r"]], { how: say("Соедини большую букву с маленькой."), variant: "across" }),
      forms(["E – {e}", "F – {f}", "H – {h}", "J – {j}", "L – {l}", "M – {m}", "N – {n}", "T – {t}", "Y – {y}"], { how: say("Напиши маленькую букву."), columns: 3, exact: true }),
      rule({
        title: say("Что всегда с большой буквы"),
        text: say("Имена, города и страны пишутся с большой буквы, как в русском. А ещё *I* (я), дни недели, месяцы и языки."),
      }),
      choose([
        [say("кошка"), "Cat", "+cat"],
        [say("Бостон"), "+Boston", "boston"],
        [say("понедельник"), "+Monday", "monday"],
        [say("я"), "i", "+I"],
        [say("английский"), "+English", "english"],
        [say("стол"), "Table", "+table"],
      ], say("Как писать в середине предложения?")),
    ],
  },
  {
    id: "abc-09", title: say("От *A* до *Z*"), cover: "zoo", tone: "violet",
    tasks: [
      story("A {B} C D {E} F {G} H I {J} K L {M} N O P {Q} R S T {U} V W {X} Y {Z}", { how: say("Дополни алфавит."), size: "end" }),
      order(["apple", "dog", "house", "key", "milk", "sun", "window"], say("Поставь слова в порядке алфавита.")),
      choose([
        [say("после *G*"), "+H", "J", "F"],
        [say("после *Q*"), "P", "+R", "S"],
        [say("перед *L*"), "M", "I", "+K"],
        [say("перед *W*"), "+V", "U", "X"],
      ], say("Какая буква стоит рядом?")),
    ],
  },
  {
    id: "abc-10", title: say("Как называются буквы"), cover: "name", tone: "violet",
    tasks: [
      rule({
        title: say("Диктуем по буквам"),
        text: say("Имена и адреса в Америке часто диктуют по буквам. Названия легче запомнить по общему звуку."),
        table: { head: [say("звук в названии"), say("буквы")], rows: [[say("эй"), "A, H, J, K"], [say("и"), "B, C, D, E, G, P, T, V, Z"], [say("э"), "F, L, M, N, S, X"], [say("ай"), "I, Y"], [say("ю"), "Q, U, W"], [say("оу"), "O"], [say("ар"), "R"]] },
      }),
      match([["A", say("эй")], ["E", say("и")], ["I", say("ай")], ["G", say("джи")], ["J", say("джей")], ["Y", say("уай")]], { how: say("Эти названия легко перепутать. Соедини."), extra: [say("ар")] }),
      choose([
        [{ heard: "E" }, "I", "+E", "A"],
        [{ heard: "J" }, "+J", "G", "H"],
        [{ heard: "R" }, "A", "L", "+R"],
        [{ heard: "I" }, "+I", "Y", "E"],
        [{ heard: "V" }, "B", "+V", "W"],
        [{ heard: "K" }, "Q", "H", "+K"],
      ], say("Послушай. Какая это буква?")),
      choose([
        [say("«кей, и, уай»"), "+key", "kite", "kiwi"],
        [say("«эйч, эй, ти»"), "cat", "+hat", "hot"],
        [say("«эйч, эй, эн, ди»"), "+hand", "head", "hard"],
        [say("«джей, ю, ай, си, и»"), "jeans", "+juice", "guitar"],
      ], say("Тебе диктуют слово. Какое?")),
    ],
  },
  {
    id: "abc-11", title: say("Гласные и согласные"), cover: "milk", tone: "violet",
    tasks: [
      sort([[say("гласные"), ["A", "E", "I", "O", "U"]], [say("согласные"), ["B", "H", "K", "P", "W"]]], { how: say("Распредели буквы.") }),
      pictureGaps(["m{i}lk", "s{u}n", "l{e}m{o}n", "r{o}b{o}t", "p{e}n", "h{a}nd"], { how: say("Не хватает только гласных.") }),
      truth([
        [say("В английском алфавите 26 букв."), true],
        [say("*Y* бывает и согласной, как в *yes*, и гласной, как в *happy*."), true],
        [say("Одна гласная буква всегда даёт один и тот же звук."), false],
        [say("*H* похожа на русскую Н, но звучит иначе."), true],
      ]),
    ],
  },
  {
    id: "abc-12", title: say("Охота на двойников"), cover: "bear", tone: "violet",
    tasks: [
      board(say("Зачеркни всё, что начинается с *B*."), ["banana", "bear", "bus", "ball"], ["volcano", "violin", "van", "dog", "penguin", "door", "rose", "pizza"]),
      hunt("b", "dpq"),
      whichWord(["duck: buck duck", "pen: pen qen", "nut: unt nut", "window: mindow window", "queen: pueen queen", "bear: bear dear"], howWritten),
    ],
  },
  {
    id: "abc-13", title: say("Немая *e* в конце"), cover: "kite", tone: "blue",
    tasks: [
      rule({
        title: say("Молчит, но меняет слово"),
        text: say("*E* в конце слова обычно не читается. Зато гласная перед ней звучит так, как называется в алфавите."),
        table: { head: [say("коротко"), say("с немой *e*")], rows: [["hat", "hate"], ["kit", "kite"], ["not", "note"]] },
      }),
      sort([[say("короткая гласная"), ["box", "sun", "milk", "cat"]], [say("гласная как в алфавите"), ["name", "time", "nose", "like"]]], { how: say("Прочитай вслух. Как звучит гласная?") }),
      whichWord(["rose: ros rose", "snake: snake snak", "nut: nute nut", "fox: fox foxe", "grapes: grapes graps", "pen: pene pen"], howWritten),
      choose([
        [{ heard: "plane" }, "plan", "+plane"],
        [{ heard: "hop" }, "+hop", "hope"],
        [{ heard: "bite" }, "bit", "+bite"],
        [{ heard: "cube" }, "cub", "+cube"],
      ], heardWord, "columns"),
    ],
  },
  {
    id: "abc-14", title: say("Две гласные вместе: *ee, ea, oo*"), cover: "moon", tone: "blue",
    tasks: [
      rule({
        title: say("Два знака, один звук"),
        text: say("*Ee* и *ea* обычно дают долгое и. *Oo* звучит как долгое у, а перед *k* и в слове *good* как короткое. В *bread* и *head* буквы *ea* звучат как э."),
        examples: ["tree", "moon", "book"],
      }),
      pictureGaps(["m{oo}n", "qu{ee}n", "m{ea}t", "tr{ee}", "b{oo}k", "t{ea}"]),
      sort([[say("долгое и"), ["green", "eat", "sleep", "cheese"]], [say("долгое у"), ["zoo", "food", "school", "too"]], [say("короткое у"), ["good", "look", "cook", "foot"]]], { how: say("Какой звук дают две гласные?") }),
      choose([
        [say("долгое и"), "bread", "+please", "big"],
        [say("долгое у"), "+soon", "look", "bus"],
        [say("короткое у"), "zoo", "sun", "+book"],
        [say("э"), "+head", "tea", "need"],
      ], say("В каком слове есть этот звук?")),
    ],
  },
  {
    id: "abc-15", title: say("Две буквы, один звук: *sh, ch, ph*"), cover: "cheese", tone: "blue",
    tasks: [
      rule({
        title: say("Шипим и дуем"),
        text: say("*Sh* звучит как мягкое ш: *she*. *Ch* обычно звучит как ч: *lunch*. *Ph* звучит как ф: *phone*."),
      }),
      pictureGaps(["{ch}eese", "{sh}orts", "ele{ph}ant", "{ch}air", "fi{sh}", "{ph}one"]),
      sort([[say("ш"), ["she", "shop", "English", "wash"]], [say("ч"), ["lunch", "chicken", "child", "much"]]], { how: say("Какой звук слышно в слове?") }),
      choose([
        [{ heard: "chip" }, "ship", "+chip"],
        [{ heard: "shoes" }, "+shoes", "choose"],
        [{ heard: "watch" }, "wash", "+watch"],
        [{ heard: "share" }, "+share", "chair"],
      ], heardWord, "columns"),
    ],
  },
  {
    id: "abc-16", title: say("Язык между зубами: *th*"), cover: "three", tone: "blue",
    tasks: [
      rule({
        title: say("Два звука, которых нет в русском"),
        text: say("Кончик языка стоит между зубами. В *three* ты просто дуешь, в *this* включается голос. Это не с, не з и не ф."),
      }),
      sort([[say("без голоса, как *three*"), ["thank", "think", "tooth", "month"]], [say("с голосом, как *this*"), ["they", "mother", "brother", "there"]]], { how: say("Прочитай вслух. Дрожит ли горло на *th*?") }),
      pictureGaps(["{th}ree", "{t}ree", "mou{th}", "mou{s}e", "ba{th}", "{s}un"], { how: say("Дополни слова: *th, t* или *s*?") }),
      choose([
        [{ heard: "think" }, "sink", "+think"],
        [{ heard: "tree" }, "+tree", "three"],
        [{ heard: "they" }, "day", "+they"],
        [{ heard: "thin" }, "tin", "+thin"],
      ], heardWord, "columns"),
    ],
  },
  {
    id: "abc-17", title: say("*W, wh* и *v*"), cover: "water", tone: "blue",
    tasks: [
      rule({
        title: say("Губы или зубы"),
        text: say("Для *w* вытяни губы трубочкой, зубы не участвуют. Для *v* верхние зубы касаются нижней губы. *Wh* в начале слова звучит как *w*, а в *who* слышно только х."),
      }),
      pictureGaps(["{w}indow", "{v}iolin", "{w}ater", "{v}an", "{w}atch", "{v}olcano"], { how: say("Дополни слова: *v* или *w*?") }),
      match([["what", say("что")], ["where", say("где")], ["when", say("когда")], ["why", say("почему")], ["who", say("кто")]], { how: say("Вопросы начинаются с *wh*. Прочитай вслух и соедини.") }),
      choose([
        [{ heard: "wine" }, "vine", "+wine"],
        [{ heard: "vest" }, "+vest", "west"],
        [{ heard: "wet" }, "vet", "+wet"],
        [{ heard: "vow" }, "+vow", "wow"],
      ], heardWord, "columns"),
    ],
  },
  {
    id: "abc-18", title: say("Буквы, которые молчат"), cover: "knee", tone: "teal",
    tasks: [
      rule({
        title: say("Пишем, но не читаем"),
        text: say("Некоторые буквы остались в словах от старого произношения. Запоминай их вместе со словом."),
        table: { head: [say("молчит"), say("пример")], rows: [[say("*k* перед *n*"), "know"], [say("*w* перед *r*"), "write"], [say("*gh* после *i*"), "right"], [say("*l* перед *k* после *a*"), "walk"]] },
      }),
      choose([
        ["knife", "+k", "n", "f"],
        ["answer", "n", "s", "+w"],
        ["island", "+s", "l", "d"],
        ["talk", "t", "+l", "k"],
        ["hour", "+h", "o", "r"],
      ], say("Какая буква в слове не читается?")),
      pictureGaps(["{k}nee", "ni{gh}t", "{w}rong", "li{gh}t", "{w}riting", "wa{l}k"], { how: say("Впиши молчаливые буквы."), extra: ["s"] }),
      match([["know", "no"], ["write", "right"], ["hour", "our"], ["see", "sea"], ["son", "sun"]], { how: say("Пишутся по-разному, звучат одинаково. Соедини пары."), variant: "across" }),
    ],
  },
  {
    id: "abc-19", title: say("У *c* и *g* по два звука"), cover: "giraffe", tone: "teal",
    tasks: [
      rule({
        title: say("Смотри на следующую букву"),
        text: say("Перед *e, i* и *y* буква *c* звучит как с, а *g* часто как дж. В остальных случаях это к и г. Исключения: *get, give, girl*."),
        examples: ["car", "city"],
      }),
      sort([[say("*c* как к"), ["coffee", "cold", "can", "cup"]], [say("*c* как с"), ["ice", "nice", "juice", "pencil"]]], { how: say("Как звучит *c*?") }),
      choose([
        ["giraffe", say("г"), say("+дж")],
        ["garden", say("+г"), say("дж")],
        ["page", say("г"), say("+дж")],
        ["give", say("+г"), say("дж")],
        ["orange", say("г"), say("+дж")],
        ["big", say("+г"), say("дж")],
      ], say("Как звучит *g*?")),
      pictureGaps(["{c}ircle", "{s}oup", "{k}iwi", "{c}ar", "{j}eans", "{g}iraffe"], { how: say("Звук похож, а буква какая?"), extra: ["z"] }),
    ],
  },
  {
    id: "abc-20", title: say("Звук в нос: *ng*"), cover: "song", tone: "teal",
    tasks: [
      rule({
        title: say("*Ng* не равно нг"),
        text: say("Прижми к нёбу заднюю часть языка и тяни звук через нос. Буква *g* на конце не слышна. Перед *k* буква *n* звучит так же: *drink*."),
      }),
      matchPictures(["running", "sleeping", "singing", "swimming"], say("Многие слова кончаются на *-ing*. Прочитай и найди картинку.")),
      pictureGaps(["so{ng}", "dri{nk}", "eveni{ng}", "thi{nk}", "morni{ng}"], { how: say("Дополни слова: *ng* или *nk*?") }),
      choose([
        [{ heard: "thing" }, "thin", "+thing"],
        [{ heard: "sun" }, "+sun", "sung"],
        [{ heard: "wing" }, "win", "+wing"],
        [{ heard: "ran" }, "+ran", "rang"],
      ], heardWord, "columns"),
    ],
  },
  {
    id: "abc-21", title: say("*R* и конец слова"), cover: "bed", tone: "teal",
    tasks: [
      rule({
        title: say("Не глуши последний звук"),
        text: say("По-русски «код» и «кот» звучат одинаково. По-английски *b, d, g, v* и *z* в конце остаются звонкими, иначе выйдет другое слово. Американцы произносят и *r* в конце: *car*."),
      }),
      truth([
        [say("*Bed* и *bet* звучат одинаково."), false],
        [say("В слове *door* американцы произносят *r*."), true],
        [say("Когда говоришь *r*, язык дрожит, как в слове «рыба»."), false],
        [say("В слове *dog* последний звук г, а не к."), true],
      ]),
      choose([
        [{ heard: "bag" }, "+bag", "back"],
        [{ heard: "cap" }, "cab", "+cap"],
        [{ heard: "eyes" }, "ice", "+eyes"],
        [{ heard: "ride" }, "+ride", "write"],
        [{ heard: "leaf" }, "leave", "+leaf"],
      ], heardWord, "columns"),
      pictureGaps(["be{d}", "do{g}", "boo{k}", "foo{t}", "hea{d}", "bo{x}"], { how: say("Какой буквой кончается слово?"), extra: ["p"] }),
    ],
  },
  {
    id: "abc-22", title: say("Слушай внимательно"), cover: "headphones", tone: "teal",
    tasks: [
      rule({
        title: say("Один звук меняет всё"),
        text: say("В *sheep* звук долгий, губы в улыбке. В *ship* он короткий, между и и ы. В *bad* рот открыт шире, чем в *bed*."),
      }),
      choose([
        [{ heard: "sheep" }, "ship", "+sheep"],
        [{ heard: "bed" }, "+bed", "bad"],
        [{ heard: "feel" }, "+feel", "fill"],
        [{ heard: "cut" }, "cat", "+cut"],
        [{ heard: "hot" }, "+hot", "hat"],
        [{ heard: "man" }, "men", "+man"],
        [{ heard: "pool" }, "pull", "+pool"],
        [{ heard: "walk" }, "+walk", "work"],
      ], heardWord, "columns"),
      choose([
        [{ heard: "ship" }, say("овца"), say("+корабль"), say("магазин")],
        [{ heard: "bad" }, say("+плохой"), say("кровать"), say("большой")],
        [{ heard: "leave" }, say("жить"), say("любить"), say("+уходить")],
        [{ heard: "work" }, say("идти пешком"), say("+работать"), say("слово")],
      ], say("Послушай. Что значит слово?")),
    ],
  },
  {
    id: "abc-23", title: say("Имена, города, страны"), cover: "city", tone: "green",
    tasks: [
      match([["Michael", say("Майкл")], ["George", say("Джордж")], ["Kate", say("Кейт")], ["Alice", say("Элис")], ["Joseph", say("Джозеф")], ["Charlotte", say("Шарлотта")]], { how: say("Кого как зовут? Соедини имена.") }),
      sort([[say("города"), ["Boston", "Chicago", "Paris", "Vienna"]], [say("страны"), ["Canada", "Italy", "Germany", "Russia"]]]),
      forms([[say("Саша"), "{Sasha}"], [say("Женя"), "{Zhenya}"], [say("Юля"), "{Yulya}"], [say("Миша"), "{Misha}"], [say("Паша"), "{Pasha}"], [say("Катя"), "{Katya}"]], { how: say("Найди имя латинскими буквами."), exact: true }),
      write({ how: say("Напиши своё имя латинскими буквами."), help: ["My name is …", say("ж – *zh*, ц – *ts*, ч – *ch*, ш – *sh*, щ – *shch*, х – *kh*"), say("й, ы – *y*, ё – *yo*, ю – *yu*, я – *ya*, э – *e*")], lines: 2, model: "My name is Zhenya." }),
    ],
  },
  {
    id: "abc-24", title: say("Вывески в городе"), cover: "exit", tone: "green",
    tasks: [
      match([["PHARMACY", say("У тебя болит голова.")], ["RESTROOMS", say("Тебе срочно нужно в туалет.")], ["CAFÉ", say("Тебе хочется кофе.")], ["TICKETS", say("Тебе нужен билет.")], ["EXIT", say("Тебе пора на улицу.")]], {
        how: say("Какую вывеску ты ищешь?"),
      }),
      choose([
        ["PUSH", say("+от себя"), say("на себя")],
        ["PULL", say("от себя"), say("+на себя")],
        ["CLOSED", say("открыто"), say("+закрыто")],
        ["ENTRANCE", say("+вход"), say("выход")],
        ["NO PARKING", say("бесплатная парковка"), say("+стоянка запрещена")],
      ], say("Что здесь написано?")),
      forms(["OPEN – {open}", "STOP – {stop}", "HOTEL – {hotel}", "TAXI – {taxi}", "BANK – {bank}", "STORE – {store}"], { how: say("Найди то же слово маленькими буквами."), exact: true, extra: ["story"] }),
    ],
  },
  {
    id: "abc-25", title: say("Меню"), cover: "menu", tone: "green",
    tasks: [
      read([{ kind: "notice", title: "Park Café", text: "Soup – $6\nSalad – $8\nPizza – $12\nSandwich – $9\nTea – $3\nCoffee – $4\nApple pie – $5" }], [], say("Прочитай меню.")),
      choose([
        [say("Сколько стоит кофе?"), "$3", "+$4", "$5"],
        [say("Сколько стоит сэндвич?"), "+$9", "$8", "$12"],
        [say("Что стоит 8 долларов?"), "soup", "apple pie", "+salad"],
        [say("Что дешевле всего?"), "+tea", "coffee", "soup"],
      ]),
      truth([[say("В меню есть пицца."), true], [say("В меню есть рыба."), false], [say("Суп стоит 6 долларов."), true], [say("Яблочный пирог дороже пиццы."), false]]),
      draw(["pizza", "apple", "egg"], say("Прочитай слова и нарисуй эту еду.")),
    ],
  },
  {
    id: "abc-26", title: say("Первые предложения"), cover: "house", tone: "green",
    tasks: [
      truth([["cat: This is a cat.|Это кошка.", true], ["fish: This is a dog.|Это собака.", false], ["tree: This is a tree.|Это дерево.", true], ["door: This is a window.|Это окно.", false]]),
      fill(["Hello, my {name} is Kate.|Здравствуйте, меня зовут Кейт.", "I like {tea} with milk.|Я люблю чай с молоком.", "This is my {house}.|Это мой дом.", "The {sun} is yellow.|Солнце жёлтое."], { extra: ["door"] }),
      build(["I like your car.", "This is my brother.", "Where's the dog?"]),
    ],
  },
  {
    id: "abc-27", title: say("Диплом по алфавиту"), cover: "queen", tone: "red",
    tasks: [
      firstLetter(["giraffe: J G Z", "circle: S K C", "hand: H N X", "yogurt: U Y J", "water: V U W", "van: V W B"]),
      pictureGaps(["tee{th}", "{sh}ower", "kit{ch}en", "f{oo}d", "{ph}oto", "du{ck}"], { extra: ["wh"] }),
      choose([["knife", say("кнайф"), say("+найф")], ["cheese", say("+чиз"), say("шиз")], ["home", say("хомэ"), say("+хоум")], ["juice", say("+джус"), say("жуик")], ["night", say("нигхт"), say("+найт")]], say("Как читается слово?")),
      check([say("назвать все 26 букв."), say("прочитать короткие слова и вывески."), say("услышать разницу между *ship* и *sheep*."), say("написать своё имя латинскими буквами.")]),
    ],
  },
]
