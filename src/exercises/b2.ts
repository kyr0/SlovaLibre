import {
  build, check, choose, dialogue, fill, forms, match, nothing, order, paradigm, read, rule, say, sort, story, truth, write,
  type Sheet,
} from "./sheet"

const pickForm = say("Which form is right?", "Welche Form ist richtig?")
const pickWord = say("Which word fits?", "Welches Wort passt?")
const sameMeaning = say("Connect what means the same.", "Verbinde, was dasselbe bedeutet.")
/** Written language, opinions and arguments, a topic per sheet. Stored answers belong to an ID and a place on the sheet, so keep both. */
export const b2Sheets: Sheet[] = [
  {
    id: "b2-01", ru: "Читающий человек", title: say("Present participles", "Partizipien der Gegenwart"), cover: "книги", tone: "teal",
    tasks: [
      rule({ title: say("One word for a relative clause", "Ein Wort für einen Relativsatz"), text: say("This form belongs to written language. Take the they form, drop т and add щий: читают, читающий.", "Diese Form gehört zur Schriftsprache. In der они-Form ersetzt du т durch щий: читают, читающий."), examples: ["человек, который читает|a person who is reading|ein Mensch, der liest", "читающий человек|a person who is reading|ein lesender Mensch"] }),
      forms(["работают – {!работающий}", "живут – {живущий}", "говорят – {говорящий}", "играют – {играющий}", "ищут – {ищущий}", "спят – {спящий}"], { how: say("Form the participle.", "Bilde das Partizip.") }),
      match([["люди, живущие в деревне", "люди, которые живут в деревне"], ["студент, говорящий по-китайски", "студент, который говорит по-китайски"], ["фирма, продающая мебель", "фирма, которая продаёт мебель"], ["дети, играющие во дворе", "дети, которые играют во дворе"]], { how: sameMeaning }),
      choose([["Я знаю женщину, … в этом доме.", "живущая", "+живущую", "живущей"], ["Мы помогли туристам, … гостиницу.", "+ищущим", "ищущие", "ищущих"], ["Он родился в городе, … на берегу моря.", "+стоящем", "стоящий", "стоящего"]], pickForm),
    ],
  },
  {
    id: "b2-02", ru: "Написавший роман", title: say("Past participles for the doer", "Partizipien der Vergangenheit"), cover: "музей", tone: "teal",
    tasks: [
      rule({ title: say("Who did it?", "Wer hat es getan?"), text: say("Л at the end of the past form becomes вший: читал, читавший. After a consonant you add ший: принёс, принёсший.", "Aus л am Ende der Vergangenheitsform wird вший: читал, читавший. Nach einem Konsonanten kommt ший dazu: принёс, принёсший."), examples: ["писатель, написавший роман|the writer who wrote the novel|der Schriftsteller, der den Roman geschrieben hat"] }),
      forms(["написал – {!написавший}", "купил – {купивший}", "приехал – {приехавший}", "потерял – {потерявший}", "помог – {помогший}", "спас – {спасший}"], { how: say("Form the participle.", "Bilde das Partizip.") }),
      choose([["Писатель, … этот роман, живёт в Омске.", "+написавший", "написавшая"], ["Пассажиры, … на поезд, взяли такси.", "+опоздавшие", "опоздавший"], ["Вот девочка, … первый приз.", "+получившая", "получивший"], ["Девушка, … сейчас песню, – моя сестра.", "спевшая", "+поющая"]], say("Which participle fits?", "Welches Partizip passt?")),
      build(["Мы поблагодарили врача, спасшего ребёнка.|We thanked the doctor who had saved the child.|Wir haben dem Arzt gedankt, der das Kind gerettet hat.", "Учёный, открывший вирус, получил премию.|The scientist who discovered the virus received a prize.|Der Forscher, der das Virus entdeckt hat, bekam einen Preis."]),
    ],
  },
  {
    id: "b2-03", ru: "Построен, открыта, написано", title: say("What has been done", "Was gemacht worden ist"), cover: "дом", tone: "teal",
    tasks: [
      rule({ title: say("Short and long", "Kurz und lang"), text: say("The short form states a result: дом построен. The long form stands with a noun: дом, построенный дедом. Who did it is in the instrumental.", "Die kurze Form nennt ein Ergebnis: дом построен. Die lange Form gehört zu einem Nomen: дом, построенный дедом. Wer es getan hat, steht im Instrumental.") }),
      forms(["написать – {!написан}", "построить – {построен}", "сделать – {сделан}", "открыть – {открыт}", "закрыть – {закрыт}", "купить – {куплен}"], { how: say("Write the short form for он.", "Schreib die kurze Form für он.") }),
      choose([["Музей … сто лет назад.", "+основан", "основана", "основаны"], ["Эта картина … в Италии.", "написан", "+написана", "написано"], ["Все билеты …", "продан", "продано", "+проданы"], ["Письмо … вчера.", "отправлен", "+отправлено", "отправлена"]], pickForm),
      match([["письмо, написанное Машей", "письмо, которое написала Маша"], ["дом, построенный дедом", "дом, который построил дед"], ["песня, спетая детьми", "песня, которую спели дети"], ["вещи, забытые в поезде", "вещи, которые забыли в поезде"]], { how: sameMeaning }),
    ],
  },
  {
    id: "b2-04", ru: "Читая и прочитав", title: say("While doing, after doing", "Während und nachdem"), cover: "завтрак", tone: "teal",
    tasks: [
      rule({ title: say("Two actions, one person", "Zwei Handlungen, eine Person"), text: say("The ending я means at the same time, the ending в means before that. The same person must do both.", "Die Endung я heißt „gleichzeitig“, die Endung в heißt „vorher“. Beides muss dieselbe Person tun."), examples: ["Завтракая, он слушает радио.|While having breakfast, he listens to the radio.|Beim Frühstücken hört er Radio.", "Позавтракав, он пошёл на работу.|After having breakfast, he went to work.|Nachdem er gefrühstückt hatte, ging er zur Arbeit."] }),
      forms(["читать – {!читая}", "слушать – {слушая}", "говорить – {говоря}", "сделать – {сделав}", "купить – {купив}", "узнать – {узнав}"], { how: say("Form the word with я or в.", "Bilde die Form mit я oder в.") }),
      choose([["… домой, я встретил на улице соседа.", "+Возвращаясь", "Вернувшись"], ["… домой, я сразу лёг спать.", "Возвращаясь", "+Вернувшись"], ["… экзамен, она поехала на море.", "Сдавая", "+Сдав"], ["Он сидел молча, … в окно.", "+глядя", "поглядев"]], say("At the same time or before?", "Gleichzeitig oder vorher?")),
      choose([["Когда я открыл дверь, я увидел кота.", "+Открыв дверь, я увидел кота.", "Открыв дверь, меня увидел кот."], ["Когда он работает, он не разговаривает.", "+Работая, он не разговаривает.", "Поработав, он не разговаривает."]], say("Which sentence means the same and is correct?", "Welcher Satz bedeutet dasselbe und ist richtig?"), "stacked"),
    ],
  },
  {
    id: "b2-05", ru: "Вопрос обсуждается", title: say("The passive", "Das Passiv"), cover: "компьютер", tone: "rose",
    tasks: [
      rule({ title: say("Still going on or done?", "Noch dabei oder schon fertig?"), text: say("What is being done takes ся. What has been done takes the short form.", "Was gerade gemacht wird, steht mit ся. Was gemacht ist, steht in der kurzen Form."), examples: ["Дом строится.|The house is being built.|Das Haus wird gebaut.", "Дом построен.|The house has been built.|Das Haus ist gebaut."] }),
      match([["Рабочие строят мост.", "Мост строится рабочими."], ["Рабочие построили мост.", "Мост построен рабочими."], ["Студенты обсуждают план.", "План обсуждается студентами."], ["Студенты обсудили план.", "План обсуждён студентами."]], { how: sameMeaning }),
      choose([["Сейчас здесь … новая школа.", "построена", "+строится"], ["Эта школа … год назад.", "+построена", "строится"], ["Как … это слово?", "+пишется", "написано"], ["Вчера вопрос был наконец …", "решается", "+решён"]], pickForm),
      fill(["Здесь {говорят} по-немецки.|German is spoken here.|Hier wird Deutsch gesprochen.", "Вход {запрещён}.|No entry.|Eintritt verboten.", "Хлеб {печётся} каждое утро.|The bread is baked every morning.|Das Brot wird jeden Morgen gebacken.", "Магазин {закрывается} через десять минут.|The shop closes in ten minutes.|Das Geschäft schließt in zehn Minuten."], { extra: ["запрещена"] }),
    ],
  },
  {
    id: "b2-06", ru: "На мой взгляд", title: say("Giving an opinion", "Die eigene Meinung sagen"), cover: "чат", tone: "rose",
    tasks: [
      sort([[say("You are sure.", "Du bist dir sicher."), ["я уверен", "несомненно", "очевидно"]], [say("You are not sure.", "Du bist dir nicht sicher."), ["мне кажется", "возможно", "вряд ли"]]], { how: say("How sure are you? Sort.", "Wie sicher bist du dir? Sortiere.") }),
      fill(["По {моему} мнению, это ошибка.|In my opinion, this is a mistake.|Meiner Meinung nach ist das ein Fehler.", "С моей {точки} зрения, он прав.|From my point of view, he is right.|Aus meiner Sicht hat er recht.", "Я {придерживаюсь} другого мнения.|I hold a different opinion.|Ich bin anderer Meinung.", "Мне {кажется}, что спешить не стоит.|It seems to me that we should not rush.|Mir scheint, wir sollten nichts überstürzen."], { extra: ["точка"] }),
      match([["Телефоны на уроках нужно запретить:", "они отвлекают учеников."], ["Городу нужны парки:", "людям хочется тишины и воздуха."], ["Работать из дома удобно:", "не нужно тратить время на дорогу."], ["Учить языки полезно:", "это тренирует память."]], { how: say("Which reason fits?", "Welche Begründung passt?") }),
      write({ how: say("Should buses and trains be free? Give your opinion and two reasons.", "Sollten Bus und Bahn kostenlos sein? Schreib deine Meinung und zwei Gründe."), help: ["На мой взгляд, …", "Во-первых, …", "Во-вторых, …"], lines: 5, model: "На мой взгляд, автобусы и трамваи должны быть бесплатными. Во-первых, тогда на улицах станет меньше машин. Во-вторых, это поможет людям, у которых мало денег." }),
    ],
  },
  {
    id: "b2-07", ru: "Согласен? Не совсем", title: say("Agreeing and disagreeing", "Zustimmen und widersprechen"), cover: "команда", tone: "rose",
    tasks: [
      sort([[say("yes", "ja"), ["Верно!", "Вы правы.", "Согласен."]], [say("yes and no", "teils, teils"), ["Отчасти.", "Не совсем.", "Когда как."]], [say("no", "nein"), ["Неправда!", "Я против.", "Ни за что!"]]], { how: say("Does the person agree? Sort.", "Stimmt die Person zu? Sortiere.") }),
      match([["Давайте отложим встречу.", "Хорошо, но не дольше чем на неделю."], ["Этот фильм скучный.", "А мне он, наоборот, понравился."], ["Все молодые люди ленивые.", "Нельзя так обобщать."], ["Здесь душно.", "Да, давайте откроем окно."]], { how: say("Which reply fits?", "Welche Antwort passt?") }),
      order(["Давай поедем в отпуск на машине.|Let’s go on holiday by car.|Lass uns mit dem Auto in den Urlaub fahren.", "Честно говоря, я против: дорога займёт два дня.|To be honest, I am against it: the journey takes two days.|Ehrlich gesagt bin ich dagegen: Die Fahrt dauert zwei Tage.", "Зато мы сможем останавливаться где захотим.|But we could stop wherever we like.|Dafür könnten wir anhalten, wo wir wollen.", "Верно. А если поехать поездом и взять машину там?|True. What if we go by train and rent a car there?|Stimmt. Und wenn wir mit dem Zug fahren und dort ein Auto mieten?", "Отличный компромисс! Так и сделаем.|A great compromise! Let’s do that.|Ein guter Kompromiss! So machen wir es."], say("Put the discussion in order.", "Bring die Diskussion in die richtige Reihenfolge.")),
      write({ how: say("You disagree. Reply politely.", "Du bist anderer Meinung. Antworte höflich."), situation: "Я считаю, что летние каникулы слишком длинные.", help: ["Я вас понимаю, но …", "Не могу согласиться, потому что …", "Предлагаю …"], lines: 4, model: "Я вас понимаю, но не могу согласиться. Летом жарко, и учиться трудно. Кроме того, детям нужно время, чтобы отдохнуть. Предлагаю летние кружки для тех, кому скучно." }),
    ],
  },
  {
    id: "b2-08", ru: "Несмотря на дождь", title: say("Although, despite, nevertheless", "Obwohl, trotz, trotzdem"), cover: "ветер", tone: "rose",
    tasks: [
      rule({ title: say("Sentence or noun?", "Satz oder Nomen?"), text: say("A sentence follows хотя, a noun in the accusative follows несмотря на. Тем не менее starts a new thought.", "Nach хотя steht ein Satz, nach несмотря на ein Nomen im Akkusativ. Тем не менее beginnt einen neuen Gedanken."), examples: ["Хотя шёл дождь, мы гуляли.|Although it was raining, we went for a walk.|Obwohl es regnete, gingen wir spazieren.", "Несмотря на дождь, мы гуляли.|Despite the rain, we went for a walk.|Trotz des Regens gingen wir spazieren."] }),
      choose([["… снег, матч состоялся.", "Хотя", "+Несмотря на"], ["… шёл снег, матч состоялся.", "+Хотя", "Несмотря на"], ["Он был болен. … он пришёл.", "Хотя", "+Тем не менее"], ["… усталость, она улыбалась.", "Тем не менее", "+Несмотря на"]], pickWord),
      fill(["Как бы {трудно} ни было, не сдавайся!|However hard it is, don’t give up!|So schwer es auch ist, gib nicht auf!", "Что бы {ни} случилось, позвони мне.|Whatever happens, call me.|Was auch passiert, ruf mich an.", "Он молод, {зато} у него много идей.|He is young, but he has lots of ideas.|Er ist jung, hat dafür aber viele Ideen.", "Она придёт, {даже} если будет занята.|She will come even if she is busy.|Sie kommt, selbst wenn sie viel zu tun hat."], { extra: ["не"] }),
      build(["Несмотря на погоду, мы хорошо отдохнули.;Несмотря на погоду, отдохнули мы хорошо.|Despite the weather, we had a good rest.|Trotz des Wetters haben wir uns gut erholt.", "Хотя было поздно, никто не ушёл.|Although it was late, nobody left.|Obwohl es spät war, ging niemand."]),
    ],
  },
  {
    id: "b2-09", ru: "Во-первых, кроме того, итак", title: say("Giving a text its structure", "Einen Text gliedern"), cover: "анкета", tone: "blue",
    tasks: [
      sort([[say("order", "Reihenfolge"), ["во-первых", "затем", "наконец"]], [say("one more point", "noch ein Punkt"), ["кроме того", "более того", "к тому же"]], [say("conclusion", "Schluss"), ["таким образом", "следовательно", "итак"]]], { how: say("What are these words for? Sort.", "Wozu dienen diese Wörter? Sortiere.") }),
      story("Я за велосипеды в городе. {Во-первых}, они не загрязняют воздух. {Во-вторых}, велосипед дешевле машины. {Кроме} того, ездить на нём полезно для здоровья. {Однако} зимой это не всегда удобно. Таким {образом}, городу нужны и велосипеды, и хорошие автобусы.", { extra: ["вместо"] }),
      match([["с одной стороны,", "с другой стороны"], ["не только,", "но и"], ["чем больше,", "тем лучше"], ["либо сегодня,", "либо завтра"]], { how: say("These come in pairs. Connect them.", "Diese Ausdrücke treten paarweise auf. Verbinde sie.") }),
      write({ how: say("Town or country: where is life better? Use words from this sheet.", "Stadt oder Land: Wo lebt man besser? Benutze Wörter von diesem Blatt."), lines: 5, model: "С одной стороны, в городе больше работы и интересных мест. С другой стороны, в деревне тише и воздух чище. Кроме того, там дешевле жильё. Таким образом, всё зависит от того, что для вас важнее." }),
    ],
  },
  {
    id: "b2-10", ru: "О двух, с тремя", title: say("Numbers in all cases", "Zahlen in allen Fällen"), cover: "лифт", tone: "blue",
    tasks: [
      paradigm([nothing, "два", "три", "пять"], [["чего?", "{!двух}", "{трёх}", "{пяти}"], ["чему?", "{двум}", "{трём}", "{пяти}"], ["чем?", "{двумя}", "{тремя}", "{пятью}"], ["о чём?", "о {двух}", "о {трёх}", "о {пяти}"]]),
      choose([["Я живу с … друзьями.", "двух", "+двумя", "двум"], ["На встречу пришло около … человек.", "пятьдесят", "+пятидесяти", "пятьюдесятью"], ["К … часам всё будет готово.", "+трём", "трёх", "тремя"], ["Мы выбирали из … вариантов.", "четыре", "+четырёх", "четырьмя"]], pickForm),
      match([["полтора часа", say("an hour and a half", "anderthalb Stunden")], ["оба брата", say("both brothers", "beide Brüder")], ["обе сестры", say("both sisters", "beide Schwestern")], ["двое детей", say("two children", "zwei Kinder")], ["вдвоём", say("just the two of us", "zu zweit")]]),
      fill(["Нам не хватает {двух} стульев.|We are two chairs short.|Uns fehlen zwei Stühle.", "Она говорит на {трёх} языках.|She speaks three languages.|Sie spricht drei Sprachen.", "Магазин открыт с {девяти} до семи.|The shop is open from nine to seven.|Das Geschäft ist von neun bis sieben geöffnet.", "Мы ехали больше {полутора} часов.|We travelled for more than an hour and a half.|Wir waren mehr als anderthalb Stunden unterwegs."], { extra: ["тремя"] }),
    ],
  },
  {
    id: "b2-11", ru: "Нельзя войти, нельзя входить", title: say("Forbidden or impossible?", "Verboten oder unmöglich?"), cover: "вход", tone: "blue",
    tasks: [
      rule({ title: say("One word, two meanings", "Ein Wort, zwei Bedeutungen"), text: say("With the imperfective, нельзя means that something is forbidden, with the perfective that it is impossible.", "Mit dem unvollendeten Aspekt heißt нельзя „es ist verboten“, mit dem vollendeten „es geht nicht“."), examples: ["Сюда нельзя входить.|You must not go in here.|Hier darf man nicht hinein.", "Сюда нельзя войти.|You cannot get in here.|Hier kommt man nicht hinein."] }),
      choose([["Здесь нельзя переходить улицу.", say("+forbidden", "verboten"), say("impossible", "unmöglich")], ["Эту задачу нельзя решить.", say("forbidden", "verboten"), say("+impossible", "unmöglich")], ["В музее нельзя трогать картины.", say("+forbidden", "verboten"), say("impossible", "unmöglich")], ["Дверь нельзя открыть: ключ сломан.", say("forbidden", "verboten"), say("+impossible", "unmöglich")]], say("What does нельзя mean here?", "Was heißt нельзя hier?")),
      fill(["Смотри не {опоздай}!|Mind you are not late!|Komm bloß nicht zu spät!", "Не {звони} мне по ночам!|Don’t call me at night!|Ruf mich nachts nicht an!", "Тебе не стоит {волноваться}.|There is no need for you to worry.|Du brauchst dir keine Sorgen zu machen.", "Мне пора {уходить}.|It is time for me to leave.|Ich muss jetzt los."], { how: say("Imperfective or perfective? Complete.", "Unvollendet oder vollendet? Ergänze."), extra: ["позвони"] }),
      write({ how: say("Write four rules for the kitchen at work.", "Schreib vier Regeln für die Küche im Büro."), help: ["Нельзя …", "Не забудьте …", "Не оставляйте …"], lines: 4, model: "На кухне нельзя курить. Не забудьте помыть за собой посуду. Не оставляйте еду в холодильнике на неделю. Последний выключает свет." }),
    ],
  },
  {
    id: "b2-12", ru: "Мне не спится", title: say("Sentences without a subject", "Sätze ohne Subjekt"), cover: "ночь", tone: "blue",
    tasks: [
      rule({ title: say("It happens to me", "Es geschieht mir"), text: say("Many states have no subject in Russian. The person stands in the dative, the verb in the neuter or in the он form.", "Viele Zustände haben im Russischen kein Subjekt. Die Person steht im Dativ, das Verb in der он- oder оно-Form."), examples: ["Мне удалось.|I managed it.|Es ist mir gelungen.", "Ему приходится ждать.|He has to wait.|Er muss warten."] }),
      match([["Мне не спится.", say("I can’t get to sleep.", "Ich kann nicht einschlafen.")], ["Мне всё равно.", say("I don’t mind either way.", "Mir ist es egal.")], ["Мне хочется домой.", say("I feel like going home.", "Ich möchte am liebsten nach Hause.")], ["Мне повезло.", say("I was lucky.", "Ich hatte Glück.")], ["Мне не до шуток.", say("I am in no mood for jokes.", "Mir ist nicht nach Scherzen zumute.")]]),
      choose([["… удалось найти работу.", "Он", "+Ему", "Его"], ["Нам часто … ждать.", "должны", "+приходится", "можем"], ["Мне сегодня не …", "сплю", "+спится", "спит"], ["Тебе … извиниться.", "+следует", "должен", "обязан"]], pickWord),
      fill(["В комнате {пахнет} кофе.|The room smells of coffee.|Im Zimmer riecht es nach Kaffee.", "Зимой рано {темнеет}.|In winter it gets dark early.|Im Winter wird es früh dunkel.", "Здесь {дует}, закрой окно!|There is a draught, close the window!|Hier zieht es, mach das Fenster zu!", "Мне {пришлось} извиниться.|I had to apologise.|Ich musste mich entschuldigen."], { extra: ["пришёл"] }),
    ],
  },
  {
    id: "b2-13", ru: "Зависеть от, привыкнуть к", title: say("Verbs with fixed prepositions", "Verben mit festen Präpositionen"), cover: "розетка", tone: "violet",
    tasks: [
      sort([["от", ["зависеть", "отказаться", "отличаться"]], ["к", ["привыкнуть", "готовиться", "стремиться"]], ["на", ["надеяться", "жаловаться", "влиять"]]], { how: say("Which preposition belongs to which verb?", "Welche Präposition gehört zu welchem Verb?") }),
      choose([["Всё зависит от …", "погоду", "+погоды", "погоде"], ["Он привык к …", "+шуму", "шума", "шумом"], ["Мы надеемся на твою …", "помощи", "+помощь", "помощью"], ["Она интересуется …", "искусство", "+искусством", "искусству"]], pickForm),
      fill(["Он отказался {от} помощи.|He refused the help.|Er hat die Hilfe abgelehnt.", "Дети готовятся {к} экзамену.|The children are preparing for the exam.|Die Kinder bereiten sich auf die Prüfung vor.", "Соседи жалуются {на} шум.|The neighbours are complaining about the noise.|Die Nachbarn beschweren sich über den Lärm.", "Она участвует {в} конкурсе.|She is taking part in a competition.|Sie nimmt an einem Wettbewerb teil.", "Он следит {за} новостями.|He follows the news.|Er verfolgt die Nachrichten."], { how: pickWord, extra: ["о"] }),
      build(["Всё зависит от_твоего решения.;От_твоего решения зависит всё.;Всё от_твоего решения зависит.|Everything depends on your decision.|Alles hängt von deiner Entscheidung ab.", "Я не привык к_такому шуму.;К_такому шуму я не привык.|I am not used to such noise.|Ich bin so einen Lärm nicht gewohnt."]),
    ],
  },
  {
    id: "b2-14", ru: "Молодой – молодость", title: say("Building nouns", "Nomen bilden"), cover: "кубик", tone: "violet",
    tasks: [
      rule({ title: say("Endings that show the meaning", "Endungen, die etwas verraten"), text: say("They help you to understand new words.", "Sie helfen dir, neue Wörter zu verstehen."), table: { head: [say("ending", "Endung"), say("meaning", "Bedeutung"), say("example", "Beispiel")], rows: [["-ость", say("a quality, always она", "eine Eigenschaft, immer она"), "новый – новость"], ["-ение, -ание", say("an action, always оно", "eine Handlung, immer оно"), "решить – решение"], ["-тель, -ник", say("a person who does it", "eine Person, die es tut"), "писать – писатель"]] } }),
      forms(["молодой – {!молодость}", "возможный – {возможность}", "скорый – {скорость}", "изменить – {изменение}", "предложить – {предложение}", "пригласить – {приглашение}"], { how: say("Form the noun.", "Bilde das Nomen.") }),
      match([["учить", "учитель"], ["помогать", "помощник"], ["работать", "работник"], ["покупать", "покупатель"], ["читать", "читатель"]], { how: say("Who does it? Connect.", "Wer tut das? Verbinde."), variant: "across" }),
      fill(["Спасибо за {приглашение}!|Thank you for the invitation!|Danke für die Einladung!", "Поезд снижает {скорость}.|The train is slowing down.|Der Zug verringert die Geschwindigkeit.", "У нас нет другой {возможности}.|We have no other option.|Wir haben keine andere Möglichkeit.", "Это было трудное {решение}.|It was a difficult decision.|Das war eine schwere Entscheidung."], { extra: ["возможность"] }),
    ],
  },
  {
    id: "b2-15", ru: "Записать, подписать, описать", title: say("One verb, many prefixes", "Ein Verb, viele Vorsilben"), cover: "подписи", tone: "violet",
    tasks: [
      rule({ title: say("Писать and its family", "Писать und seine Familie"), text: say("A prefix can give a verb quite a new meaning.", "Eine Vorsilbe kann einem Verb eine ganz neue Bedeutung geben."), table: { head: [say("verb", "Verb"), say("meaning", "Bedeutung")], rows: [["записать", say("to write down", "aufschreiben")], ["подписать", say("to sign", "unterschreiben")], ["описать", say("to describe", "beschreiben")], ["переписать", say("to write again", "neu schreiben")], ["выписать", say("to prescribe", "verschreiben")]] } }),
      choose([["Подождите, я … ваш номер.", "+запишу", "опишу", "выпишу"], ["Врач … мне лекарство.", "подписал", "+выписал", "описал"], ["…, пожалуйста, договор здесь.", "+Подпишите", "Опишите", "Выпишите"], ["Здесь много ошибок, текст надо …", "подписать", "выписать", "+переписать"]], pickWord),
      match([["договориться", say("to come to an agreement", "sich einigen")], ["уговорить", say("to persuade someone", "jemanden überreden")], ["отговорить", say("to talk someone out of it", "jemandem etwas ausreden")], ["проговориться", say("to let a secret slip", "sich verplappern")]], { how: say("The same with говорить: connect.", "Dasselbe mit говорить: Verbinde.") }),
      fill(["Он хорошо {зарабатывает}.|He earns good money.|Er verdient gut.", "Мы {разработали} новый план.|We have developed a new plan.|Wir haben einen neuen Plan entwickelt.", "Она {проработала} там десять лет.|She worked there for ten years.|Sie hat dort zehn Jahre gearbeitet.", "Кофемашина опять не {работает}.|The coffee machine is out of order again.|Die Kaffeemaschine funktioniert schon wieder nicht."], { how: say("And with работать: complete the sentences.", "Und mit работать: Ergänze die Sätze."), extra: ["заработал"] }),
    ],
  },
  {
    id: "b2-16", ru: "Ни пуха ни пера!", title: say("Idioms and proverbs", "Redewendungen und Sprichwörter"), cover: "утка", tone: "violet",
    tasks: [
      match([["Ни пуха ни пера!", say("Good luck!", "Viel Glück!")], ["До метро рукой подать.", say("The metro is just round the corner.", "Zur U-Bahn ist es nur ein Katzensprung.")], ["как две капли воды", say("like two peas in a pod", "wie ein Ei dem anderen")], ["вешать нос", say("to be downhearted", "den Kopf hängen lassen")], ["спать без задних ног", say("to sleep like a log", "schlafen wie ein Murmeltier")]], { how: say("What does it mean? Connect.", "Was bedeutet das? Verbinde.") }),
      choose([["У тебя завтра экзамен? …", "+Ни пуха ни пера!", "Рукой подать!"], ["Сёстры похожи …", "+как две капли воды", "без задних ног"], ["После похода он спал …", "+без задних ног", "как две капли воды"], ["Не … нос, всё получится!", "+вешай", "мой"]], say("Which idiom fits?", "Welche Redewendung passt?")),
      fill(["Тише едешь – дальше {будешь}.|More haste, less speed.|Eile mit Weile.", "Без труда не вытащишь и {рыбку} из пруда.|No pain, no gain.|Ohne Fleiß kein Preis.", "Век живи – век {учись}.|Live and learn.|Man lernt nie aus.", "Старый {друг} лучше новых двух.|One old friend is better than two new ones.|Ein alter Freund ist besser als zwei neue.", "Утро {вечера} мудренее.|Sleep on it.|Schlaf erst einmal darüber."], { how: say("Complete the proverbs.", "Ergänze die Sprichwörter."), extra: ["вечер"] }),
      write({ how: say("Which proverb suits you? Say why.", "Welches Sprichwort passt zu dir? Schreib, warum."), lines: 3, model: "Мне нравится пословица «Тише едешь – дальше будешь». Я часто спешу и делаю ошибки. А когда работаю спокойно, всё получается." }),
    ],
  },
  {
    id: "b2-17", ru: "Официально и просто", title: say("Official and everyday language", "Amtssprache und Alltagssprache"), cover: "документы", tone: "orange",
    tasks: [
      match([["в связи с ремонтом", "из-за ремонта"], ["принять решение", "решить"], ["оказать помощь", "помочь"], ["в случае опоздания", "если вы опоздаете"], ["осуществлять контроль", "проверять"]], { how: say("How do you say it in plain words? Connect.", "Wie sagt man das einfach? Verbinde.") }),
      read([{ kind: "notice", title: "Уважаемые жильцы!", text: "В связи с ремонтом десятого мая с девяти до пятнадцати часов будет отключена горячая вода. Просим вас заранее подготовиться. Приносим извинения за неудобства." }], [], say("Read the notice in the hallway.", "Lies den Aushang im Treppenhaus.")),
      truth([["Горячей воды не будет весь день.|There will be no hot water all day.|Es gibt den ganzen Tag kein warmes Wasser.", false], ["Причина – ремонт.|The reason is repair work.|Der Grund ist eine Reparatur.", true], ["В шесть вечера можно принять горячий душ.|At six in the evening you can have a hot shower.|Um sechs Uhr abends kann man warm duschen.", true], ["Воду отключат без предупреждения.|The water will be cut off without warning.|Das Wasser wird ohne Vorwarnung abgestellt.", false]]),
      write({ how: say("Tell your neighbour the same in plain words.", "Schreib deiner Nachbarin dasselbe in einfachen Worten."), lines: 3, model: "Привет, Лена! Десятого мая днём не будет горячей воды: в доме ремонт. После трёх всё снова будет работать." }),
    ],
  },
  {
    id: "b2-18", ru: "Дома или в офисе?", title: say("Reading an article", "Einen Artikel lesen"), cover: "офис", tone: "orange",
    tasks: [
      read([{ kind: "news", title: "Работать дома: за и против", text: "Всё больше компаний разрешает сотрудникам работать из дома. Многие довольны: они тратят меньше времени на дорогу и чаще видят семью. Однако есть и обратная сторона. Дома труднее вовремя закончить рабочий день, а некоторым не хватает общения с коллегами. Поэтому часть фирм выбирает компромисс: три дня в офисе и два дня дома." }], [], say("Read the article.", "Lies den Artikel.")),
      truth([["Дома люди тратят больше времени на дорогу.|At home people spend more time commuting.|Wer zu Hause arbeitet, ist länger unterwegs.", false], ["Не всем хватает общения.|Not everyone gets enough contact with others.|Manchen fehlt der Austausch mit anderen.", true], ["Все фирмы закрывают офисы.|All companies are closing their offices.|Alle Firmen schließen ihre Büros.", false], ["При компромиссе дома работают два дня.|The compromise means two days at home.|Beim Kompromiss arbeitet man zwei Tage zu Hause.", true]]),
      choose([["«Обратная сторона» здесь значит …", "+недостаток", "другая улица"], ["«Вовремя» значит …", "очень поздно", "+не позже, чем нужно"], ["«Однако» значит …", "+но", "потому что"]], say("What do the words mean in the text?", "Was bedeuten die Wörter im Text?")),
      write({ how: say("Where do you prefer to work or study? Give reasons.", "Wo arbeitest oder lernst du lieber? Begründe es."), help: ["Я предпочитаю …", "Дело в том, что …", "Однако …"], lines: 4, model: "Я предпочитаю работать в офисе. Дело в том, что дома меня всё отвлекает. Кроме того, мне важно общаться с коллегами. Однако один день в неделю я с удовольствием остаюсь дома." }),
    ],
  },
  {
    id: "b2-19", ru: "Больше половины", title: say("Talking about figures", "Über Zahlen sprechen"), cover: "процента", tone: "orange",
    tasks: [
      match([["половина", say("50 percent", "50 Prozent")], ["четверть", say("25 percent", "25 Prozent")], ["каждый десятый", say("10 percent", "10 Prozent")], ["большинство", say("more than half", "mehr als die Hälfte")]], { how: say("How many are that?", "Wie viele sind das?") }),
      read([{ kind: "news", title: "Как мы ездим на работу", text: "Мы спросили сто жителей города. Сорок человек ездят на метро, двадцать пять на машине, двадцать ходят пешком, пятнадцать ездят на велосипеде." }], [], say("Read the results of the survey.", "Lies das Ergebnis der Umfrage.")),
      choose([["На метро ездит … жителей.", "+больше трети", "меньше трети"], ["На машине ездит … жителей.", "+четверть", "половина"], ["Пешком ходит каждый …", "+пятый", "десятый"], ["Велосипед выбирает … жителей.", "большинство", "+меньшинство"]], say("What fits the survey?", "Was passt zur Umfrage?")),
      fill(["Число туристов {выросло} на десять процентов.|The number of tourists grew by ten percent.|Die Zahl der Touristen ist um zehn Prozent gestiegen.", "Цены {снизились} вдвое.|Prices fell by half.|Die Preise sind um die Hälfte gesunken.", "По {сравнению} с прошлым годом стало лучше.|Compared with last year, things have improved.|Im Vergleich zum Vorjahr ist es besser geworden.", "Опрос {показал}, что люди довольны.|The survey showed that people are satisfied.|Die Umfrage hat gezeigt, dass die Leute zufrieden sind."], { extra: ["сравнение"] }),
    ],
  },
  {
    id: "b2-20", ru: "Же, ведь, разве", title: say("Small words with feeling", "Kleine Wörter mit Gefühl"), cover: "ухо", tone: "orange",
    tasks: [
      rule({ title: say("They change the tone", "Sie verändern den Ton"), text: say("The facts stay the same, the feeling does not.", "Der Inhalt bleibt gleich, das Gefühl nicht."), table: { head: [say("word", "Wort"), say("feeling", "Gefühl")], rows: [["же", say("insisting: “but I told you”", "Nachdruck: „Ich hab’s dir doch gesagt“")], ["ведь", say("a reason everyone knows: “after all”", "bekannter Grund: „schließlich“")], ["разве", say("doubt: “do you really think so?”", "Zweifel: „Stimmt das denn?“")], ["неужели", say("great surprise: “no, really?”", "großes Staunen: „Ist das wahr?“")]] } }),
      choose([["… ты не знал? Все об этом говорят!", "+Разве", "Же", "Ведь"], ["Не ругай его, он … ещё ребёнок.", "разве", "+ведь", "неужели"], ["Я … тебе говорил!", "+же", "разве", "неужели"], ["… уже весна? Как быстро!", "Ведь", "+Неужели", "Же"]], pickWord),
      match([["Я же тебя просил!", say("You are annoyed.", "Du ärgerst dich.")], ["Ну что ты, не плачь!", say("You comfort someone.", "Du tröstest jemanden.")], ["Вот это да!", say("You are impressed.", "Du bist beeindruckt.")], ["Ещё чего!", say("You refuse firmly.", "Du lehnst entschieden ab.")]], { how: say("What do you express with it? Connect.", "Was drückst du damit aus? Verbinde.") }),
      dialogue(["Оля: {Неужели} ты всё съел?|Did you really eat everything?|Hast du wirklich alles aufgegessen?", "Дима: Ты {же} сама сказала: угощайся!|But you said it yourself: help yourself!|Du hast doch selbst gesagt: Greif zu!", "Оля: Да, но не {весь} торт!|Yes, but not the whole cake!|Ja, aber doch nicht die ganze Torte!", "Дима: {Ладно}, я куплю новый.|All right, I’ll buy a new one.|Na gut, ich kaufe eine neue."], { extra: ["ли"] }),
    ],
  },
  {
    id: "b2-21", ru: "Возможно, вряд ли", title: say("How likely is it?", "Wie wahrscheinlich ist das?"), cover: "солнечно", tone: "red",
    tasks: [
      order(["Он точно придёт.|He will definitely come.|Er kommt ganz sicher.", "Он, скорее всего, придёт.|He will most likely come.|Er kommt höchstwahrscheinlich.", "Возможно, он придёт.|He may come.|Vielleicht kommt er.", "Он вряд ли придёт.|He is unlikely to come.|Er kommt wohl kaum.", "Он ни за что не придёт.|He will not come under any circumstances.|Er kommt auf keinen Fall."], say("From sure to impossible: put the sentences in order.", "Von sicher bis ausgeschlossen: Ordne die Sätze.")),
      rule({ title: say("Wishes and gentle reproaches", "Wünsche und leise Vorwürfe"), text: say("Бы makes both possible.", "Beides geht mit бы."), examples: ["Поехать бы сейчас на море!|If only we could go to the sea now!|Ans Meer fahren, das wäre jetzt schön!", "Мог бы и позвонить!|You might at least have called!|Du hättest ruhig anrufen können!"] }),
      choose([["Если бы ты предупредил, мы бы тебя …", "подождём", "+подождали", "подождать"], ["… бы сейчас чаю!", "+Выпить", "Выпью", "Выпьем"], ["Лучше бы ты …!", "молчишь", "+молчал", "молчать"], ["Без вас мы … не справились.", "+бы", "будем", "ли"]], pickForm),
      write({ how: say("How will people live in a hundred years?", "Wie leben die Menschen in hundert Jahren?"), help: ["Скорее всего, …", "Возможно, …", "Вряд ли …"], lines: 4, model: "Скорее всего, люди будут жить дольше. Возможно, тяжёлую работу будут делать роботы. Вряд ли мы будем жить на Марсе. Но люди точно будут пить кофе." }),
    ],
  },
  {
    id: "b2-22", ru: "Чем больше, тем лучше", title: say("Fine comparisons", "Genauer vergleichen"), cover: "лестница", tone: "red",
    tasks: [
      rule({ title: say("The more, the better", "Je mehr, desto besser"), text: say("Чем …, тем … connects two comparisons. Гораздо, намного and вдвое make a comparison stronger.", "Чем …, тем … verbindet zwei Vergleiche. Гораздо, намного und вдвое verstärken einen Vergleich."), examples: ["Чем больше я сплю, тем лучше работаю.|The more I sleep, the better I work.|Je mehr ich schlafe, desto besser arbeite ich.", "Поезд намного быстрее.|The train is much faster.|Der Zug ist viel schneller."] }),
      match([["Чем громче музыка,", "тем злее соседи."], ["Чем дальше в лес,", "тем больше дров."], ["Чем раньше начнём,", "тем раньше закончим."], ["Чем меньше знаешь,", "тем крепче спишь."]], { how: say("Connect the halves of the sentences.", "Verbinde die Satzhälften.") }),
      choose([["Этот путь … короче.", "+гораздо", "очень", "самый"], ["Новый телефон … дороже старого.", "очень", "+вдвое", "самый"], ["Он … умный человек.", "+очень", "гораздо", "вдвое"], ["Это … решение из всех.", "лучше", "+лучшее", "хорошо"]], pickWord),
      build(["Чем чаще я читаю, тем лучше понимаю.|The more often I read, the better I understand.|Je öfter ich lese, desto besser verstehe ich.", "Сегодня намного теплее, чем вчера.|It is much warmer today than yesterday.|Heute ist es viel wärmer als gestern.", "Это один из_лучших фильмов.|This is one of the best films.|Das ist einer der besten Filme."]),
    ],
  },
  {
    id: "b2-23", ru: "Город и климат", title: say("Environment: comparing opinions", "Umwelt: Meinungen vergleichen"), cover: "дерево", tone: "red",
    tasks: [
      match([["изменение", "климата"], ["переработка", "мусора"], ["солнечная", "энергия"], ["общественный", "транспорт"]], { how: say("Which words go together?", "Welche Wörter gehören zusammen?"), variant: "across" }),
      read([{ kind: "forum", title: "Олег", text: "Я отказался от машины и езжу на велосипеде. Сначала было трудно, а теперь не представляю другой жизни." }, { kind: "forum", title: "Ирина", text: "Я готова сортировать мусор, но в нашем районе нет контейнеров. Пусть сначала город сделает свою работу!" }, { kind: "forum", title: "Павел", text: "Не верю, что мои пакеты что-то изменят. Больше всего воздух загрязняют заводы." }], [[say("has changed an everyday habit", "hat im Alltag etwas verändert"), "A"], [say("expects the city to act first", "möchte, dass zuerst die Stadt handelt"), "B"], [say("does not believe in small steps", "glaubt nicht an kleine Schritte"), "C"]], say("Who thinks what?", "Wer denkt was?")),
      fill(["Нужно {сортировать} мусор.|Waste should be separated.|Man sollte Müll trennen.", "Завод {загрязняет} реку.|The factory pollutes the river.|Die Fabrik verschmutzt den Fluss.", "Мы должны {беречь} природу.|We must protect nature.|Wir müssen die Natur schützen.", "Лёд {тает} всё быстрее.|The ice is melting faster and faster.|Das Eis schmilzt immer schneller."], { extra: ["бережёт"] }),
      write({ how: say("Reply to Pavel.", "Antworte Pawel."), situation: "Не верю, что мои пакеты что-то изменят.", lines: 3, model: "Павел, отчасти вы правы: заводы загрязняют воздух сильнее. Однако если миллионы людей откажутся от пакетов, разница будет заметна. К тому же так мы показываем фирмам, что нам это важно." }),
    ],
  },
  {
    id: "b2-24", ru: "Сочинение", title: say("Writing an essay", "Einen Aufsatz schreiben"), cover: "контрольная", tone: "red",
    tasks: [
      match([["тема", "Сегодня многие спорят о …"], ["аргумент за", "С одной стороны, …"], ["аргумент против", "С другой стороны, …"], ["вывод", "Итак, …"]], { how: say("Which beginning fits which part of the essay?", "Welcher Anfang passt zu welchem Teil des Aufsatzes?") }),
      order(["Сегодня многие спорят о том, нужны ли экзамены.|Today many people argue about whether exams are necessary.|Heute streiten viele darüber, ob Prüfungen nötig sind.", "С одной стороны, экзамен показывает, что человек знает.|On the one hand, an exam shows what a person knows.|Einerseits zeigt eine Prüfung, was jemand weiß.", "С другой стороны, от волнения многие забывают даже простое.|On the other hand, many people are so nervous that they forget even simple things.|Andererseits vergessen viele vor Aufregung sogar Einfaches.", "На мой взгляд, важнее работа в течение года.|In my view, the work during the year is more important.|Meiner Ansicht nach ist die Arbeit während des Jahres wichtiger.", "Итак, экзамены можно сделать короче, но не отменять.|So exams can be made shorter, but should not be abolished.|Man kann Prüfungen also kürzer machen, sollte sie aber nicht abschaffen."], say("Put the essay in order.", "Bring den Aufsatz in die richtige Reihenfolge.")),
      write({ how: say("Should homework be abolished? Write an essay with arguments on both sides.", "Sollte man Hausaufgaben abschaffen? Schreib einen Aufsatz mit Argumenten für beide Seiten."), points: [say("Introduce the topic.", "Stell das Thema vor."), say("Give one argument for and one against.", "Nenn ein Argument dafür und eins dagegen."), say("Finish with your own opinion.", "Schließ mit deiner eigenen Meinung.")], lines: 8, model: "Сегодня многие спорят о том, нужны ли домашние задания. С одной стороны, дома ученик повторяет то, что узнал в школе, и учится работать сам. С другой стороны, после уроков дети устают, и у них почти не остаётся времени на друзей и спорт. На мой взгляд, задания должны быть короткими и интересными. Итак, отменять их не стоит, но их должно быть меньше." }),
    ],
  },
  {
    id: "b2-25", ru: "Я это умею!", title: say("What you can do now", "Das kannst du jetzt"), cover: "звезда", tone: "green",
    tasks: [
      choose([["Я знаю женщину, … в этом доме.", "живущая", "+живущую", "живущей"], ["Эта школа … сто лет назад.", "построен", "+построена", "строит"], ["… домой, он сразу лёг спать.", "+Вернувшись", "Возвращаясь", "Вернувший"], ["… дождь, мы пошли гулять.", "Хотя", "+Несмотря на", "Однако"], ["Всё зависит от …", "погода", "+погоды", "погоду"], ["Чем раньше, … лучше.", "+тем", "чем", "то"]], pickForm),
      fill(["На мой {взгляд}, это хорошая идея.|In my view, this is a good idea.|Meiner Ansicht nach ist das eine gute Idee.", "С {одной} стороны, это удобно.|On the one hand, it is convenient.|Einerseits ist das praktisch.", "Мне {удалось} найти билеты.|I managed to get tickets.|Es ist mir gelungen, Karten zu bekommen.", "Он {вряд} ли успеет.|He is unlikely to make it.|Er schafft es wohl kaum."], { extra: ["удался"] }),
      check([say("give my opinion with reasons and reply to others.", "meine Meinung begründen und auf andere eingehen."), say("understand articles and official letters.", "Artikel und amtliche Schreiben verstehen."), say("write a text with a clear structure.", "einen klar gegliederten Text schreiben."), say("hear the feeling behind small words.", "das Gefühl hinter kleinen Wörtern heraushören.")]),
    ],
  },
]
