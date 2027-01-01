import {
  build, check, choose, dialogue, fill, forms, match, nothing, order, paradigm, pictureGaps, read, rule, say, sort, story, truth, write,
  type Sheet,
} from "../../../exercises/sheet"

const pickForm = say("Какая форма верна?")
const pickWord = say("Какое слово подходит?")
const sameMeaning = say("Соедини то, что значит одно и то же.")
/** Written language, opinions and arguments, a topic per sheet. Stored answers belong to an ID and a place on the sheet, so keep both. */
export const b2Sheets: Sheet[] = [
  {
    id: "b2-01", text: "Die schlafende Katze", title: say("Причастия перед существительным"), cover: "die Katze", tone: "teal",
    tasks: [
      rule({ title: say("Делает или уже сделано"), text: say("*Partizip I* (инфинитив + *d*) показывает, что действие ещё идёт. *Partizip II* показывает результат. Оба склоняются как прилагательные."), examples: ["die schlafende Katze|спящая кошка", "der frisch gebackene Kuchen|свежеиспечённый пирог"] }),
      forms(["das Kind lacht – das {!lachende} Kind", "das Wasser kocht – das {kochende} Wasser", "die Preise steigen – die {steigenden} Preise", "die Tür ist geöffnet – die {geöffnete} Tür", "der Brief ist geschrieben – der {geschriebene} Brief", "die Räder sind gestohlen – die {gestohlenen} Räder"], { how: say("Преврати глагол в причастие перед существительным.") }),
      match([["das vor zehn Jahren gebaute Haus", "das Haus, das vor zehn Jahren gebaut wurde"], ["die in Köln lebenden Studenten", "die Studenten, die in Köln leben"], ["der gestern verpasste Zug", "der Zug, den ich gestern verpasst habe"], ["die ständig steigenden Mieten", "die Mieten, die ständig steigen"]], { how: sameMeaning }),
      choose([["Sie entschuldigte sich für die … Antwort.", "+verspätete", "verspätende", "verspäteten"], ["Mit … Augen hörte das Kind zu.", "+leuchtenden", "leuchtende", "geleuchteten"], ["Der Brief lag in einer … Schublade.", "abschließenden", "+abgeschlossenen", "abgeschlossene"], ["Wir sahen einen … Film.", "gespannten", "+spannenden", "spannende"]], pickForm),
    ],
  },
  {
    id: "b2-02", text: "Das muss repariert werden", title: say("Пассив: прошлое и модальные глаголы"), cover: "die Heizung", tone: "teal",
    tasks: [
      rule({ title: say("Кто это сделал, не важно"), text: say("Пассив строится из *werden* и *Partizip II*. В перфекте вместо *geworden* стоит *worden*. После модального глагола в самом конце стоит *werden*."), table: { head: [say("время"), say("пример")], rows: [[say("настоящее"), "Die Heizung wird repariert."], ["Präteritum", "Die Heizung wurde repariert."], ["Perfekt", "Die Heizung ist repariert worden."], [say("модальный глагол"), "Die Heizung muss repariert werden."], [say("модальный глагол в прошлом"), "Die Heizung musste repariert werden."]] } }),
      match([["Man hat den Film in Prag gedreht.", "Der Film ist in Prag gedreht worden."], ["Man muss den Müll trennen.", "Der Müll muss getrennt werden."], ["Man durfte dort nicht fotografieren.", "Dort durfte nicht fotografiert werden."], ["Man renovierte die Schule.", "Die Schule wurde renoviert."]], { how: sameMeaning }),
      choose([["Die Brücke … 1998 gebaut.", "+wurde", "würde", "worden"], ["Das Formular muss bis Freitag … werden.", "ausfüllen", "+ausgefüllt", "auszufüllen"], ["Der Dieb ist gestern gefasst …", "geworden", "+worden", "werden"], ["Das Paket konnte nicht zugestellt …", "worden", "wurde", "+werden"]], pickForm),
      write({ how: say("Ты снимаешь старую квартиру. Напиши хозяйке, что нужно починить."), help: ["… muss repariert werden.", "… konnte nicht geöffnet werden.", "… ist noch nicht gestrichen worden."], lines: 5, model: "Sehr geehrte Frau Albers, in der Wohnung muss einiges gemacht werden. Die Heizung im Bad muss repariert werden, denn sie bleibt kalt. Das Küchenfenster konnte gestern nicht geöffnet werden. Auch die Wände sind noch nicht gestrichen worden. Könnten Sie bitte diese Woche jemanden schicken?" }),
    ],
  },
  {
    id: "b2-03", text: "Der Tisch ist gedeckt", title: say("Процесс и результат"), cover: "der Tisch", tone: "teal",
    tasks: [
      rule({ title: say("*wird* или *ist*?"), text: say("*werden* показывает действие, *sein* показывает готовый результат. По-русски разница такая же: «накрывают» и «накрыт»."), examples: ["Der Tisch wird gedeckt.|Стол накрывают.", "Der Tisch ist gedeckt.|Стол накрыт."] }),
      choose([["Die Karten sind ausverkauft.", say("процесс"), say("+результат")], ["Das Essen wird gerade serviert.", say("+процесс"), say("результат")], ["Der Laden ist seit Montag geschlossen.", say("процесс"), say("+результат")], ["Die Straße wird heute gesperrt.", say("+процесс"), say("результат")]], say("Процесс или результат?")),
      fill(["Ruhe, bitte: Hier {wird} gearbeitet.|Тише, пожалуйста: здесь работают.", "Alle Plätze {sind} seit Wochen reserviert.|Все места уже несколько недель как забронированы.", "Als wir ankamen, {war} der Kühlschrank schon gefüllt.|Когда мы приехали, холодильник уже был полон.", "Letztes Jahr {wurden} hier hundert Bäume gepflanzt.|В прошлом году здесь посадили сто деревьев."], { extra: ["worden"] }),
      write({ how: say("Ты уезжаешь в отпуск. Напиши соседу, что уже сделано, а что ещё нет."), help: ["… ist schon …", "… sind noch nicht …"], lines: 4, model: "Hallo Herr Yilmaz, die Fenster sind geschlossen und die Blumen sind gegossen. Der Kühlschrank ist auch schon ausgeschaltet. Nur der Müll ist noch nicht weggebracht. Könnten Sie das bitte übernehmen? Der Schlüssel liegt bei Ihnen im Briefkasten." }),
    ],
  },
  {
    id: "b2-04", text: "Das lässt sich machen", title: say("Можно и нужно без пассива"), cover: "der Akku", tone: "teal",
    tasks: [
      rule({ title: say("Три короткие замены"), text: say("Пассив с *können* часто заменяют более короткой формой. *sein + zu* значит «можно» или «нужно», смысл подсказывает ситуация."), table: { head: [say("форма"), say("смысл")], rows: [["Der Akku ist austauschbar.", say("его можно заменить")], ["Der Akku lässt sich austauschen.", say("его можно заменить")], ["Der Akku ist auszutauschen.", say("его нужно или можно заменить")]] } }),
      forms(["man kann es essen – {!essbar}", "man kann es trinken – {trinkbar}", "man kann es lesen – {lesbar}", "man kann es bezahlen – {bezahlbar}", "man kann es teilen – {teilbar}", "man kann es erreichen – {erreichbar}"], { how: say("Образуй прилагательное на *-bar*.") }),
      match([["Die Lösung ist leicht zu finden.", "Man kann die Lösung leicht finden."], ["Die Rechnung ist sofort zu bezahlen.", "Man muss die Rechnung sofort bezahlen."], ["Das Fenster lässt sich nicht öffnen.", "Man kann das Fenster nicht öffnen."], ["Der Stoff ist waschbar.", "Man kann den Stoff waschen."]], { how: sameMeaning }),
      choose([["Der Antrag ist bis Montag abzugeben.", "können", "+müssen"], ["Seine Schrift ist kaum zu lesen.", "+können", "müssen"], ["Hunde sind an der Leine zu führen.", "können", "+müssen"], ["Die Tür lässt sich nur von innen öffnen.", "+können", "müssen"]], say("Какой глагол здесь скрыт: *können* или *müssen*?")),
    ],
  },
  {
    id: "b2-05", text: "Er sagt, er habe keine Zeit", title: say("Чужие слова: косвенная речь"), cover: "die Nachrichten", tone: "rose",
    tasks: [
      rule({ title: say("Это сказал не я"), text: say("В новостях и статьях *Konjunktiv I* отделяет чужие слова от слов автора. К основе инфинитива добавь *-e*: *er habe, sie komme*. Особая форма только у *sein*: *er sei*."), examples: ["Die Sängerin sagt, sie sei sehr müde.|Певица говорит, что очень устала.", "Der Trainer meint, das Team habe gut gespielt.|Тренер считает, что команда играла хорошо."] }),
      paradigm([nothing, "sein", "haben", "werden", "können"], [["der Gast", "{!sei}", "{habe}", "{werde}", "{könne}"], ["die Gäste", "{seien}", "{hätten}", "{würden}", "{könnten}"]], { how: say("Дополни таблицу. Если форма совпадает с обычной (*sie haben*), берут *Konjunktiv II*.") }),
      choose([["Der Zeuge sagte: „Ich habe nichts gesehen.“", "+Der Zeuge sagte, er habe nichts gesehen.", "Der Zeuge sagte, er habe nichts sehen.", "Der Zeuge sagte, ich habe nichts gesehen."], ["Die Ärztin erklärte: „Der Patient ist wieder gesund.“", "Die Ärztin erklärte, der Patient seit wieder gesund.", "+Die Ärztin erklärte, der Patient sei wieder gesund.", "Die Ärztin erklärte, dass der Patient sei wieder gesund."], ["Der Mann fragte: „Wo ist der Ausgang?“", "Der Mann fragte, wo sei der Ausgang.", "Der Mann fragte, dass der Ausgang wo sei.", "+Der Mann fragte, wo der Ausgang sei."]], say("Как передать эти слова в статье?"), "stacked"),
      story("Ein Bäcker aus Ulm hat angeblich das längste Brot der Welt gebacken. Er {habe} drei Nächte nicht geschlafen, erzählte er. Das Brot {sei} über hundert Meter lang und schmecke wunderbar. Ein Foto {gebe} es leider nicht, denn er {besitze} keine Kamera. Und wo ist das Brot jetzt? Die Nachbarn {hätten} es schon aufgegessen, sagte der Bäcker.", { how: say("Дополни новость. Верить ли пекарю, решать тебе."), extra: ["seien"] }),
    ],
  },
  {
    id: "b2-06", text: "Wenn wir das gewusst hätten!", title: say("Как всё могло бы быть"), cover: "der Wecker", tone: "rose",
    tasks: [
      rule({ title: say("«Бы» о прошлом"), text: say("Русское «если бы» годится и для настоящего, и для прошлого. В немецком для прошлого нужны *hätte* или *wäre* и *Partizip II*. *wäre* берут глаголы, у которых перфект с *sein*."), examples: ["Wenn der Wecker geklingelt hätte, wären wir pünktlich gekommen.|Если бы будильник зазвонил, мы бы пришли вовремя."] }),
      choose([["Ohne deine Hilfe … wir das nie geschafft.", "+hätten", "wären", "würden"], ["Fast … er vom Fahrrad gefallen.", "hätte", "+wäre", "würde"], ["An ihrer Stelle … ich nichts gesagt.", "wäre", "würde", "+hätte"], ["Wenn es nicht geregnet …, wären wir zu Fuß gegangen.", "+hätte", "wäre", "hat"]], pickForm),
      match([["Wenn wir früher losgefahren wären,", "hätten wir den Zug noch erreicht."], ["Wenn du mich gefragt hättest,", "hätte ich sofort Ja gesagt."], ["Wenn sie den Schirm nicht vergessen hätte,", "wäre sie nicht nass geworden."], ["Wenn der Kuchen nicht verbrannt wäre,", "hätten wir ihn gegessen."]], { how: say("Соедини половины предложений.") }),
      write({ how: say("Вспомни день, когда всё пошло не по плану. Что было бы, если бы…?"), help: ["Wenn ich …, hätte ich …", "Ohne … wäre …", "Dann hätte ich aber nie …"], lines: 5, model: "Letzten Winter habe ich meinen Flug nach Wien verpasst. Wenn ich früher aufgestanden wäre, hätte ich den Bus zum Flughafen noch bekommen. Dann hätte ich aber im Nachtzug nie meine beste Freundin kennengelernt. Ohne diesen Fehler wäre mein Leben heute ein bisschen langweiliger." }),
    ],
  },
  {
    id: "b2-07", text: "Meiner Meinung nach", title: say("Выражаем мнение"), cover: "die Meinung", tone: "rose",
    tasks: [
      sort([[say("Говорящий уверен."), ["zweifellos", "auf jeden Fall", "ich bin überzeugt"]], [say("Говорящий осторожен."), ["vermutlich", "möglicherweise", "ich habe den Eindruck"]]], { how: say("Насколько уверен человек? Распредели.") }),
      fill(["Meiner {Meinung} nach sind Noten nicht so wichtig.|По-моему, оценки не так важны.", "Ich halte das {für} einen Fehler.|Я считаю это ошибкой.", "Wir sind davon {überzeugt}, dass es klappt.|Мы уверены, что всё получится.", "Es {kommt} darauf an, wer fragt.|Всё зависит от того, кто спрашивает."], { extra: ["als"] }),
      match([["Die Schule sollte später anfangen,", "denn Jugendliche schlafen morgens länger."], ["Bibliotheken bleiben wichtig,", "weil man dort kostenlos lesen kann."], ["Ein Hund tut vielen Menschen gut,", "weil er sie zum Spazierengehen bringt."], ["Man sollte weniger wegwerfen,", "denn vieles lässt sich reparieren."]], { how: say("Какой довод подходит?") }),
      write({ how: say("Нужны ли детям карманные деньги? Выскажи мнение и приведи два довода."), help: ["Meiner Meinung nach …", "Erstens …", "Zweitens …", "Es kommt darauf an, …"], lines: 5, model: "Meiner Meinung nach sollten Kinder ab etwa acht Jahren Taschengeld bekommen. Erstens lernen sie so, mit Geld umzugehen. Zweitens müssen sie selbst entscheiden, was ihnen wirklich wichtig ist. Wie viel es sein sollte, kommt auf die Familie an." }),
    ],
  },
  {
    id: "b2-08", text: "Das sehe ich anders", title: say("Соглашаемся и спорим"), cover: "der Vorschlag", tone: "rose",
    tasks: [
      sort([[say("да"), ["Genau!", "Da hast du recht.", "Das sehe ich auch so."]], [say("и да, и нет"), ["Jein!", "Teils, teils.", "Das kommt darauf an."]], [say("нет"), ["Auf keinen Fall!", "Da irrst du dich.", "Das stimmt nicht."]]], { how: say("Человек согласен? Распредели.") }),
      choose([[say("У вас с коллегой разные мнения."), "So ein Quatsch!", "+Das sehe ich etwas anders."], [say("Тебе нужно время подумать."), "+Darüber würde ich gern noch nachdenken.", "Lass mich damit in Ruhe!"], [say("Тебя неправильно поняли."), "+Da habe ich mich wohl unklar ausgedrückt.", "Hör doch mal richtig zu!"]], say("Как сказать это вежливо?"), "stacked"),
      order(["Wollen wir uns einen Hund anschaffen?|Давай заведём собаку?", "Ehrlich gesagt bin ich dagegen: Wir sind den ganzen Tag nicht zu Hause.|Честно говоря, я против: нас целый день нет дома.", "Da ist etwas dran. Und wie wäre es mit einer Katze?|В этом что-то есть. А как насчёт кошки?", "Schon besser, aber wer füttert sie, wenn wir im Urlaub sind?|Уже лучше, но кто будет её кормить, когда мы в отпуске?", "Meine Schwester, sie liebt Katzen.|Моя сестра, она обожает кошек.", "Gut, dann bin ich einverstanden.|Хорошо, тогда я не против."], say("Расставь реплики спора по порядку.")),
      write({ how: say("Ты так не считаешь. Ответь вежливо."), situation: "Sport sollte in der Schule abgeschafft werden.", help: ["Ich verstehe, dass …, aber …", "Dagegen spricht, dass …", "Wie wäre es, wenn …?"], lines: 3, model: "Ich verstehe, dass nicht alle gern Sport machen, aber ich sehe das anders. Die meisten Kinder sitzen schon genug. Gegen die Idee spricht auch, dass man beim Sport lernt, im Team zu arbeiten. Wie wäre es, wenn jeder seine Sportart selbst wählen könnte?" }),
    ],
  },
  {
    id: "b2-09", text: "Je länger, desto besser", title: say("Чем больше, тем лучше"), cover: "das Klavier", tone: "blue",
    tasks: [
      rule({ title: say("Где стоит глагол?"), text: say("После *je* глагол уходит в конец. После *desto* или *umso* идёт сравнительная степень, а сразу за ней глагол."), examples: ["Je öfter ich übe, desto besser spiele ich.|Чем чаще я занимаюсь, тем лучше играю.", "Je stärker der Kaffee ist, umso wacher werde ich.|Чем крепче кофе, тем бодрее я становлюсь."] }),
      match([["Je lauter du sprichst,", "desto weniger hören die anderen zu."], ["Je älter der Käse ist,", "desto kräftiger schmeckt er."], ["Je früher wir buchen,", "desto billiger wird der Flug."], ["Je mehr Leute mitmachen,", "desto schneller sind wir fertig."]], { how: say("Соедини половины предложений.") }),
      choose([["Je mehr ich lese, …", "+desto mehr verstehe ich.", "desto mehr ich verstehe.", "desto ich verstehe mehr."], ["Je kälter es wird, …", "umso lieber ich bleibe zu Hause.", "+umso lieber bleibe ich zu Hause.", "umso ich bleibe lieber zu Hause."], ["…, desto nervöser wurde sie.", "Je näher kam der Termin", "Je kam der Termin näher", "+Je näher der Termin kam"]], say("Где порядок слов верный?"), "stacked"),
      build(["Je weniger man weiß, desto ruhiger schläft man.;Man schläft desto ruhiger, je weniger man weiß.|Чем меньше знаешь, тем крепче спишь.", "Je länger die_Reise dauert, desto leichter sollte der_Koffer sein.;Der_Koffer sollte desto leichter sein, je länger die_Reise dauert.|Чем дольше поездка, тем легче должен быть чемодан."]),
    ],
  },
  {
    id: "b2-10", text: "Weder Fisch noch Fleisch", title: say("Парные союзы"), cover: "beides", tone: "blue",
    tasks: [
      rule({ title: say("Они ходят парами"), text: say("В *weder … noch* отрицание уже есть, поэтому второе *nicht* или *kein* лишнее. По-русски наоборот: «не люблю ни чай, ни кофе»."), table: { head: [say("союз"), say("смысл")], rows: [["sowohl … als auch", say("и …, и …")], ["nicht nur …, sondern auch", say("не только …, но и …")], ["entweder … oder", say("или …, или …")], ["weder … noch", say("ни …, ни …")], ["zwar …, aber", say("хоть и …, но …")]] } }),
      fill(["Sie spricht {weder} Englisch noch Französisch.|Она не говорит ни по-английски, ни по-французски.", "Das Hotel ist {zwar} klein, aber gemütlich.|Отель хоть и маленький, но уютный.", "Wir fahren {entweder} ans Meer oder in die Berge.|Мы поедем или на море, или в горы.", "Er kann {sowohl} kochen als auch backen.|Он умеет и готовить, и печь.", "Die Bahn ist nicht {nur} bequem, sondern auch schnell.|Поезд не только удобный, но и быстрый."], { extra: ["beide"] }),
      choose([["Ich habe weder Zeit …", "+noch Lust.", "und keine Lust.", "oder Lust."], ["Sie ist nicht nur Ärztin, …", "als auch Mutter.", "+sondern auch Mutter.", "noch Mutter."], ["Der Film war zwar lang, …", "+aber nie langweilig.", "sondern nie langweilig.", "noch langweilig."], ["Entweder kommst du jetzt mit, …", "noch bleibst du hier.", "als auch du bleibst hier.", "+oder du bleibst hier."]], say("Как закончить предложение?")),
      build(["Weder der_Chef noch die_Kollegen waren informiert.;Weder die_Kollegen noch der_Chef waren informiert.|Ни начальник, ни коллеги не были в курсе.", "Das Buch ist zwar dick, aber spannend.;Zwar ist das Buch dick, aber spannend.|Книга хоть и толстая, но захватывающая."]),
    ],
  },
  {
    id: "b2-11", text: "Einerseits, außerdem, folglich", title: say("Как построить текст"), cover: "der Bericht", tone: "blue",
    tasks: [
      sort([[say("порядок"), ["zunächst", "anschließend", "zum Schluss"]], [say("ещё один довод"), ["außerdem", "darüber hinaus", "zudem"]], [say("вывод"), ["folglich", "somit", "zusammenfassend"]]], { how: say("Для чего эти слова? Распредели.") }),
      story("Immer mehr Städte legen Gemeinschaftsgärten an. {Einerseits} bringen sie Grün in die Stadt, {andererseits} brauchen sie Platz, der auch für Wohnungen fehlt. Die Arbeit im Garten ist anstrengend. {Trotzdem} sind die meisten begeistert: Sie lernen ihre Nachbarn kennen, {außerdem} essen ihre Kinder plötzlich gern Gemüse. {Zusammenfassend} lässt sich sagen, dass schon ein kleines Beet viel verändern kann.", { extra: ["obwohl"] }),
      match([[say("введение"), "In letzter Zeit wird viel darüber diskutiert, ob …"], [say("довод за"), "Dafür spricht vor allem, dass …"], [say("возражение"), "Dagegen lässt sich einwenden, dass …"], [say("пример"), "Das zeigt sich zum Beispiel in …"], [say("вывод"), "Alles in allem bin ich der Ansicht, dass …"]], { how: say("Какая фраза подходит к какой части текста?") }),
      write({ how: say("Где лучше жить, в старом доме или в новом? Используй слова с этого листа."), lines: 6, model: "Einerseits haben alte Häuser hohe Räume und viel Charme. Andererseits sind sie im Winter oft kalt. Außerdem muss dort ständig etwas repariert werden. Trotzdem würde ich mich für ein altes Haus entscheiden. Zusammenfassend lässt sich sagen: Die Atmosphäre ist mir wichtiger als der Komfort." }),
    ],
  },
  {
    id: "b2-12", text: "Beim Kochen", title: say("Глагол становится существительным"), cover: "kochen", tone: "blue",
    tasks: [
      rule({ title: say("Большая буква и *das*"), text: say("Любой инфинитив может стать существительным: *kochen, das Kochen*. Оно всегда среднего рода. *beim* значит «во время», *zum* значит «для чего»."), examples: ["Beim Kochen höre ich Musik.|Когда я готовлю, я слушаю музыку.", "Zum Lesen brauche ich eine Brille.|Для чтения мне нужны очки."] }),
      match([["beim Essen", "während man isst"], ["nach dem Aufstehen", "wenn man aufgestanden ist"], ["vor dem Einschlafen", "bevor man einschläft"], ["zum Schneiden", "um etwas zu schneiden"]], { how: sameMeaning }),
      choose([["Ich habe mich … Fußballspielen verletzt.", "+beim", "zum", "im"], ["Dieses Wasser ist nicht … Trinken geeignet.", "beim", "+zum", "vom"], ["Vor dem … gut schütteln!", "öffnen", "+Öffnen", "geöffnet"], ["… im Treppenhaus ist verboten.", "Beim Rauchen", "Zum Rauchen", "+Das Rauchen"]], pickWord),
      fill(["Mir tut vom {Lachen} der Bauch weh.|У меня от смеха болит живот.", "Beim {Aufräumen} haben wir alte Fotos gefunden.|Во время уборки мы нашли старые фотографии.", "Nimm dir etwas zum {Lesen} mit.|Возьми с собой что-нибудь почитать.", "Das {Packen} dauert bei ihm fünf Minuten.|Чтобы собрать вещи, ему нужно пять минут."], { extra: ["lesen"], exact: true }),
    ],
  },
  {
    id: "b2-13", text: "Aufgrund des Wetters", title: say("Официальные предлоги с генитивом"), cover: "der Flughafen", tone: "violet",
    tasks: [
      rule({ title: say("Язык объявлений и новостей"), text: say("После этих предлогов стоит генитив. Существительное мужского или среднего рода получает *-s* или *-es*: *des Wetters, des Jahres*."), table: { head: [say("предлог"), say("значение")], rows: [["aufgrund", say("из-за, по причине")], ["infolge", say("в результате")], ["anlässlich", say("по случаю")], ["mithilfe", say("с помощью")], ["innerhalb", say("внутри, в течение")], ["außerhalb", say("вне, за пределами")]] } }),
      forms(["das Wetter – aufgrund {!des Wetters}", "der Sturm – infolge {des Sturms/des Sturmes}", "das Jubiläum – anlässlich {des Jubiläums}", "ein Test – mithilfe {eines Tests/eines Testes}", "eine Woche – innerhalb {einer Woche}", "die Öffnungszeiten – außerhalb {der Öffnungszeiten}"], { how: say("Поставь слово в генитив.") }),
      fill(["{Aufgrund} eines Streiks fallen heute viele Züge aus.|Из-за забастовки сегодня отменили много поездов.", "Sie bekommen {innerhalb} eines Tages eine Antwort.|Вы получите ответ в течение дня.", "{Anlässlich} ihres Geburtstags lud sie das ganze Haus ein.|По случаю дня рождения она пригласила весь дом.", "{Mithilfe} einer alten Karte fanden wir den Weg.|С помощью старой карты мы нашли дорогу.", "{Außerhalb} der Stadt sieht man mehr Sterne.|За городом видно больше звёзд."], { extra: ["obwohl"] }),
      write({ how: say("Бассейн временно закрыт. Напиши объявление для посетителей."), points: [say("Назови причину и срок."), say("Предложи замену."), say("Пригласи на открытие.")], lines: 6, model: "Sehr geehrte Gäste! Aufgrund von Bauarbeiten bleibt das Schwimmbad bis zum 30. Juni geschlossen. Während dieser Zeit können Sie mit Ihrer Karte das Freibad im Stadtpark besuchen. Anlässlich der Wiedereröffnung laden wir Sie am 1. Juli herzlich ein. Der Eintritt ist an diesem Tag frei." }),
    ],
  },
  {
    id: "b2-14", text: "Komm doch mal vorbei!", title: say("Маленькие слова с характером"), cover: "die Stimme", tone: "violet",
    tasks: [
      rule({ title: say("Меняется только тон"), text: say("Факты остаются прежними, а чувство другое. Эти слова безударные и стоят в середине предложения."), table: { head: [say("слово"), say("чувство")], rows: [["doch", say("настойчиво или дружелюбно: «ну же», «ведь»")], ["mal", say("просьба звучит легко: «покажи-ка»")], ["ja", say("это и так известно или тебя удивляет: «ведь», «же»")], ["eben", say("ничего не поделаешь: «ну что ж»")], ["denn", say("живой интерес в вопросе: «а», «же»")]] } }),
      choose([["Wie heißt du …?", "+denn", "mal", "eben"], ["Oh, es schneit …!", "denn", "+ja", "mal"], ["Alle Karten sind weg? Dann bleiben wir … zu Hause.", "denn", "+eben"], ["Setz dich …! Hier ist noch Platz.", "denn", "+doch"]], pickWord),
      match([["Mach doch endlich das Licht aus!", say("раздражение")], ["Das ist ja toll!", say("приятное удивление")], ["So ist er eben.", say("смирение: его не изменишь")], ["Was ist denn mit dir los?", say("участие: ты хочешь понять")], ["Schau mal!", say("лёгкая просьба")]], { how: say("Что ты этим выражаешь? Соедини.") }),
      dialogue(["Pia: Was ist {denn} hier passiert?|Что же тут случилось?", "Ole: Die Waschmaschine ist undicht. Das habe ich dir {doch} gestern gesagt!|Стиральная машина протекает. Я же тебе вчера говорил!", "Pia: Zeig {mal}. Vielleicht ist es nur der Schlauch.|Покажи-ка. Может, это просто шланг.", "Ole: Und wenn nicht?|А если нет?", "Pia: Dann gehen wir {eben} in den Waschsalon.|Ну что ж, тогда пойдём в прачечную."]),
    ],
  },
  {
    id: "b2-15", text: "Das dürfte klappen", title: say("Насколько это вероятно?"), cover: "Wolke", tone: "violet",
    tasks: [
      order(["Er ist zu Hause, ich habe ihn gerade gesehen.|Он дома, я его только что видела.", "Er muss zu Hause sein: Das Licht brennt.|Он наверняка дома: свет горит.", "Er dürfte zu Hause sein.|Скорее всего, он дома.", "Er könnte zu Hause sein.|Может быть, он дома.", "Er kann nicht zu Hause sein.|Не может быть, чтобы он был дома."], say("От «точно да» до «точно нет»: расставь предложения.")),
      rule({ title: say("Глагол показывает уверенность"), text: say("*muss* значит «почти наверняка», *dürfte* «вероятно», *könnte* «возможно». Предположение выражают и *wohl*, и *werden*."), examples: ["Sie muss krank sein.|Она наверняка болеет.", "Er wird wohl noch schlafen.|Он, наверное, ещё спит."] }),
      choose([[say("Музыка играет, свет горит. Дома точно кто-то есть."), "+Da muss jemand zu Hause sein.", "Da könnte jemand zu Hause sein."], [say("Может, поезд опоздает, а может, и нет."), "Der Zug muss Verspätung haben.", "+Der Zug könnte Verspätung haben."], [say("Это невозможно: она сейчас в Вене."), "+Sie kann nicht im Büro sein.", "Sie dürfte nicht im Büro sein."], [say("Думаю, нам хватит денег."), "Das Geld muss uns reichen.", "+Das Geld dürfte uns reichen."]], say("Какое предложение точно передаёт мысль?"), "stacked"),
      write({ how: say("Соседа не видно уже неделю. Что с ним? Напиши свои предположения."), help: ["Er könnte …", "Er muss …, denn …", "Wahrscheinlich …"], lines: 5, model: "Mein Nachbar könnte im Urlaub sein, denn sein Auto steht nicht vor dem Haus. Jemand muss aber seine Blumen gießen, sie sehen nämlich frisch aus. Wahrscheinlich hat er seiner Tochter den Schlüssel gegeben. Am Sonntag dürfte er zurück sein, da spielt er immer Schach." }),
    ],
  },
  {
    id: "b2-16", text: "Wer zuerst kommt", title: say("Кто, что и где в придаточных"), cover: "das Geheimnis", tone: "violet",
    tasks: [
      rule({ title: say("*wer, was, wo*"), text: say("*wer* значит «тот, кто». *was* стоит после *alles, etwas, nichts, das Beste* и после целого предложения. *wo* стоит после названия места."), examples: ["Wer Zeit hat, kann mitkommen.|Кто свободен, тот может пойти с нами.", "Das ist alles, was ich weiß.|Это всё, что я знаю.", "In dem Dorf, wo er lebt, gibt es keinen Bus.|В деревне, где он живёт, нет автобуса."] }),
      choose([["Das ist das Beste, … mir passieren konnte.", "+was", "dass", "wo"], ["In der Stadt, … sie studiert hat, kennt sie jeder.", "was", "+wo", "wer"], ["… nicht fragt, bekommt keine Antwort.", "Was", "Wen", "+Wer"], ["Er hat abgesagt, … niemanden überrascht hat.", "dass", "+was", "wer"]], pickWord),
      match([["Wer zuletzt lacht,", "lacht am besten."], ["Wer nicht wagt,", "der nicht gewinnt."], ["Wer zuerst kommt,", "mahlt zuerst."], ["Wo ein Wille ist,", "da ist auch ein Weg."], ["Was du heute kannst besorgen,", "das verschiebe nicht auf morgen."]], { how: say("Собери пословицы.") }),
      fill(["Ich habe nichts gefunden, {was} mir gefällt.|Мне ничего не понравилось.", "{Wem} das nicht schmeckt, der kann sich ein Brot machen.|Кому это не по вкусу, тот может сделать себе бутерброд.", "Dort, {wo} früher eine Fabrik stand, wachsen jetzt Bäume.|Там, где раньше стояла фабрика, теперь растут деревья.", "{Wer} den Schlüssel findet, bekommt einen Kuchen.|Кто найдёт ключ, получит пирог.", "Das ist etwas, {worüber} sie nie spricht.|Это то, о чём она никогда не говорит."], { extra: ["dass"] }),
    ],
  },
  {
    id: "b2-17", text: "Stolz auf, Angst vor", title: say("Существительные и прилагательные с предлогами"), cover: "die Angst", tone: "orange",
    tasks: [
      rule({ title: say("Учи слово вместе с предлогом"), text: say("Предлог часто не такой, как в русском. После *vor* стоит датив, после *auf* и *über* обычно аккузатив. С *an* бывает и то, и другое."), examples: ["Ich bin stolz auf dich.|Я горжусь тобой.", "Er ist neidisch auf seinen Bruder.|Он завидует брату.", "Sie hat kein Interesse an Fußball.|Футбол её не интересует."] }),
      sort([["auf", ["die Hoffnung", "die Antwort", "der Einfluss"]], ["an", ["das Interesse", "der Mangel", "die Erinnerung"]], ["vor", ["die Angst", "der Respekt", "der Schutz"]]], { how: say("Какой предлог нужен существительному?") }),
      fill(["Er leidet {unter} dem Lärm.|Он страдает от шума.", "Seit wann ist sie {in} ihren Nachbarn verliebt?|С каких пор она влюблена в соседа?", "Die Stadt ist {für} ihre Brücken bekannt.|Город известен своими мостами.", "Das hängt {mit} dem Wetter zusammen.|Это связано с погодой.", "Es handelt sich {um} einen Irrtum.|Речь идёт об ошибке."], { extra: ["gegen"] }),
      write({ how: say("О чём ты мечтаешь, чем гордишься, чего боишься?"), help: ["Ich träume von …", "Ich bin stolz auf …", "Ich habe Angst vor …"], lines: 4, model: "Ich träume von einem kleinen Café am Fluss. Stolz bin ich auf meine Geduld, denn ich spare schon seit vier Jahren darauf. Angst habe ich nur vor den vielen Formularen. Trotzdem glaube ich fest an meinen Plan." }),
    ],
  },
  {
    id: "b2-18", text: "Neu, die Neuheit, die Neugier", title: say("Как строятся существительные"), cover: "der Bauklotz", tone: "orange",
    tasks: [
      rule({ title: say("Окончание выдаёт род"), text: say("По концу слова видно и смысл, и артикль. В длинном слове артикль берут от последней части."), table: { head: [say("окончание"), say("смысл"), say("пример")], rows: [["die -ung", say("действие или результат"), "lösen – die Lösung"], ["die -heit, die -keit", say("качество"), "frei – die Freiheit"], ["die -schaft", say("отношения или группа"), "der Freund – die Freundschaft"], ["der -er", say("человек или прибор"), "drucken – der Drucker"]] } }),
      forms(["möglich – die {!Möglichkeit}", "gesund – die {Gesundheit}", "entscheiden – die {Entscheidung}", "einsam – die {Einsamkeit}", "der Nachbar – die {Nachbarschaft}", "teilnehmen – der {Teilnehmer}"], { how: say("Образуй существительное.") }),
      pictureGaps(["Regen: der Regen{schirm}|зонт", "Haus: die Haus{tür}|входная дверь", "Zahn: die Zahn{bürste}|зубная щётка", "Hand: der Hand{schuh}|перчатка", "Sonne: die Sonnen{brille}|солнечные очки", "Fahrrad: der Fahrrad{helm}|велосипедный шлем"], { how: say("На картинке первая часть слова. Допиши вторую."), extra: ["tisch"] }),
      choose([["der Stundenplan", say("+расписание уроков"), say("почасовая оплата")], ["die Hausordnung", say("уборка в доме"), say("+правила дома")], ["der Feierabend", say("+время после работы"), say("праздничный ужин")], ["das Vorurteil", say("+предубеждение"), say("первый приговор")]], say("Что значит сложное слово?")),
    ],
  },
  {
    id: "b2-19", text: "Versprechen, besprechen, entsprechen", title: say("Приставки *be-, ver-, ent-, zer-*"), cover: "der Vertrag", tone: "orange",
    tasks: [
      rule({ title: say("Они никогда не отделяются"), text: say("Эти приставки безударные, и в *Partizip II* после них нет *ge-*: *besucht, verstanden*. Смысл можно угадать, но не всегда."), table: { head: [say("приставка"), say("часто значит"), say("пример")], rows: [["be-", say("действие направлено на предмет, без предлога"), "eine Frage beantworten"], ["ver-", say("не туда, неправильно или до конца"), "sich verlaufen"], ["ent-", say("убрать, отделить"), "einen Fleck entfernen"], ["zer-", say("на части"), "ein Blatt zerreißen"]] } }),
      match([["versprechen", say("обещать")], ["besprechen", say("обсуждать")], ["entsprechen", say("соответствовать")], ["widersprechen", say("возражать")], ["sich versprechen", say("оговориться")]], { how: say("Один корень, пять смыслов. Соедини.") }),
      fill(["Die Vase ist in tausend Teile {zer}brochen.|Ваза разбилась на тысячу кусочков.", "Wir haben uns im Wald {ver}laufen.|Мы заблудились в лесу.", "Wer hat diese Insel {ent}deckt?|Кто открыл этот остров?", "Sie hat alle Fragen {be}antwortet.|Она ответила на все вопросы."], { how: say("Какой приставки не хватает?") }),
      choose([["Der alte Kühlschrank ist kaputt, wir müssen ihn …", "+entsorgen", "versorgen", "besorgen"], ["Wer … am Samstag die Kinder?", "bereut", "+betreut", "vertraut"], ["Wir haben den Bus um eine Minute …", "gepasst", "angepasst", "+verpasst"], ["Entschuldigung, ich habe mich …: Es sind fünfzig Euro, nicht fünfzehn.", "+versprochen", "besprochen", "entsprochen"]], pickWord),
    ],
  },
  {
    id: "b2-20", text: "Ich verstehe nur Bahnhof", title: say("Выражения, которые не переводят дословно"), cover: "Tomate", tone: "orange",
    tasks: [
      match([["Ich verstehe nur Bahnhof.", say("Ничего не понимаю.")], ["Das ist nur ein Katzensprung.", say("Это совсем рядом.")], ["Ich habe die Nase voll.", say("С меня хватит.")], ["Da liegt der Hund begraben.", say("Вот в чём дело.")], ["Ich drücke dir die Daumen.", say("Держу за тебя кулаки.")]], { how: say("Что это значит? Соедини.") }),
      choose([["Deine Brille liegt direkt vor dir! Hast du … auf den Augen?", "+Tomaten", "Gurken", "Zwiebeln"], ["Kino oder Theater? Das ist mir …", "Käse", "+Wurst", "Brot"], ["Das möchte ich mit dir unter vier … besprechen.", "Ohren", "Händen", "+Augen"], ["Bitte rede nicht um den heißen … herum!", "+Brei", "Tee", "Ofen"]], say("Какое слово в выражении?")),
      fill(["Er hat den Nagel auf den {Kopf} getroffen.|Он попал в самую точку.", "Drück bitte ein {Auge} zu, es war nur eine Minute.|Закрой на это глаза, это была всего минута.", "Am ersten Tag wurde sie ins kalte {Wasser} geworfen.|В первый же день ей пришлось справляться самой.", "Er hat zwei linke {Hände}, frag lieber mich.|У него всё валится из рук, лучше попроси меня."], { extra: ["Nase"] }),
      write({ how: say("Выбери одно выражение и расскажи случай, к которому оно подходит."), lines: 4, model: "An meinem ersten Tag im Deutschkurs habe ich nur Bahnhof verstanden. Die Lehrerin sprach schnell, und plötzlich lachten alle. Ich habe einfach mitgelacht. Heute verstehe ich ihre Witze wirklich." }),
    ],
  },
  {
    id: "b2-21", text: "Amtlich und alltäglich", title: say("Официально и просто"), cover: "das Formular", tone: "red",
    tasks: [
      match([["eine Entscheidung treffen", "entscheiden"], ["in Betrieb nehmen", "zum ersten Mal einschalten"], ["zur Verfügung stellen", "geben"], ["unverzüglich", "sofort"], ["bei verspäteter Ankunft", "wenn man zu spät kommt"]], { how: say("Как сказать то же самое простыми словами? Соедини.") }),
      read([{ kind: "notice", title: "Hinweise zur Ausleihe", text: "Entliehene Bücher sind spätestens nach vier Wochen zurückzugeben. Eine Verlängerung kann telefonisch oder online beantragt werden. Bei verspäteter Rückgabe wird eine Gebühr von einem Euro pro Woche erhoben. Verlorene Bücher sind zu ersetzen." }], [], say("Прочитай правила библиотеки.")),
      truth([["Nach vier Wochen muss man das Buch zurückbringen oder verlängern.|Через четыре недели книгу нужно вернуть или продлить.", true], ["Zum Verlängern muss man in die Bibliothek kommen.|Чтобы продлить срок, нужно прийти в библиотеку.", false], ["Wer ein Buch zu spät bringt, muss etwas bezahlen.|Кто вернёт книгу позже срока, должен заплатить.", true], ["Wer ein Buch verliert, muss nichts weiter tun.|Кто потеряет книгу, может ничего не делать.", false]]),
      write({ how: say("Так Йонас написал бы другу. Напиши то же самое официально, в городскую администрацию."), situation: "Hi! Freitag klappt leider nicht, bin krank. Gib mir bitte einen neuen Termin!", help: ["Sehr geehrte Damen und Herren, …", "… wegen einer Erkrankung …", "Ich bitte Sie um …"], lines: 5, model: "Sehr geehrte Damen und Herren, leider kann ich den Termin am Freitag wegen einer Erkrankung nicht wahrnehmen. Ich bitte Sie daher um einen neuen Termin in der nächsten Woche. Vielen Dank im Voraus. Mit freundlichen Grüßen Jonas Weber" }),
    ],
  },
  {
    id: "b2-22", text: "Arbeiten am Küchentisch", title: say("Читаем статью"), cover: "das Büro", tone: "red",
    tasks: [
      read([{ kind: "news", title: "Arbeiten am Küchentisch", text: "Als Familie Brandt vor drei Jahren ihr Esszimmer aufgab, hielten die Nachbarn das für verrückt. Heute arbeiten dort zwei Erwachsene, und keiner möchte zurück ins Großraumbüro. Damit sind sie nicht allein: In einer Umfrage wünschte sich mehr als die Hälfte der Beschäftigten mindestens zwei Tage Heimarbeit pro Woche.\nDie Psychologin Amira Haddad warnt allerdings vor zu viel Begeisterung. Wer immer erreichbar sei, erhole sich schlechter, sagt sie. Außerdem entstünden gute Ideen oft zufällig, etwa an der Kaffeemaschine. Ihr Rat: feste Arbeitszeiten, eine Tür, die man schließen kann, und ein gemeinsamer Tag im Büro." }], [], say("Прочитай статью.")),
      truth([["Die Brandts benutzen ihr Esszimmer jetzt als Büro.|Семья Брандт теперь использует столовую как кабинет.", true], ["Alle Befragten wollen nur noch zu Hause arbeiten.|Все опрошенные хотят работать только дома.", false], ["Frau Haddad ist grundsätzlich gegen Heimarbeit.|Госпожа Хаддад в принципе против работы из дома.", false], ["Zufällige Gespräche können zu guten Ideen führen.|Случайные разговоры могут привести к хорошим идеям.", true]]),
      choose([["„Aufgeben“ heißt hier: …", "+nicht länger nutzen", "zur Post bringen"], ["„Beschäftigte“ sind hier …", "Menschen ohne Zeit", "+Menschen mit Arbeit"], ["„Wer immer erreichbar sei, erhole sich schlechter“: Wessen Meinung ist das?", "die Meinung des Autors", "+die Meinung der Psychologin"]], say("Что это значит в тексте?"), "stacked"),
      write({ how: say("Напиши комментарий к статье. Что верно, а что нет?"), help: ["Ich stimme Frau Haddad zu, dass …", "Weniger überzeugend finde ich …", "Aus eigener Erfahrung weiß ich, …"], lines: 3, model: "Ich stimme Frau Haddad zu, dass man feste Zeiten braucht. Aus eigener Erfahrung weiß ich, wie schnell aus einem Arbeitstag ein Arbeitsabend wird. Weniger überzeugend finde ich den Satz über die Kaffeemaschine. Gute Ideen kommen mir eher unter der Dusche." }),
    ],
  },
  {
    id: "b2-23", text: "Knapp die Hälfte", title: say("Говорим о цифрах"), cover: "zwei Prozent", tone: "red",
    tasks: [
      match([["knapp die Hälfte", "48 Prozent"], ["gut ein Viertel", "27 Prozent"], ["jeder Dritte", "33 Prozent"], ["die große Mehrheit", "85 Prozent"], ["kaum jemand", "2 Prozent"]], { how: say("*knapp* значит «чуть меньше», *gut* «чуть больше». Сколько это?") }),
      read([{ kind: "news", title: "Buch oder Bildschirm?", text: "Die Stadtbibliothek hat tausend Menschen gefragt, wie sie am liebsten lesen. 620 greifen zum gedruckten Buch, 240 lesen lieber auf dem Bildschirm. 110 hören Bücher, meistens unterwegs. Dreißig gaben an, gar nicht zu lesen. Im Vergleich zum Vorjahr hat sich die Zahl der Hörer fast verdoppelt." }], [], say("Прочитай результаты опроса.")),
      choose([["Das gedruckte Buch bevorzugen …", "+gut sechzig Prozent.", "knapp sechzig Prozent.", "fast alle."], ["Auf dem Bildschirm liest …", "gut ein Viertel.", "+knapp ein Viertel.", "jeder Zweite."], ["Die Zahl der Hörer ist …", "leicht gesunken.", "gleich geblieben.", "+stark gestiegen."], ["Drei Prozent …", "+lesen überhaupt nicht.", "lesen nur unterwegs.", "hören nur Bücher."]], say("Что показал опрос?")),
      fill(["Die Mieten sind {um} zehn Prozent gestiegen.|Аренда подорожала на десять процентов.", "Die Temperatur ist {auf} dreißig Grad gestiegen.|Температура поднялась до тридцати градусов.", "{Im} Vergleich zum Vorjahr kamen mehr Gäste.|По сравнению с прошлым годом приехало больше гостей.", "Der Anteil der Radfahrer liegt {bei} zwölf Prozent.|Доля велосипедистов составляет двенадцать процентов."], { how: say("Русские «на» и «до» здесь не переводят дословно. Дополни."), extra: ["zu"] }),
    ],
  },
  {
    id: "b2-24", text: "Was kann einer allein schon tun?", title: say("Экология: разные мнения"), cover: "der Müll", tone: "red",
    tasks: [
      match([["den Müll", "trennen"], ["Energie", "sparen"], ["Bäume", "pflanzen"], ["auf das Auto", "verzichten"], ["die Heizung", "herunterdrehen"]], { how: say("Какие слова сочетаются?"), variant: "across" }),
      read([{ kind: "forum", title: "Kemal", text: "Einen Monat lang haben wir ohne Plastik eingekauft. Das war teurer und hat viel Zeit gekostet, aber unser Mülleimer blieb fast leer. Die Stofftaschen benutzen wir immer noch." }, { kind: "forum", title: "Hanna", text: "Solange jede Gurke im Laden in Folie steckt, kann ich mir solche Experimente sparen. Zuerst sollten die Hersteller umdenken." }, { kind: "forum", title: "Viktor", text: "Ich repariere lieber. Mein Toaster ist älter als ich, und in unserem Reparaturcafé haben wir letztes Jahr dreihundert Geräte vor dem Müll gerettet." }, { kind: "forum", title: "Sofia", text: "Mich stört vor allem der Ton. Wer anderen ständig ein schlechtes Gewissen macht, gewinnt niemanden für seine Sache." }], [[say("считает, что упрёки не помогают"), "D"], [say("даёт старым вещам вторую жизнь"), "C"], [say("ждёт первого шага от производителей"), "B"], [say("сохраняет часть новой привычки"), "A"]], say("Кто так думает или делает?")),
      fill(["Das Eis {schmilzt} schneller als erwartet.|Лёд тает быстрее, чем ожидалось.", "Die Stadt will den Verkehr {verringern}.|Город хочет, чтобы машин стало меньше.", "Viele Tierarten sind vom {Aussterben} bedroht.|Многим видам животных грозит вымирание."], { extra: ["schmelzt"] }),
      write({ how: say("Ответь Ханне."), situation: "Zuerst sollten die Hersteller umdenken.", help: ["Da ist etwas dran, aber …", "Je mehr …, desto …"], lines: 3, model: "Da ist etwas dran, Hanna: Die Hersteller müssen wirklich umdenken. Allerdings tun sie das nur, wenn wir anders einkaufen. Je mehr Kunden Obst ohne Folie nehmen, desto schneller ändert sich das Angebot. Fang doch einfach mit einer Stofftasche an!" }),
    ],
  },
  {
    id: "b2-25", text: "Das kann ich!", title: say("Эссе и всё, что ты теперь умеешь"), cover: "super", tone: "green",
    tasks: [
      order(["In letzter Zeit wird oft diskutiert, ob wir noch Bargeld brauchen.|В последнее время часто спорят, нужны ли нам ещё наличные.", "Für die Karte spricht, dass man damit schneller bezahlt.|В пользу карты говорит то, что ею платят быстрее.", "Andererseits funktioniert ohne Strom kein einziges Kartengerät.|С другой стороны, без электричества не работает ни один терминал.", "Außerdem verstehen Kinder mit Münzen besser, was etwas kostet.|Кроме того, с монетами детям понятнее, что сколько стоит.", "Deshalb bin ich dafür, beides zu behalten.|Поэтому я за то, чтобы сохранить и то, и другое."], say("Расставь части эссе по порядку.")),
      write({ how: say("Должны ли музеи быть бесплатными? Напиши эссе."), points: [say("Представь тему."), say("Приведи доводы за и против."), say("Закончи своим мнением.")], lines: 9, model: "In vielen Städten wird darüber diskutiert, ob Museen kostenlos sein sollten. Dafür spricht, dass dann auch Familien mit wenig Geld Kunst erleben könnten. Außerdem würden viele Besucher öfter kommen, statt einmal im Jahr durch alle Räume zu eilen. Andererseits müssen Museen ihre Räume heizen, die Bilder schützen und Mitarbeiter bezahlen. Meiner Meinung nach wäre ein Kompromiss am besten: Ein Tag pro Woche sollte für alle frei sein. So hätten alle eine Chance, und die Museen würden nicht zu viel Geld verlieren." }),
      choose([["Der Antrag … gestern abgelehnt worden.", "+ist", "hat", "wurde"], ["Sie behauptet, sie … davon nichts.", "weißt", "+wisse", "wissen"], ["Wenn du angerufen hättest, … ich dich abgeholt.", "würde", "wäre", "+hätte"], ["Je später der Abend, … die Gäste.", "so schön", "+desto schöner", "am schönsten"], ["Das Auto ist weder schnell … billig.", "+noch", "oder", "und"], ["… des schlechten Wetters blieb das Freibad geschlossen.", "Weil", "Denn", "+Aufgrund"]], pickForm),
      check([say("высказать мнение и вежливо возразить."), say("понять статью и официальное объявление."), say("передать чужие слова и сказать, что могло бы быть."), say("написать текст с ясной структурой.")]),
    ],
  },
]
