import {
  build, check, choose, dialogue, fill, forms, match, nothing, order, paradigm, read, rule, say, sort, story, truth, write,
  type Sheet,
} from "../../../exercises/sheet"

const pickForm = say("Какая форма верна?")
const pickWord = say("Какое слово подходит?")
const halves = say("Соедини половинки предложений.")
/** Longer sentences, reasons, wishes and stories, a topic per sheet. Stored answers belong to an ID and a place on the sheet, so keep both. */
export const b1Sheets: Sheet[] = [
  {
    id: "b1-01", text: "Der Mann, der nebenan wohnt", title: say("Придаточные со словом «который»"), cover: "Lehrerin", tone: "teal",
    tasks: [
      rule({ title: say("«Который» это *der, die, das*"), text: say("Род берём от слова слева. Винительный падеж отличается только в мужском роде: *den*. Глагол уходит в конец, а запятая обязательна, как и по-русски."), examples: ["Das ist der Mann, der nebenan wohnt.|Это мужчина, который живёт по соседству.", "Das ist der Mann, den ich gestern getroffen habe.|Это мужчина, которого я вчера встретила.", "Das ist die Frau, die alle kennen.|Это женщина, которую все знают."] }),
      choose([["Das ist der Nachbar, … immer so laut singt.", "+der", "den", "dem"], ["Wo ist der Brief, … ich gestern geschrieben habe?", "der", "+den", "das"], ["Kennst du die Frau, … dort am Fenster sitzt?", "+die", "der", "den"], ["Ich suche ein Buch, … leicht zu lesen ist.", "der", "+das", "den"], ["Die Schuhe, … du trägst, gefallen mir.", "+die", "den", "das"]], pickWord),
      match([["Ein Wecker ist ein Gerät,", "das morgens klingelt."], ["Ein Vegetarier ist ein Mensch,", "der kein Fleisch isst."], ["Eine Zeugin ist eine Frau,", "die etwas gesehen hat."], ["Nachbarn sind Leute,", "die im selben Haus wohnen."]], { how: say("Кто это или что это? Соедини.") }),
      build(["Hier ist das Café, das ich so mag.|Вот кафе, которое я так люблю.", "Ich habe eine Freundin, die in_Japan lebt.|У меня есть подруга, которая живёт в Японии.", "Das ist der Film, den alle sehen wollen.|Это фильм, который все хотят посмотреть."]),
    ],
  },
  {
    id: "b1-02", text: "Der Freund, dem ich vertraue", title: say("«Которому, с которым, о котором»"), cover: "Freund", tone: "teal",
    tasks: [
      rule({ title: say("Род слева, падеж справа"), text: say("Род и число даёт слово перед запятой. Падеж выбирает глагол или предлог внутри придаточного. Предлог стоит в самом начале: *die Stadt, in der ich wohne*."), examples: ["Das ist ein Freund, dem ich vertraue.|Это друг, которому я доверяю.", "Das ist die Stadt, in der ich geboren bin.|Это город, в котором я родилась."] }),
      paradigm([nothing, "der Freund", "die Freundin", "das Kind", "die Leute"], [["wer?", "{!der}", "{die}", "{das}", "{die}"], ["wen?", "{den}", "{die}", "{das}", "{die}"], ["wem?", "{dem}", "{der}", "{dem}", "{denen}"]], { how: say("Допиши слова «который, которого, которому» для каждого рода.") }),
      fill(["Das ist die Kollegin, mit {der} ich zusammenarbeite.|Это коллега, с которой я работаю.", "Der See, in {dem} wir baden, ist sehr tief.|Озеро, в котором мы купаемся, очень глубокое.", "Die Leute, {denen} das Haus gehört, leben in Spanien.|Люди, которым принадлежит дом, живут в Испании.", "Der Zug, auf {den} wir warten, hat Verspätung.|Поезд, которого мы ждём, опаздывает.", "Das ist ein Thema, über {das} ich nicht reden will.|Это тема, о которой я не хочу говорить."], { extra: ["die"] }),
      choose([["Das ist Omar. Ich habe ihm geholfen.", "+Das ist Omar, dem ich geholfen habe.", "Das ist Omar, den ich geholfen habe."], ["Das ist ein Hotel. Wir haben dort übernachtet.", "Das ist ein Hotel, das wir übernachtet haben.", "+Das ist ein Hotel, in dem wir übernachtet haben."], ["Das ist meine Tante. Ich denke oft an sie.", "Das ist meine Tante, die ich oft an denke.", "+Das ist meine Tante, an die ich oft denke."]], say("Два предложения стали одним. Какой вариант верный?"), "stacked"),
    ],
  },
  {
    id: "b1-03", text: "Um … zu, damit, dass", title: say("Русское «чтобы» по-немецки"), cover: "Wecker", tone: "teal",
    tasks: [
      rule({ title: say("Три разных «чтобы»"), text: say("Если всё делает один человек, говорят *um … zu* с инфинитивом. Если люди разные, нужно *damit*. А после «хочу» русское «чтобы» превращается в *dass*."), examples: ["Ich stelle den Wecker, um pünktlich aufzustehen.|Я ставлю будильник, чтобы встать вовремя.", "Ich wecke dich, damit du pünktlich aufstehst.|Я бужу тебя, чтобы ты встал вовремя.", "Ich will, dass du pünktlich aufstehst.|Я хочу, чтобы ты вставал вовремя."] }),
      match([["Sie lernt jeden Abend,", "um die Prüfung zu schaffen."], ["Er macht das Licht aus,", "damit das Kind einschläft."], ["Wir sparen,", "um im Sommer nach Island zu reisen."], ["Ich schreibe dir die Adresse auf,", "damit du uns findest."]], { how: say("Зачем? Соедини.") }),
      choose([["Paul rennt, … den Bus zu bekommen.", "+um", "damit", "dass"], ["Ich spreche langsam, … mich alle verstehen.", "um", "+damit"], ["Ich möchte, … du ehrlich bist.", "um", "damit", "+dass"], ["Sie trägt eine Brille, … besser zu sehen.", "+um", "damit", "dass"], ["Mach leiser, … das Baby weiterschläft.", "um", "+damit", "denn"]], say("*Um, damit* или *dass*?")),
      build(["Ich fahre nach_Bonn, um meine Tante zu besuchen.|Я еду в Бонн, чтобы навестить тётю.", "Er nimmt ein Taxi, um nicht zu_spät zu kommen.|Он берёт такси, чтобы не опоздать.", "Schreib alles auf, damit du nichts vergisst.|Запиши всё, чтобы ничего не забыть."]),
    ],
  },
  {
    id: "b1-04", text: "Ich wäre jetzt gern am Meer", title: say("Желания и вежливые просьбы"), cover: "Meer", tone: "teal",
    tasks: [
      rule({ title: say("Где прячется «бы»"), text: say("Отдельного слова «бы» в немецком нет, оно спрятано в глаголе: *wäre, hätte, könnte*. С остальными глаголами берут *würde* и инфинитив в конце. Так же звучит вежливая просьба."), examples: ["Ich wäre jetzt gern am Strand.|Мне бы сейчас хотелось быть на пляже.", "Würden Sie mir bitte den Weg zeigen?|Не могли бы вы показать мне дорогу?"] }),
      forms(["ich war – ich {!wäre}", "ich hatte – ich {hätte}", "ich konnte – ich {könnte}", "ich wurde – ich {würde}", "ich musste – ich {müsste}", "ich durfte – ich {dürfte}"], { how: say("Из прошлого в мечту: напиши форму с умлаутом.") }),
      choose([[{ heard: "hätte" }, "hatte", "+hätte"], [{ heard: "waren" }, "+waren", "wären"], [{ heard: "könnte" }, "konnte", "+könnte"], [{ heard: "wurde" }, "+wurde", "würde"]], say("Две точки меняют смысл. Послушай и выбери слово.")),
      fill(["Ich {hätte} gern einen Garten.|Мне бы хотелось иметь сад.", "Sie {würde} gern in Paris leben.|Она хотела бы жить в Париже.", "Wir {wären} jetzt lieber zu Hause.|Сейчас мы бы предпочли быть дома.", "{Könnten} Sie bitte etwas lauter sprechen?|Вы не могли бы говорить погромче?", "Was {würdest} du mit einer Million machen?|Что бы ты сделал с миллионом?"], { extra: ["wird"] }),
      write({ how: say("Фея исполнит три твоих желания. О чём ты попросишь?"), help: ["Ich hätte gern …", "Ich wäre gern …", "Ich würde gern …"], lines: 3, model: "Ich hätte gern mehr Zeit für meine Familie. Ich wäre gern etwas mutiger. Und ich würde gern einmal das Nordlicht sehen." }),
    ],
  },
  {
    id: "b1-05", text: "Was wäre, wenn …?", title: say("Если бы: нереальное условие"), cover: "Wolke", tone: "rose",
    tasks: [
      rule({ title: say("Возможно или только в мечтах?"), text: say("Если условие выдумано, «бы» нужно показать в обеих частях. Если всё реально, хватает настоящего времени."), examples: ["Wenn ich Zeit habe, helfe ich dir.|Если будет время, я тебе помогу.", "Wenn ich Zeit hätte, würde ich dir helfen.|Если бы у меня было время, я бы тебе помогла."] }),
      choose([["Wenn es morgen schneit, fahren wir Schlitten.", say("+возможно"), say("только в мечтах")], ["Wenn ich fliegen könnte, bräuchte ich kein Auto.", say("возможно"), say("+только в мечтах")], ["Wenn der Bus nicht kommt, nehmen wir ein Taxi.", say("+возможно"), say("только в мечтах")], ["Wenn wir mehr Platz hätten, würden wir dich einladen.", say("возможно"), say("+только в мечтах")]], say("Это возможно или только в мечтах?")),
      match([["Wenn ich ein Vogel wäre,", "würde ich im Winter in den Süden fliegen."], ["Wenn wir noch Karten hätten,", "könnten wir heute ins Konzert gehen."], ["Wenn er mehr schlafen würde,", "wäre er nicht ständig müde."], ["Wenn du näher wohnen würdest,", "würden wir uns öfter sehen."]], { how: halves }),
      story("Was wäre, wenn es einen Tag lang kein Internet {gäbe}? Viele Leute {könnten/würden} nicht arbeiten. Ich {würde} einen Brief schreiben, und zwar mit der Hand. Meine Kinder {wären} zuerst sehr unglücklich, aber dann {würden/könnten} sie vielleicht im Garten spielen. Und am Abend {hätten} wir alle viel Zeit zum Reden.", { how: say("День без интернета. Допиши глаголы."), extra: ["hätte"] }),
    ],
  },
  {
    id: "b1-06", text: "Es war einmal …", title: say("Прошедшее время в рассказах"), cover: "Märchen", tone: "rose",
    tasks: [
      rule({ title: say("Письменное прошедшее"), text: say("В разговоре говорят *Ich habe gekauft*, а в книгах и новостях пишут *Ich kaufte*. Правильные глаголы получают *-te*, неправильные меняют корень. Формы для *ich* и *er* всегда одинаковы."), examples: ["Er öffnete die Tür und ging hinaus.|Он открыл дверь и вышел.", "Niemand wusste die Antwort.|Никто не знал ответа."] }),
      match([["gehen", "ging"], ["kommen", "kam"], ["sehen", "sah"], ["finden", "fand"], ["schreiben", "schrieb"], ["denken", "dachte"]], { how: say("Соедини инфинитив и прошедшее время."), variant: "across" }),
      story("Vor vielen Jahren {lebte} in einem Dorf ein alter Uhrmacher. In seinem Laden {standen} hundert Uhren, aber keine ging richtig. Jeden Morgen {fragten} ihn die Nachbarn: „Wie spät ist es?“ Und jeden Morgen {sagte} er: „Früh genug für eine Tasse Tee.“ Eines Tages {kam} eine Fremde ins Dorf und {reparierte} alle Uhren. Nun {wussten} alle immer die richtige Zeit. Aber niemand {trank} mehr Tee mit dem Uhrmacher. Da {stellte} er heimlich alle Uhren wieder falsch.", { how: say("Сказка о часовщике. Допиши глаголы."), extra: ["lebt"] }),
      truth([["Am Anfang gingen die Uhren falsch.|Вначале часы шли неправильно.", true], ["Die Fremde trank jeden Morgen Tee mit dem Uhrmacher.|Незнакомка каждое утро пила чай с часовщиком.", false], ["Der Uhrmacher freute sich über die genauen Uhren.|Часовщик радовался точным часам.", false], ["Er wollte wieder Besuch haben.|Он хотел, чтобы к нему снова заходили.", true]]),
    ],
  },
  {
    id: "b1-07", text: "Bevor, während, nachdem", title: say("До, во время и после"), cover: "Uhr", tone: "rose",
    tasks: [
      rule({ title: say("Что было раньше?"), text: say("После этих слов глагол стоит в конце. С *nachdem* первое действие уже закончилось, поэтому оно стоит на шаг глубже в прошлом: *hatte gegessen*."), table: { head: [say("слово"), say("когда?"), say("пример")], rows: [["bevor", say("до этого"), "Bevor ich gehe, mache ich das Licht aus."], ["während", say("в то же время"), "Während ich koche, höre ich Musik."], ["nachdem", say("после этого"), "Nachdem ich gegessen hatte, schlief ich ein."]] } }),
      choose([["… man ins kalte Wasser springt, sollte man sich abkühlen.", "+Bevor", "Nachdem"], ["… Paul die Tür geöffnet hatte, sah er das Chaos.", "Während", "+Nachdem"], ["… die anderen tanzten, saß Mia allein in der Küche.", "+Während", "Nachdem"], ["Lies den Vertrag genau, … du ihn unterschreibst!", "+bevor", "nachdem"], ["Ich kann nicht arbeiten, … du so laut singst.", "bevor", "+während"]], pickWord),
      fill(["Nachdem alle {gegessen} hatten, spülten wir ab.|Когда все поели, мы помыли посуду.", "Nachdem der Regen aufgehört {hatte}, kam die Sonne heraus.|Когда дождь закончился, выглянуло солнце.", "Nachdem sie nach Hause gekommen {war}, rief sie ihre Mutter an.|Придя домой, она позвонила маме.", "Nachdem die Gäste gegangen {waren}, räumten wir auf.|Когда гости ушли, мы навели порядок."], { extra: ["haben"] }),
      order(["Nachdem der Wecker geklingelt hatte, blieb Kira noch fünf Minuten liegen.|Когда прозвенел будильник, Кира полежала ещё пять минут.", "Während sie frühstückte, las sie ihre Nachrichten.|За завтраком она читала сообщения.", "Bevor sie aus dem Haus ging, suchte sie lange ihren Schlüssel.|Перед выходом она долго искала ключ.", "Nachdem sie ihn endlich gefunden hatte, rannte sie zum Bus.|Когда он наконец нашёлся, она побежала на автобус.", "An der Haltestelle merkte sie, dass Sonntag war.|На остановке она поняла, что сегодня воскресенье."], say("Утро Киры: расставь события по порядку.")),
    ],
  },
  {
    id: "b1-08", text: "Als ich klein war", title: say("Одно «когда», три слова"), cover: "Kinder", tone: "rose",
    tasks: [
      rule({ title: say("*Als, wenn* или *wann*?"), text: say("*Als* нужно для одного случая или периода в прошлом. *Wenn* подходит для того, что повторяется, а также для настоящего и будущего. *Wann* задаёт вопрос."), examples: ["Als ich fünf war, konnte ich schon lesen.|Когда мне было пять, я уже умел читать.", "Wenn ich bei Oma war, gab es immer Kuchen.|Когда я бывал у бабушки, всегда был пирог.", "Ich weiß nicht, wann er kommt.|Я не знаю, когда он придёт."] }),
      choose([["… ich das erste Mal geflogen bin, hatte ich Angst.", "+Als", "Wenn", "Wann"], ["Weißt du, … der Laden öffnet?", "als", "wenn", "+wann"], ["Jedes Mal, … es klingelte, bellte der Hund.", "als", "+wenn", "wann"], ["… Amira ein Kind war, wohnte sie am Meer.", "+Als", "Wenn", "Wann"], ["Ruf mich an, … du zu Hause bist!", "als", "+wenn", "wann"]], pickWord),
      read([{ kind: "forum", title: "Apfel", text: "Als ich mit neun Jahren nach Deutschland kam, konnte ich nur drei Wörter: „hallo“, „danke“ und „Kartoffel“. In der ersten Pause standen alle Kinder im Hof und sprachen so schnell, dass ich nichts verstand. Da kam ein Mädchen mit zwei Äpfeln zu mir und gab mir einen. „Apfel“, sagte sie. „Apfel“, sagte ich. Von da an brachte sie jeden Tag etwas anderes mit: eine Birne, ein Brötchen, einmal sogar eine Paprika. Nach einem Monat kannte ich alle Wörter vom Markt. Heute arbeite ich als Koch, und das Mädchen von damals ist meine beste Freundin." }], [], say("Прочитай, как Омар учил немецкий.")),
      truth([["Omar sprach schon gut Deutsch, als er ankam.|Когда Омар приехал, он уже хорошо говорил по-немецки.", false], ["Das Mädchen half ihm, neue Wörter zu lernen.|Девочка помогала ему учить новые слова.", true], ["Sie brachte jeden Tag einen Apfel mit.|Она каждый день приносила яблоко.", false], ["Die beiden sind heute noch befreundet.|Они дружат до сих пор.", true]]),
    ],
  },
  {
    id: "b1-09", text: "Weißt du, ob …?", title: say("Вопрос внутри предложения"), cover: "Fahrplan", tone: "blue",
    tasks: [
      rule({ title: say("Наше «ли» это *ob*"), text: say("Если в вопросе есть *wo, wann* или *warum*, это слово остаётся. Если нет, появляется *ob*. Глагол в обоих случаях уходит в конец."), examples: ["Ich weiß nicht, ob sie kommt.|Я не знаю, придёт ли она.", "Können Sie mir sagen, wo der Ausgang ist?|Вы не подскажете, где выход?"] }),
      choose([["Hast du Hunger?", "+Er fragt, ob ich Hunger habe.", "Er fragt, ob habe ich Hunger.", "Er fragt, dass ich Hunger habe."], ["Wann beginnt der Kurs?", "Sie möchte wissen, wann beginnt der Kurs.", "+Sie möchte wissen, wann der Kurs beginnt."], ["Ist das Museum montags offen?", "Weißt du, wenn das Museum montags offen ist?", "+Weißt du, ob das Museum montags offen ist?"]], say("Как передать этот вопрос? Выбери верный вариант."), "stacked"),
      fill(["Ich weiß nicht, {ob} ich das schaffe.|Я не знаю, справлюсь ли я.", "Wissen Sie, {wie} man zum Rathaus kommt?|Вы не знаете, как пройти к ратуше?", "Niemand versteht, {warum} er gekündigt hat.|Никто не понимает, почему он уволился.", "Hast du eine Ahnung, {wem} diese Jacke gehört?|Ты случайно не знаешь, чья это куртка?", "Frag bitte, {wie lange} die Reparatur dauert.|Спроси, пожалуйста, сколько продлится ремонт."], { extra: ["wenn"] }),
      build(["Ich frage mich, ob er noch kommt.|Интересно, придёт ли он ещё.", "Weißt du, wo mein Handy liegt?|Ты не знаешь, где лежит мой телефон?", "Können Sie mir sagen, wann wir ankommen?|Вы не скажете, когда мы приедем?"]),
    ],
  },
  {
    id: "b1-10", text: "Es macht Spaß, zu …", title: say("Инфинитив с *zu* и без *zu*"), cover: "Ball", tone: "blue",
    tasks: [
      rule({ title: say("Когда нужно *zu*?"), text: say("После *versuchen, vergessen, Lust haben* и оценок вроде *es ist schwer* перед инфинитивом стоит *zu*. Без *zu* обходятся модальные глаголы и *gehen*. Отделяемая приставка пропускает *zu* внутрь: *aufzustehen*."), examples: ["Hast du Lust, ins Kino zu gehen?|Хочешь сходить в кино?", "Ich versuche, früher aufzustehen.|Я стараюсь вставать раньше."] }),
      sort([["… zu schlafen", ["Ich versuche", "Es ist schwer", "Ich habe keine Lust", "Ich habe Angst"]], ["… schlafen", ["Ich möchte", "Ich muss", "Ich gehe", "Ich kann"]]], { how: say("Нужно ли здесь *zu*? Распредели начала предложений.") }),
      choose([["Er hat vor, nach Kanada …", "auswandern", "+auszuwandern", "zu auswandern"], ["Kannst du mir beim Umzug …?", "+helfen", "zu helfen"], ["Vergiss nicht, die Tür …!", "abschließen", "+abzuschließen", "zu abschließen"], ["Wir gehen heute Abend …", "+tanzen", "zu tanzen"], ["Es ist spannend, neue Leute …", "kennenlernen", "+kennenzulernen", "zu kennenlernen"]], pickForm),
      write({ how: say("Что тебе легко в немецком, а что трудно?"), help: ["Es ist leicht, …", "Es ist schwer, …", "Ich versuche, …", "Es macht mir Spaß, …"], lines: 3, model: "Es ist leicht, deutsche Texte zu lesen. Es ist schwer, schnell zu sprechen und alle Artikel zu behalten. Ich versuche, jeden Tag zehn neue Wörter zu lernen. Es macht mir Spaß, deutsche Lieder zu hören." }),
    ],
  },
  {
    id: "b1-11", text: "In gutem Zustand", title: say("Окончания прилагательных во всех падежах"), cover: "Altstadt", tone: "blue",
    tasks: [
      rule({ title: say("Одна подсказка на двоих"), text: say("Падеж должен быть виден один раз. Если его уже показывает артикль, прилагательному хватает *-e* или *-en*: *das kalte Wasser, mit dem kalten Wasser*. Если артикля нет, прилагательное берёт его окончание себе: *kaltes Wasser, mit kaltem Wasser*.") }),
      paradigm([nothing, "der Film", "die Serie", "das Buch"], [["wer? was?", "der {!neue} Film", "die {neue} Serie", "das {neue} Buch"], ["wen? was?", "den {neuen} Film", "die {neue} Serie", "das {neue} Buch"], ["wem?", "dem {neuen} Film", "der {neuen} Serie", "dem {neuen} Buch"], ["wessen?", "des {neuen} Films", "der {neuen} Serie", "des {neuen} Buches"]]),
      choose([["Ich trinke gern … Tee.", "grüne", "+grünen", "grüner"], ["Bei … Wetter grillen wir.", "schönen", "+schönem", "schönes"], ["Sie wohnt in einer … Straße.", "ruhige", "+ruhigen", "ruhiger"], ["… Brot riecht wunderbar.", "Frische", "+Frisches", "Frischen"], ["Wir sprechen mit … Leuten.", "nette", "+netten", "netter"]], pickForm),
      story("Verkaufe alt{en} Schreibtisch aus hell{em} Holz mit einer groß{en} Schublade. Kleiner Kratzer, sonst in gut{em} Zustand. Ideal für klein{e} Zimmer. Nur an nett{e} Menschen mit einem stark{en} Rücken, denn ich wohne im fünften Stock!", { how: say("Объявление в интернете. Допиши окончания."), extra: ["er"], size: "end" }),
    ],
  },
  {
    id: "b1-12", text: "Wegen des Regens", title: say("Родительный падеж, *wegen* и *trotz*"), cover: "Regen", tone: "blue",
    tasks: [
      rule({ title: say("Кого? Чего? Из-за чего?"), text: say("*Der* и *das* превращаются в *des*, а слово получает *-s* или *-es*. *Die* превращается в *der*, и слово не меняется. Этот падеж стоит и после *wegen* «из-за», *trotz* «несмотря на» и *während* «во время»."), table: { head: ["wer? was?", "wessen?"], rows: [["der Sturm", "des Sturms"], ["das Gewitter", "des Gewitters"], ["die Kälte", "der Kälte"], ["die Ferien", "der Ferien"]] } }),
      forms(["der Regen – wegen {!des Regens}", "das Wetter – wegen {des Wetters}", "die Hitze – wegen {der Hitze}", "der Lärm – trotz {des Lärms}", "die Pause – während {der Pause}", "das Essen – während {des Essens}"], { how: say("Напиши слово с артиклем в родительном падеже.") }),
      choose([["… des Nebels sind viele Flüge ausgefallen.", "+Wegen", "Trotz"], ["… der Kälte badet Opa jeden Morgen im See.", "Wegen", "+Trotz"], ["… einer Erkältung bleibt Mia zu Hause.", "+Wegen", "Trotz"], ["… des hohen Preises war das Konzert ausverkauft.", "Wegen", "+Trotz"]], say("Из-за или несмотря на? Выбери предлог.")),
      fill(["Das ist das Fahrrad {meines Bruders}.|Это велосипед моего брата.", "Die Farbe {der Wände} gefällt mir.|Мне нравится цвет стен.", "Am Ende {des Monats} ist das Geld weg.|К концу месяца деньги кончаются.", "Die Tochter {meiner Chefin} studiert in Graz.|Дочь моей начальницы учится в Граце."], { extra: ["meinem Bruder"] }),
    ],
  },
  {
    id: "b1-13", text: "Hier wird gebacken", title: say("Пассив: важно дело, а не человек"), cover: "Brot", tone: "violet",
    tasks: [
      rule({ title: say("«Хлеб пекут»"), text: say("Мы говорим «хлеб пекут» и не называем, кто. По-немецки для этого есть *werden* и причастие в конце, а в прошлом *wurde*. Того, кто это сделал, добавляют со словом *von*."), examples: ["Das Brot wird um vier Uhr gebacken.|Хлеб пекут в четыре часа.", "Die Brücke wurde 1890 gebaut.|Мост построили в 1890 году.", "Das Bild wurde von einem Kind gemalt.|Картину нарисовал ребёнок."] }),
      order(["Zuerst werden Mehl, Wasser und Salz gemischt.|Сначала смешивают муку, воду и соль.", "Dann wird der Teig lange geknetet.|Потом тесто долго месят.", "Danach lässt man ihn zwei Stunden ruhen.|После этого ему дают два часа отдохнуть.", "Nun wird das Brot in den Ofen geschoben.|Теперь хлеб ставят в печь.", "Zum Schluss wird es noch warm verkauft.|В конце его продают ещё тёплым."], say("Как делают хлеб? Расставь по порядку.")),
      fill(["In der Schweiz {werden} vier Sprachen gesprochen.|В Швейцарии говорят на четырёх языках.", "Das Paket {wird} morgen geliefert.|Посылку доставят завтра.", "Das Museum {wurde} letztes Jahr renoviert.|Музей отремонтировали в прошлом году.", "Gestern {wurden} im Park zehn Bäume gepflanzt.|Вчера в парке посадили десять деревьев."], { how: say("Сейчас или в прошлом, один или много? Допиши глагол."), extra: ["haben"] }),
      build(["Das Handy wurde gestern repariert.;Gestern wurde das Handy repariert.|Телефон вчера починили.", "Wann wurde dein Auto gestohlen?|Когда украли твою машину?", "Ich wurde nicht gefragt.;Gefragt wurde ich nicht.|Меня не спросили."]),
    ],
  },
  {
    id: "b1-14", text: "Obwohl und trotzdem", title: say("Хотя и всё равно"), cover: "Kaffee", tone: "violet",
    tasks: [
      rule({ title: say("Без второго «но»"), text: say("*Obwohl* значит «хотя», и глагол уходит в конец. *Trotzdem* значит «всё равно», и глагол стоит сразу после него. По-русски можно сказать «хотя …, но», а по-немецки *aber* здесь лишнее."), examples: ["Obwohl es regnet, gehen wir spazieren.|Хотя идёт дождь, мы идём гулять.", "Es regnet, trotzdem gehen wir spazieren.|Идёт дождь, но мы всё равно идём гулять."] }),
      choose([["Er ist satt, … isst er noch ein Stück Torte.", "obwohl", "+trotzdem"], ["Sie kauft das Kleid, … es viel zu teuer ist.", "+obwohl", "trotzdem"], ["Ich kenne den Film schon, … komme ich mit.", "obwohl", "+trotzdem"], ["… er kaum trainiert, gewinnt er oft.", "+Obwohl", "Trotzdem"]], pickWord),
      match([["Obwohl die Sonne scheint,", "ist es eiskalt."], ["Der Kaffee war kalt.", "Trotzdem hat er ihn getrunken."], ["Obwohl sie Angst vor Hunden hat,", "streichelt sie unseren Dackel."], ["Die Prüfung war schwer.", "Trotzdem haben alle bestanden."]], { how: halves }),
      build(["Ich bin müde, obwohl ich lange geschlafen habe.|Я чувствую себя уставшей, хотя долго спала.", "Es war spät, trotzdem haben wir weitergetanzt.;Es war spät, wir haben trotzdem weitergetanzt.|Было поздно, но мы всё равно танцевали дальше.", "Obwohl er krank ist, geht er arbeiten.|Хотя он болеет, он ходит на работу."]),
    ],
  },
  {
    id: "b1-15", text: "Worauf wartest du?", title: say("Глаголы с предлогами"), cover: "Haltestelle", tone: "violet",
    tasks: [
      rule({ title: say("Учи глагол вместе с предлогом"), text: say("Предлог часто не такой, как в русском: *warten auf* «ждать», *denken an* «думать о». О вещах спрашивают *worauf? woran?* и отвечают *darauf, daran*. О людях говорят *auf wen? auf ihn*."), examples: ["Worauf wartest du? – Auf den Bus.|Чего ты ждёшь? – Автобус.", "Auf wen wartest du? – Auf meinen Bruder.|Кого ты ждёшь? – Брата."] }),
      match([["denken", "an die Kindheit"], ["sich interessieren", "für Kunst"], ["sich ärgern", "über den Lärm"], ["träumen", "von einer Weltreise"], ["teilnehmen", "an einem Kurs"], ["aufpassen", "auf die Kinder"]], { how: say("Какое продолжение подходит? Обрати внимание на падеж.") }),
      choose([["… freust du dich? – Auf den Urlaub.", "+Worauf", "Worüber", "Auf wen"], ["… hast du geträumt? – Von meiner Oma.", "Wovon", "+Von wem", "Woran"], ["Hast du die Blumen gegossen? – Nein, ich habe nicht … gedacht.", "+daran", "darauf", "davon"], ["Wartet Kira auf Jonas? – Ja, sie wartet …", "darauf", "+auf ihn", "für ihn"]], pickWord),
      story("Sonntags schalte ich mein Handy aus. Zuerst war das schwer: Ich habe ständig {an} meine Nachrichten gedacht und mich {über} die Stille geärgert. Aber man gewöhnt sich {an} alles! Jetzt freue ich mich die ganze Woche {auf} diesen Tag. Ich kümmere mich {um} den Garten und treffe mich {mit} Freunden. Meine Kinder interessieren sich plötzlich {für} Brettspiele. Und wenn mich jemand dringend braucht? Der klingelt einfach an der Tür.", { how: say("Воскресенье без телефона. Допиши предлоги."), extra: ["von"] }),
    ],
  },
  {
    id: "b1-16", text: "Seit, vor, in", title: say("Назад, через и уже"), cover: "Jahr", tone: "violet",
    tasks: [
      rule({ title: say("Два года назад или через два года?"), text: say("С *seit* глагол стоит в настоящем времени, потому что действие ещё продолжается. После *seit, vor* и *in* здесь нужен дательный падеж."), table: { head: [say("немецкий"), say("смысл")], rows: [["vor zwei Jahren", say("два года назад")], ["seit zwei Jahren", say("уже два года, и сейчас тоже")], ["in zwei Jahren", say("через два года")], ["zwei Jahre lang", say("два года, и это уже закончилось")], ["für zwei Jahre", say("на два года, такой план")]] } }),
      choose([["Ich lerne … drei Monaten Gitarre.", "vor", "+seit", "in"], ["Wir haben uns … einer Woche kennengelernt.", "+vor", "seit", "für"], ["… zehn Minuten beginnt der Film, beeil dich!", "Vor", "Seit", "+In"], ["Sie geht … ein Jahr nach Chile, dann kommt sie zurück.", "+für", "seit", "vor"], ["Er hat zwei Stunden … auf dich gewartet.", "+lang", "seit", "vor"]], pickWord),
      fill(["{Ab} morgen esse ich keinen Zucker mehr.|С завтрашнего дня я больше не ем сахар.", "Die Bibliothek ist {bis} 20 Uhr geöffnet.|Библиотека открыта до 20 часов.", "{Zwischen} Weihnachten und Neujahr ist das Büro geschlossen.|Между Рождеством и Новым годом офис закрыт.", "Wir treffen uns {gegen} sechs, vielleicht etwas später.|Мы встречаемся около шести, может быть, чуть позже.", "{Innerhalb} einer Stunde war alles ausverkauft.|В течение часа всё раскупили."], { extra: ["lang"] }),
      build(["Ich bin vor_einem_Monat umgezogen.;Vor_einem_Monat bin ich umgezogen.|Месяц назад я переехала.", "Seit_wann kennst du ihn?|Давно ты его знаешь?", "Er kommt in_einer_Stunde zurück.;In_einer_Stunde kommt er zurück.|Он вернётся через час."]),
    ],
  },
  {
    id: "b1-17", text: "Das Vorstellungsgespräch", title: say("Собеседование"), cover: "Vertrag", tone: "orange",
    tasks: [
      dialogue(["Frau Berg: Erzählen Sie uns bitte kurz etwas über {sich}.|Расскажите нам, пожалуйста, коротко о себе.", "Amira: Ich bin Köchin und habe fünf Jahre in einer Kantine {gearbeitet}.|Я повар и пять лет работала в столовой.", "Frau Berg: Was sind Ihre {Stärken}?|Какие у вас сильные стороны?", "Amira: Ich bleibe ruhig, auch wenn es {stressig} wird.|Я сохраняю спокойствие, даже когда начинается суета.", "Frau Berg: Haben Sie noch {Fragen} an uns?|У вас есть к нам вопросы?", "Amira: Ja, wie lange {dauert} die Probezeit?|Да, сколько длится испытательный срок?"], { extra: ["mich"] }),
      read([{ kind: "notice", title: "Buchhandlung sucht Verstärkung", text: "Die Buchhandlung am Markt sucht ab März eine freundliche Person für den Verkauf (20 Stunden pro Woche). Sie lesen gern und sprechen gern mit Menschen? Erfahrung ist schön, aber nicht nötig: Wir zeigen Ihnen alles. Samstags arbeiten wir alle, dafür haben Sie montags frei. Schicken Sie uns Ihren Lebenslauf und erzählen Sie uns, welches Buch Sie zuletzt begeistert hat." }], [], say("Прочитай объявление о работе.")),
      choose([["Muss man schon im Verkauf gearbeitet haben?", "Ja, unbedingt.", "+Nein, das ist nicht nötig."], ["Welcher Tag ist immer frei?", "der Samstag", "+der Montag"], ["Was soll man in der Bewerbung erzählen?", "+welches Buch man toll fand", "wie viel man verdienen möchte"]]),
      write({ how: say("Напиши в этот книжный магазин."), points: [say("Кто ты и где ты сейчас работаешь или учишься?"), say("Почему тебе подходит эта работа?"), say("Какая книга тебе понравилась?")], lines: 4, model: "Guten Tag, mein Name ist Jonas Lindner, und ich studiere Geschichte. Ich lese jeden Tag und unterhalte mich gern über Bücher. Zuletzt hat mich ein Roman über eine Reise nach Island begeistert. Könnte ich mich bei Ihnen vorstellen? Meinen Lebenslauf finden Sie im Anhang." }),
    ],
  },
  {
    id: "b1-18", text: "Wohnung gesucht", title: say("Ищем квартиру"), cover: "Wohnung", tone: "orange",
    tasks: [
      read([{ kind: "notice", title: "2 Zimmer mit Balkon", text: "54 m², vierter Stock ohne Aufzug, 690 Euro warm. Haustiere sind erlaubt." }, { kind: "notice", title: "WG-Zimmer in der Altstadt", text: "16 m², möbliert, ab sofort frei. Wir sind zu dritt und kochen gern zusammen." }, { kind: "notice", title: "Haus am Stadtrand", text: "Fünf Zimmer, Garten und Garage. Der Bus hält vor der Tür. Nur an Familien." }], [[say("У тебя нет мебели, зато есть желание жить в компании."), "B"], [say("У тебя кошка, а лестница тебя не пугает."), "A"], [say("Вас пятеро, и детям нужно место для игр."), "C"]], say("Прочитай объявления. Какое тебе подходит?")),
      match([["die Kaution", say("залог, который потом вернут")], ["die Nebenkosten", say("отопление, вода и вывоз мусора")], ["die Vermieterin", say("та, кто сдаёт квартиру")], ["die Besichtigung", say("встреча, чтобы посмотреть квартиру")], ["der Mietvertrag", say("документ, который подписывают")]], { how: say("Что значит это слово?") }),
      order(["Krüger, guten Tag!|Крюгер, добрый день!", "Guten Tag, mein Name ist Haddad. Ist die Wohnung noch frei?|Добрый день, моя фамилия Хаддад. Квартира ещё свободна?", "Ja. Möchten Sie sie ansehen?|Да. Хотите её посмотреть?", "Sehr gern. Passt es Ihnen morgen?|С удовольствием. Вам удобно завтра?", "Morgen leider nicht, aber am Donnerstag um fünf.|Завтра, к сожалению, нет, а вот в четверг в пять можно.", "Das geht. Dann bis Donnerstag!|Подходит. Тогда до четверга!"], say("Расставь реплики разговора по порядку.")),
      write({ how: say("Напиши хозяйке дома с садом."), points: [say("Кто будет там жить?"), say("Спроси, сколько стоит аренда с отоплением."), say("Предложи день, чтобы посмотреть дом.")], lines: 4, model: "Sehr geehrte Frau Sommer, wir sind eine Familie mit drei Kindern und suchen ein Haus mit Garten. Wie hoch ist die Miete mit Heizung? Könnten wir das Haus am Samstag ansehen? Mit freundlichen Grüßen Omar Haddad" }),
    ],
  },
  {
    id: "b1-19", text: "Das funktioniert nicht!", title: say("Жалоба в магазине"), cover: "Kassenbon", tone: "orange",
    tasks: [
      match([["Die Uhr geht nach.", say("Она показывает неверное время.")], ["Das Display hat einen Riss.", say("На экране трещина.")], ["Ein Teil fehlt.", say("В коробке не всё.")], ["Die Schuhe drücken.", say("В них больно ходить.")]], { how: say("В чём проблема? Соедини.") }),
      dialogue(["Kundin: Guten Tag, ich möchte diesen Mixer {zurückgeben}.|Здравствуйте, я хочу вернуть этот миксер.", "Verkäufer: Was {stimmt} denn nicht damit?|А что с ним не так?", "Kundin: Er wird nach einer Minute {heiß} und geht aus.|Через минуту он нагревается и выключается.", "Verkäufer: Haben Sie den {Kassenbon} dabei?|Чек у вас с собой?", "Kundin: Ja, hier. Ich habe ihn erst vor einer {Woche} gekauft.|Да, вот он. Я купила его всего неделю назад."], { extra: ["Rechnung"] }),
      sort([[say("вежливо"), ["Könnten Sie mir bitte helfen?", "Es tut mir leid, aber …", "Ich hätte eine Frage."]], [say("грубо"), ["Das ist doch Schrott!", "Jetzt beeilen Sie sich mal!", "Haben Sie keine Augen im Kopf?"]]], { how: say("Как это звучит? Распредели фразы.") }),
      write({ how: say("В интернет-магазине был заказан синий рюкзак, а пришёл красный. Напиши в магазин."), points: [say("Когда был сделан заказ?"), say("В чём проблема?"), say("Чего ты хочешь?")], lines: 4, model: "Guten Tag, am 2. Mai habe ich bei Ihnen einen blauen Rucksack bestellt. Heute ist das Paket gekommen, aber der Rucksack ist rot. Könnten Sie mir bitte den richtigen schicken? Wie kann ich den roten zurückgeben? Mit freundlichen Grüßen Lena Voss" }),
    ],
  },
  {
    id: "b1-20", text: "Du solltest mehr schlafen", title: say("Здоровые привычки и советы"), cover: "Äpfel", tone: "orange",
    tasks: [
      rule({ title: say("Совет или приказ?"), text: say("*Du musst* звучит как приказ, *du solltest* как дружеский совет. Ещё мягче сказать *An deiner Stelle würde ich …*, «на твоём месте»."), examples: ["Du solltest mehr Wasser trinken.|Тебе стоит пить больше воды.", "An deiner Stelle würde ich zum Arzt gehen.|На твоём месте я бы пошёл к врачу."] }),
      sort([["gesund", ["zu Fuß gehen", "genug schlafen", "viel Gemüse essen"]], ["ungesund", ["rauchen", "den ganzen Tag sitzen", "jeden Tag Limonade trinken"]]], { how: say("Полезно или вредно? Распредели.") }),
      read([{ kind: "news", title: "Klein anfangen", text: "Jeden Januar nehmen sich viele Menschen zu viel vor: Sie wollen täglich joggen, nie wieder Schokolade essen und um fünf Uhr aufstehen. Im Februar ist meistens alles vergessen. Warum? Weil der Plan zu groß war. Besser ist es, klein anzufangen. Wer mehr lesen will, sollte mit einer Seite am Abend beginnen. Wer Sport machen möchte, stellt am besten schon abends die Schuhe vor die Tür. Außerdem braucht eine neue Gewohnheit einen festen Platz im Tag, zum Beispiel direkt nach dem Zähneputzen. Und wenn man es einmal vergisst? Kein Problem, morgen geht es weiter." }], [], say("Прочитай статью о привычках.")),
      choose([["Warum klappen viele Pläne nicht?", "Die Menschen sind faul.", "+Die Menschen wollen zu viel auf einmal."], ["Wie fängt man am besten mit dem Lesen an?", "+mit einer Seite pro Tag", "mit einem ganzen Buch pro Woche"], ["Was soll man tun, wenn man es einmal vergisst?", "sich einen neuen Plan ausdenken", "+am nächsten Tag einfach weitermachen"]]),
      write({ how: say("Подруга весь день сидит за компьютером, и у неё болит спина. Дай три совета."), help: ["Du solltest …", "An deiner Stelle würde ich …", "Versuch doch mal, …"], lines: 3, model: "Du solltest jede Stunde kurz aufstehen. An deiner Stelle würde ich in der Mittagspause spazieren gehen. Versuch doch mal, zweimal pro Woche schwimmen zu gehen." }),
    ],
  },
  {
    id: "b1-21", text: "Jemand, niemand, irgendwo", title: say("Кто-то, никто, где-нибудь"), cover: "jemand", tone: "red",
    tasks: [
      rule({ title: say("Одного «не» достаточно"), text: say("По-русски отрицаний два: «никто не знает». По-немецки хватает одного: *Niemand weiß es*. Ещё одно *nicht* здесь будет ошибкой."), table: { head: [nothing, say("неизвестно, кто или что"), say("отрицание")], rows: [["wer?", "jemand", "niemand"], ["was?", "etwas, irgendetwas", "nichts"], ["wo?", "irgendwo", "nirgendwo"], ["wann?", "irgendwann", "nie"]] } }),
      choose([[say("Я никого не знаю."), "Ich kenne niemanden nicht.", "+Ich kenne niemanden."], [say("Он никогда ничего не забывает."), "+Er vergisst nie etwas.", "Er vergisst nie nichts."], [say("Здесь никто не живёт."), "+Hier wohnt niemand.", "Hier wohnt nicht jemand."]], say("Какой перевод верный?")),
      fill(["Hat {jemand} meine Brille gesehen?|Кто-нибудь видел мои очки?", "Ich habe meinen Schal {irgendwo} liegen lassen.|Я где-то забыла свой шарф.", "{Irgendwann} möchte ich nach Island reisen.|Когда-нибудь я хочу съездить в Исландию.", "Im Kühlschrank ist {nichts} mehr.|В холодильнике больше ничего нет.", "Sie hat {niemandem} davon erzählt.|Она никому об этом не рассказала."], { extra: ["jemanden"] }),
      build(["Ich habe dich nirgendwo gefunden.;Nirgendwo habe ich dich gefunden.;Dich habe ich nirgendwo gefunden.|Я нигде тебя не нашёл.", "Niemand hat mir etwas gesagt.;Mir hat niemand etwas gesagt.|Никто мне ничего не сказал.", "Hast du irgendetwas gehört?|Ты что-нибудь слышал?"]),
    ],
  },
  {
    id: "b1-22", text: "Und dann war die Tür zu", title: say("Рассказываем историю"), cover: "Tür", tone: "red",
    tasks: [
      match([["zuerst", say("сначала")], ["plötzlich", say("вдруг")], ["zum Glück", say("к счастью")], ["kurz darauf", say("вскоре после этого")], ["schließlich", say("в конце концов")], ["seitdem", say("с тех пор")]], { how: say("С этими словами рассказ становится живым. Соедини с переводом.") }),
      story("{Letzten} Herbst wollte Jonas auf dem Balkon nur kurz eine Decke ausschütteln. Da machte es {plötzlich} klack, und die Tür war zu. Von außen konnte man sie nicht öffnen, und sein Handy lag in der Küche. {Zuerst} lachte er, aber nach zehn Minuten war ihm kalt. Er wickelte sich in die Decke und rief um Hilfe, doch {niemand} hörte ihn. Nach einer halben Stunde sah ihn endlich die Nachbarin. {Zum Glück} hatte sie einen Schlüssel für seine Wohnung, und {kurz darauf} saß Jonas mit heißem Tee auf dem Sofa. {Seitdem} steckt er sein Handy immer ein, auch wenn er nur auf den Balkon geht.", { extra: ["Nächsten"] }),
      truth([["Jonas hatte sein Handy in der Hand.|Телефон был у Йонаса в руке.", false], ["Er musste länger als zwanzig Minuten warten.|Ему пришлось ждать больше двадцати минут.", true], ["Die Nachbarin konnte seine Wohnung öffnen.|Соседка смогла открыть его квартиру.", true], ["Jonas geht nie wieder auf den Balkon.|Йонас больше никогда не выходит на балкон.", false]]),
      write({ how: say("Расскажи короткую историю, которая случилась с тобой."), help: ["Letzten Sommer …", "Plötzlich …", "Zum Glück …", "Seitdem …"], lines: 5, model: "Letzten Sommer fuhr ich mit dem Zug nach Wien und schlief ein. Plötzlich wachte ich auf und merkte, dass wir schon in Budapest waren. Zum Glück war das Wetter schön, und ich hatte Zeit. Ich blieb einen Tag dort und aß den besten Kuchen meines Lebens. Seitdem stelle ich mir im Zug immer einen Wecker." }),
    ],
  },
  {
    id: "b1-23", text: "Bohrmaschine statt Buch", title: say("Читаем новости"), cover: "Nachrichten", tone: "red",
    tasks: [
      read([{ kind: "news", title: "Bohrmaschine statt Buch", text: "Neustadt. Wer ein Loch in die Wand bohren will, geht jetzt in die Bibliothek. Seit Montag kann man dort nicht nur Bücher ausleihen, sondern auch Werkzeug, Zelte und eine Nähmaschine. „Eine Bohrmaschine wird in ihrem ganzen Leben oft nur wenige Minuten benutzt“, sagt die Leiterin Hanna Vogt. „Warum soll sie dann in jedem Keller liegen?“ Alle 80 Gegenstände wurden von Bürgern gespendet. Am ersten Tag standen die Menschen bis auf die Straße. Am beliebtesten war übrigens nicht das Werkzeug, sondern ein Waffeleisen: Es ist bis Weihnachten ausgebucht." }], [], say("Прочитай новость.")),
      choose([["Was ist neu in der Bibliothek?", "+Man kann dort auch Dinge ausleihen.", "Man kann dort Werkzeug kaufen.", "Man kann dort nähen lernen."], ["Woher kommen die Sachen?", "aus einem Geschäft", "+von den Menschen in der Stadt", "aus anderen Bibliotheken"], ["Was wollten die meisten haben?", "die Bohrmaschine", "ein Zelt", "+das Waffeleisen"]], undefined, "stacked"),
      fill(["Das Fest {findet} am Samstag im Stadtpark statt.|Праздник пройдёт в субботу в городском парке.", "Nach {Angaben} der Polizei wurde niemand verletzt.|По данным полиции, никто не пострадал.", "Die neue Brücke soll im Mai {eröffnet} werden.|Новый мост должны открыть в мае.", "{Laut} Wetterbericht wird es am Wochenende stürmisch.|По прогнозу погоды, в выходные будет сильный ветер."], { how: say("Так пишут в новостях. Дополни предложения."), extra: ["Angabe"] }),
      write({ how: say("Напиши короткую новость о своём городе."), help: ["Seit gestern …", "… wurde eröffnet.", "Nach Angaben …"], lines: 3, model: "Seit gestern hat unsere Stadt ein neues Schwimmbad. Es wurde in zwei Jahren gebaut und am Sonntag eröffnet. Nach Angaben der Stadt kamen schon am ersten Tag tausend Gäste." }),
    ],
  },
  {
    id: "b1-24", text: "Sehr geehrte Frau Weber", title: say("Официальное письмо"), cover: "Unterschriften", tone: "red",
    tasks: [
      rule({ title: say("Запятая, а не восклицательный знак"), text: say("После обращения стоит запятая, и текст начинается с маленькой буквы. *Sie, Ihnen* и *Ihr* всегда пишутся с большой. В конце, после *Mit freundlichen Grüßen*, запятой нет."), examples: ["Sehr geehrte Frau Weber, ich schreibe Ihnen wegen des Kurses.|Уважаемая госпожа Вебер, пишу Вам по поводу курса."] }),
      sort([[say("другу"), ["Hallo Paul!", "Meld dich mal!", "Bis bald!"]], [say("в учреждение"), ["Sehr geehrter Herr Novak,", "Ich freue mich auf Ihre Antwort.", "Mit freundlichen Grüßen"]]], { how: say("Кому так пишут? Распредели фразы.") }),
      order(["Sehr geehrter Herr Novak,|Уважаемый господин Новак,", "ich habe mich für Ihren Deutschkurs am Montag angemeldet.|я записалась на Ваш курс немецкого по понедельникам.", "Leider muss ich montags seit dieser Woche länger arbeiten.|К сожалению, с этой недели по понедельникам я работаю дольше.", "Wäre es deshalb möglich, in den Kurs am Mittwoch zu wechseln?|Нельзя ли поэтому перейти в группу по средам?", "Vielen Dank im Voraus für Ihre Hilfe!|Заранее спасибо за помощь!", "Mit freundlichen Grüßen|С уважением"], say("Расставь части письма по порядку.")),
      write({ how: say("В твоей квартире уже три дня не работает отопление. Напиши хозяину дома, господину Краузе."), points: [say("Опиши проблему."), say("Попроси прислать мастера."), say("Напиши, когда ты бываешь дома.")], lines: 5, model: "Sehr geehrter Herr Krause, in meiner Wohnung funktioniert seit drei Tagen die Heizung nicht. Könnten Sie bitte einen Handwerker schicken? Ich bin täglich ab 17 Uhr zu Hause. Vielen Dank im Voraus! Mit freundlichen Grüßen Anna Wolkowa" }),
    ],
  },
  {
    id: "b1-25", text: "Das kann ich!", title: say("Вот что ты теперь умеешь"), cover: "super", tone: "green",
    tasks: [
      choose([["Das ist der Film, … alle reden.", "über dem", "+über den", "den über"], ["Ich spare, … mir ein Rad zu kaufen.", "damit", "+um", "dass"], ["Wenn ich du …, würde ich Nein sagen.", "bin", "war", "+wäre"], ["Weißt du, … die Post noch offen ist?", "wenn", "+ob", "dass"], ["… des Regens kamen viele Gäste.", "+Trotz", "Obwohl", "Trotzdem"], ["Die Fotos … gestern gemacht.", "werden", "+wurden", "haben"]], pickForm),
      fill(["{Als} ich jung war, gab es noch kein Internet.|Когда я был молодым, интернета ещё не было.", "Hast du Lust, heute essen {zu} gehen?|Хочешь сегодня сходить поужинать?", "Mich hat leider {niemand} gefragt.|Меня, к сожалению, никто не спросил.", "Ich kümmere mich {um} die Getränke.|Я позабочусь о напитках."], { extra: ["wenn"] }),
      check([say("объяснить, зачем и несмотря на что."), say("рассказать историю по порядку."), say("написать официальное письмо."), say("сказать, что было бы, если бы …")]),
    ],
  },
]
