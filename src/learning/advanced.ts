import { scene, type Lesson } from "./scene"

/** Problems and plans, for level B1. */
export const plans: Lesson[] = [
scene("life-interview","A job interview","Bewerbungsgespräch","Собеседование","boss","applicant",`
neutral|Почему вы хотите работать именно у нас?|Why do you want to work here in particular?|Warum möchten Sie gerade bei uns arbeiten?
thoughtful|Мне нравится, что здесь можно многому научиться.|I like that you can learn a lot here.|Mir gefällt, dass man hier viel lernen kann.
curious|У вас есть опыт работы с людьми?|Do you have experience of working with people?|Haben Sie Erfahrung in der Arbeit mit Menschen?
happy|Да, я три года работал в гостинице.|Yes, I worked in a hotel for three years.|Ja, ich habe drei Jahre in einem Hotel gearbeitet.
curious|Когда вы могли бы начать?|When could you start?|Wann könnten Sie anfangen?
encouraging|Через месяц, если вас это устроит.|In a month, if that suits you.|In einem Monat, wenn Ihnen das passt.

именно у нас|here in particular|gerade bei uns
многому научиться|learn a lot|viel lernen
опыт работы|work experience|Berufserfahrung
в гостинице|in a hotel|in einem Hotel
через месяц|in a month|in einem Monat
вас это устроит|that suits you|das passt Ihnen
`),
scene("life-late","Forty minutes late","Vierzig Minuten zu spät","Опоздание","friend","learner",`
sad|Я жду тебя уже сорок минут!|I’ve been waiting for you for forty minutes!|Ich warte schon vierzig Minuten auf dich!
sad|Прости, автобус сломался прямо на мосту.|Sorry, the bus broke down right on the bridge.|Tut mir leid, der Bus ist mitten auf der Brücke liegen geblieben.
thoughtful|Почему ты не позвонил?|Why didn’t you call?|Warum hast du nicht angerufen?
sad|Телефон разрядился, и я не мог предупредить.|My phone died, and I couldn’t let you know.|Mein Akku war leer, und ich konnte nicht Bescheid sagen.
neutral|Хорошо, но фильм уже начался.|All right, but the film has already started.|Na gut, aber der Film hat schon angefangen.
encouraging|Тогда пойдём на следующий сеанс, я угощаю!|Then let’s go to the next showing, my treat!|Dann gehen wir in die nächste Vorstellung, ich lade dich ein!

уже сорок минут|for forty minutes now|schon vierzig Minuten
сломался|broke down|ist kaputtgegangen
телефон разрядился|my phone died|mein Akku war leer
предупредить|to let someone know|Bescheid sagen
сеанс|showing|Vorstellung
я угощаю|my treat|ich lade dich ein
`),
scene("life-flat","Renting a flat","Eine Wohnung mieten","Аренда квартиры","landlord","tenant",`
neutral|Квартира светлая, но на первом этаже.|The flat is bright, but it’s on the ground floor.|Die Wohnung ist hell, liegt aber im Erdgeschoss.
curious|А сколько она стоит вместе с отоплением?|And how much is it including heating?|Und was kostet sie mit Heizung?
neutral|Тридцать тысяч в месяц, плюс залог.|Thirty thousand a month, plus a deposit.|Dreißigtausend im Monat, dazu kommt die Kaution.
thoughtful|Это дороже, чем я рассчитывал.|That’s more expensive than I had expected.|Das ist teurer, als ich erwartet hatte.
encouraging|Можем договориться, если подпишете договор на год.|We can come to an agreement if you sign a contract for a year.|Wir können uns einigen, wenn Sie einen Vertrag für ein Jahr unterschreiben.
neutral|Хорошо, я подумаю и завтра перезвоню.|All right, I’ll think about it and call you back tomorrow.|Gut, ich überlege es mir und rufe morgen zurück.

на первом этаже|on the ground floor|im Erdgeschoss
вместе с отоплением|including heating|mit Heizung
залог|deposit|Kaution
договориться|to come to an agreement|sich einigen
договор на год|contract for a year|Vertrag für ein Jahr
перезвоню|I’ll call back|ich rufe zurück
`),
scene("life-noise","Too loud","Zu laut","Слишком громко","neighbor","learner",`
sad|Извините, у вас очень громко играет музыка.|Excuse me, your music is very loud.|Entschuldigen Sie, Ihre Musik ist sehr laut.
surprised|Ой, я не думал, что у вас слышно.|Oh, I didn’t think you could hear it.|Oh, ich dachte nicht, dass man das bei Ihnen hört.
neutral|К сожалению, стены здесь очень тонкие.|Unfortunately, the walls here are very thin.|Leider sind die Wände hier sehr dünn.
sad|Мне очень неловко, я сейчас сделаю потише.|I’m very embarrassed, I’ll turn it down right away.|Das ist mir sehr unangenehm, ich mache sofort leiser.
encouraging|Спасибо, ребёнок никак не может заснуть.|Thank you, our child just can’t fall asleep.|Danke, unser Kind kann einfach nicht einschlafen.
encouraging|Обещаю, такого больше не повторится.|I promise it won’t happen again.|Ich verspreche, das kommt nicht wieder vor.

играет музыка|music is playing|es läuft Musik
к сожалению|unfortunately|leider
стены|walls|Wände
мне очень неловко|I’m very embarrassed|das ist mir sehr unangenehm
заснуть|to fall asleep|einschlafen
обещаю|I promise|ich verspreche
`),
scene("life-lost","At the lost property office","Im Fundbüro","В бюро находок","agent","traveler",`
curious|Где вы видели рюкзак в последний раз?|Where did you last see your backpack?|Wo haben Sie den Rucksack zuletzt gesehen?
thoughtful|Кажется, я оставил его в поезде.|I think I left it on the train.|Ich glaube, ich habe ihn im Zug liegen lassen.
curious|Опишите, пожалуйста, что было внутри.|Please describe what was inside.|Beschreiben Sie bitte, was darin war.
neutral|Кошелёк, документы и старый фотоаппарат.|A wallet, documents and an old camera.|Ein Portemonnaie, Papiere und eine alte Kamera.
encouraging|Вам повезло, его вчера принёс проводник.|You’re lucky, the conductor brought it in yesterday.|Sie haben Glück, der Zugbegleiter hat ihn gestern abgegeben.
happy|Какое счастье! Передайте ему большое спасибо!|What luck! Please thank him very much!|So ein Glück! Sagen Sie ihm bitte vielen Dank!

в последний раз|the last time|zuletzt
кажется|it seems|es scheint
опишите|describe|beschreiben Sie
документы|documents|Papiere
проводник|conductor|Zugbegleiter
передайте ему|tell him|richten Sie ihm aus
`),
scene("life-habit","A new habit","Eine neue Gewohnheit","Новая привычка","friend","learner",`
surprised|Ты правда каждое утро бегаешь?|Do you really go running every morning?|Gehst du wirklich jeden Morgen laufen?
happy|Да, я постепенно привык вставать раньше.|Yes, I gradually got used to getting up earlier.|Ja, ich habe mich allmählich daran gewöhnt, früher aufzustehen.
curious|И тебе никогда не бывает лень?|And do you never feel lazy?|Und du bist nie zu faul dazu?
thoughtful|Бывает, но после пробежки у меня больше сил.|Sometimes I do, but after a run I have more energy.|Doch, manchmal, aber nach dem Laufen habe ich mehr Kraft.
thoughtful|Я тоже хочу, но боюсь, что быстро брошу.|I want to as well, but I’m afraid I’ll soon give up.|Ich will das auch, aber ich fürchte, dass ich schnell wieder aufhöre.
encouraging|Давай бегать вместе, так легче не сдаваться.|Let’s run together, that makes it easier not to give up.|Laufen wir zusammen, dann hält man leichter durch.

каждое утро|every morning|jeden Morgen
постепенно|gradually|allmählich
вставать раньше|get up earlier|früher aufstehen
после пробежки|after a run|nach dem Laufen
брошу|I’ll give up|ich höre auf
не сдаваться|not to give up|nicht aufgeben
`),
scene("life-move","Should I move?","Soll ich umziehen?","Переезжать или нет?","friend","learner",`
neutral|Мне предложили работу в другом городе.|I’ve been offered a job in another city.|Mir wurde eine Stelle in einer anderen Stadt angeboten.
curious|Поздравляю! Ты уже принял решение?|Congratulations! Have you made a decision yet?|Glückwunsch! Hast du dich schon entschieden?
thoughtful|Нет, я боюсь остаться там без друзей.|No, I’m afraid of being without friends there.|Nein, ich habe Angst, dort ohne Freunde zu sein.
encouraging|На твоём месте я бы всё-таки попробовал.|If I were you, I would still try it.|An deiner Stelle würde ich es trotzdem versuchen.
curious|А если мне там не понравится?|And if I don’t like it there?|Und wenn es mir dort nicht gefällt?
encouraging|Тогда вернёшься, зато не будешь жалеть.|Then you’ll come back, but you won’t have any regrets.|Dann kommst du zurück, aber du musst nichts bereuen.

предложили|they offered|sie haben angeboten
в другом городе|in another city|in einer anderen Stadt
поздравляю|congratulations|Glückwunsch
решение|decision|Entscheidung
на твоём месте|in your place|an deiner Stelle
жалеть|to regret|bereuen
`),
scene("life-return","Taking something back","Eine Reklamation","Возврат товара","clerk","customer",`
neutral|Слушаю вас, какая у вас проблема?|How can I help you, what problem do you have?|Was kann ich für Sie tun, welches Problem haben Sie?
sad|Я купил этот чайник вчера, а он протекает.|I bought this kettle yesterday, and it leaks.|Ich habe diesen Wasserkocher gestern gekauft, und er ist undicht.
curious|У вас сохранился чек?|Do you still have the receipt?|Haben Sie den Kassenbon noch?
neutral|Да, вот он, и гарантия тоже.|Yes, here it is, and the warranty too.|Ja, hier ist er, und die Garantie auch.
neutral|Мы можем обменять его или вернуть деньги.|We can exchange it or give you your money back.|Wir können ihn umtauschen oder Ihnen das Geld zurückgeben.
encouraging|Лучше верните деньги, я выберу другую модель.|I’d rather have my money back, I’ll choose another model.|Geben Sie mir lieber das Geld zurück, ich suche mir ein anderes Modell aus.

какая у вас проблема|what problem do you have|welches Problem haben Sie
протекает|it leaks|ist undicht
сохранился чек|the receipt is still there|der Kassenbon ist noch da
гарантия|warranty|Garantie
обменять|to exchange|umtauschen
вернуть деньги|give the money back|das Geld zurückgeben
`),
scene("life-concert","After the concert","Nach dem Konzert","После концерта","friend","learner",`
curious|Какое впечатление на тебя произвёл концерт?|What impression did the concert make on you?|Welchen Eindruck hat das Konzert auf dich gemacht?
happy|Огромное! Такого голоса я ещё не слышал.|A huge one! I’ve never heard a voice like that before.|Einen riesigen! So eine Stimme habe ich noch nie gehört.
thoughtful|А мне показалось, что звук был слишком громким.|It seemed to me that the sound was too loud.|Ich fand den Ton zu laut.
thoughtful|Зато атмосфера была просто замечательная.|But the atmosphere was simply wonderful.|Dafür war die Stimmung einfach wunderbar.
happy|Согласен, публика пела каждую песню.|I agree, the audience sang every song.|Stimmt, das Publikum hat jedes Lied mitgesungen.
encouraging|В следующий раз купим билеты заранее!|Next time we’ll buy the tickets in advance!|Nächstes Mal kaufen wir die Karten im Voraus!

впечатление|impression|Eindruck
мне показалось|it seemed to me|mir schien
слишком громким|too loud|zu laut
атмосфера|atmosphere|Stimmung
публика|audience|Publikum
заранее|in advance|im Voraus
`),
scene("life-report","The report is gone","Der Bericht ist weg","Отчёт пропал","colleague","learner",`
sad|Компьютер завис, и весь отчёт пропал!|The computer froze, and the whole report is gone!|Der Computer hängt, und der ganze Bericht ist weg!
encouraging|Не паникуй, давай сначала перезагрузим его.|Don’t panic, let’s restart it first.|Keine Panik, starten wir ihn erst einmal neu.
thoughtful|Я забыл сохранить последнюю версию.|I forgot to save the latest version.|Ich habe vergessen, die letzte Version zu speichern.
encouraging|Смотри, программа сама сохранила копию.|Look, the program saved a copy by itself.|Schau, das Programm hat selbst eine Kopie gespeichert.
happy|Ты меня спас! Как тебя отблагодарить?|You’ve saved me! How can I thank you?|Du hast mich gerettet! Wie kann ich dir danken?
happy|Угости меня кофе, и мы в расчёте!|Buy me a coffee, and we’re even!|Gib mir einen Kaffee aus, dann sind wir quitt!

компьютер завис|the computer froze|der Computer hängt
отчёт|report|Bericht
не паникуй|don’t panic|keine Panik
сохранить|to save|speichern
программа|program|Programm
угости меня кофе|buy me a coffee|gib mir einen Kaffee aus
`),
scene("life-stress","Too much stress","Zu viel Stress","Слишком много стресса","doctor","patient",`
curious|Как давно вы плохо спите?|How long have you been sleeping badly?|Seit wann schlafen Sie schlecht?
sad|Уже второй месяц, я всё время думаю о работе.|For over a month now, I think about work all the time.|Schon den zweiten Monat, ich denke ständig an die Arbeit.
curious|Вы успеваете отдыхать в выходные?|Do you find time to rest at the weekend?|Haben Sie am Wochenende Zeit, sich zu erholen?
sad|Почти нет, даже дома отвечаю на письма.|Hardly, even at home I answer emails.|Kaum, sogar zu Hause beantworte ich E-Mails.
encouraging|Советую вам выключать телефон после восьми.|I advise you to switch off your phone after eight.|Ich rate Ihnen, das Telefon nach acht auszuschalten.
encouraging|Попробую, хотя это будет нелегко.|I’ll try, although it won’t be easy.|Ich versuche es, auch wenn es nicht leicht wird.

всё время|all the time|ständig
отдыхать|to rest|sich erholen
в выходные|at the weekend|am Wochenende
отвечаю на письма|I answer emails|ich beantworte E-Mails
советую|I advise|ich rate
нелегко|not easy|nicht leicht
`),
scene("life-chores","Who does what?","Wer macht was?","Кто что делает?","partnerF","partnerM",`
sad|Мне надоело мыть посуду каждый день.|I’m fed up with doing the dishes every day.|Ich habe es satt, jeden Tag abzuwaschen.
surprised|Мы же договорились, что это твоя обязанность.|But we agreed that this is your job.|Wir hatten doch abgemacht, dass das deine Aufgabe ist.
thoughtful|Да, но теперь я работаю больше тебя.|Yes, but now I work more than you.|Ja, aber jetzt arbeite ich mehr als du.
thoughtful|Ты права, давай поделим дела заново.|You’re right, let’s divide up the chores again.|Du hast recht, teilen wir die Hausarbeit neu auf.
encouraging|Я могу готовить, если ты будешь убирать.|I can cook if you do the cleaning.|Ich kann kochen, wenn du putzt.
happy|Договорились, а в воскресенье закажем пиццу!|It’s a deal, and on Sunday we’ll order pizza!|Abgemacht, und am Sonntag bestellen wir Pizza!

мне надоело|I’m fed up|ich habe es satt
обязанность|duty|Pflicht
больше тебя|more than you|mehr als du
поделим|let’s divide|teilen wir auf
готовить|to cook|kochen
закажем пиццу|we’ll order pizza|wir bestellen Pizza
`),
]

/** Opinions and arguments, for level B2. */
export const opinions: Lesson[] = [
scene("view-office","Home or office?","Zu Hause oder im Büro?","Дома или в офисе?","colleague","learner",`
thoughtful|Начальство хочет, чтобы мы вернулись в офис.|Management wants us to come back to the office.|Die Geschäftsleitung will, dass wir ins Büro zurückkommen.
thoughtful|Странно, ведь дома мы работаем продуктивнее.|That’s odd, since we work more productively at home.|Seltsam, zu Hause arbeiten wir doch produktiver.
neutral|Они считают, что без общения страдает команда.|They think the team suffers without personal contact.|Sie meinen, dass das Team ohne den persönlichen Austausch leidet.
thoughtful|Отчасти это правда, но решать должны сотрудники.|That’s partly true, but the staff should decide.|Zum Teil stimmt das, aber entscheiden sollten die Mitarbeiter.
curious|Ты готов сказать это на собрании?|Are you prepared to say that at the meeting?|Bist du bereit, das in der Besprechung zu sagen?
encouraging|Да, если вы поддержите моё предложение.|Yes, if you all support my proposal.|Ja, wenn ihr meinen Vorschlag unterstützt.

начальство|management|Geschäftsleitung
продуктивнее|more productively|produktiver
страдает|suffers|leidet
отчасти|partly|zum Teil
сотрудники|staff|Mitarbeiter
моё предложение|my proposal|mein Vorschlag
`),
scene("view-phones","Phones at school","Handys in der Schule","Телефоны в школе","friend","learner",`
curious|Как ты относишься к запрету телефонов в школе?|What do you think of a ban on phones at school?|Was hältst du von einem Handyverbot in der Schule?
thoughtful|По-моему, запретом проблему не решить.|In my opinion, a ban won’t solve the problem.|Meiner Meinung nach löst ein Verbot das Problem nicht.
thoughtful|Но дети постоянно отвлекаются на уроках.|But children keep getting distracted in class.|Aber die Kinder lassen sich im Unterricht ständig ablenken.
thoughtful|Согласен, однако их надо учить самоконтролю.|I agree, but they have to be taught self-control.|Das stimmt, aber man muss ihnen Selbstkontrolle beibringen.
surprised|Думаешь, десятилетний ребёнок на это способен?|Do you think a ten-year-old child is capable of that?|Glaubst du, dass ein zehnjähriges Kind das schafft?
encouraging|Не сразу, но с поддержкой взрослых вполне.|Not at once, but with the support of adults, certainly.|Nicht sofort, aber mit der Unterstützung von Erwachsenen durchaus.

как ты относишься|what do you think of|was hältst du von
запретом|by a ban|durch ein Verbot
отвлекаются|they get distracted|sie lassen sich ablenken
самоконтролю|self-control|Selbstkontrolle
способен|capable|fähig
с поддержкой взрослых|with the support of adults|mit der Unterstützung von Erwachsenen
`),
scene("view-climate","To fly or not to fly?","Fliegen oder nicht?","Лететь или не лететь?","friend","learner",`
thoughtful|Я решил больше не летать из-за климата.|I’ve decided not to fly any more because of the climate.|Ich habe beschlossen, wegen des Klimas nicht mehr zu fliegen.
thoughtful|Уважаю, но один человек мало что изменит.|I respect that, but one person won’t change much.|Respekt, aber ein einzelner Mensch ändert wenig.
encouraging|Если так рассуждать, никто ничего не сделает.|If you think like that, nobody will do anything.|Wenn man so denkt, tut niemand etwas.
thoughtful|Справедливо, но главную роль играет промышленность.|Fair enough, but industry plays the main role.|Das stimmt schon, aber die Hauptrolle spielt die Industrie.
neutral|Одно другому не мешает.|The one doesn’t rule out the other.|Das eine schließt das andere nicht aus.
happy|Ладно, убедил: в Казань поедем поездом!|All right, you’ve convinced me: we’ll go to Kazan by train!|Gut, du hast mich überzeugt: Nach Kasan fahren wir mit dem Zug!

из-за климата|because of the climate|wegen des Klimas
мало что изменит|won’t change much|ändert wenig
так рассуждать|to think like that|so denken
главную роль|the main role|die Hauptrolle
промышленность|industry|Industrie
убедил|convinced|hat überzeugt
`),
scene("view-salary","Talking about pay","Ein Gespräch über das Gehalt","Разговор о зарплате","boss","colleague",`
neutral|Вы хотели обсудить условия работы?|You wanted to discuss your working conditions?|Sie wollten über Ihre Arbeitsbedingungen sprechen?
thoughtful|Да, за год мои обязанности заметно расширились.|Yes, my duties have grown noticeably over the past year.|Ja, meine Aufgaben sind im letzten Jahr deutlich mehr geworden.
thoughtful|Не спорю, однако бюджет уже утверждён.|I don’t dispute that, but the budget has already been approved.|Das bestreite ich nicht, aber das Budget ist schon beschlossen.
neutral|Тогда предлагаю вернуться к вопросу осенью.|Then I suggest coming back to the question in autumn.|Dann schlage ich vor, dass wir im Herbst darauf zurückkommen.
encouraging|Договорились, и я зафиксирую это письменно.|Agreed, and I’ll put it in writing.|Einverstanden, und ich halte das schriftlich fest.
happy|Спасибо, для меня это принципиально важно.|Thank you, that really matters to me.|Danke, das ist mir wirklich wichtig.

обсудить|to discuss|besprechen
условия работы|working conditions|Arbeitsbedingungen
заметно|noticeably|deutlich
бюджет|budget|Budget
предлагаю|I suggest|ich schlage vor
письменно|in writing|schriftlich
`),
scene("view-news","Can that be true?","Kann das stimmen?","Неужели это правда?","friend","learner",`
surprised|Ты читал, что кофе якобы продлевает жизнь?|Have you read that coffee supposedly prolongs life?|Hast du gelesen, dass Kaffee angeblich das Leben verlängert?
thoughtful|Я бы не доверял одному заголовку.|I wouldn’t trust a single headline.|Ich würde nicht nur einer Überschrift vertrauen.
curious|Но там ссылаются на исследование учёных.|But they refer to a study by scientists.|Aber dort beruft man sich auf eine wissenschaftliche Studie.
thoughtful|Сначала стоит выяснить, кто его оплатил.|First it’s worth finding out who paid for it.|Zuerst sollte man herausfinden, wer sie bezahlt hat.
surprised|Оказывается, его заказал производитель кофе!|It turns out that a coffee producer commissioned it!|Es stellt sich heraus, dass ein Kaffeehersteller sie in Auftrag gegeben hat!
happy|Вот видишь, всегда полезно проверять источники.|You see, it’s always useful to check the sources.|Siehst du, es lohnt sich immer, die Quellen zu prüfen.

якобы|supposedly|angeblich
заголовку|headline|Überschrift
исследование|study|Studie
выяснить|to find out|herausfinden
оказывается|it turns out|es stellt sich heraus
проверять источники|check the sources|die Quellen prüfen
`),
scene("view-mistake","Did you avoid me?","Bist du mir aus dem Weg gegangen?","Недоразумение","colleague","learner",`
sad|Мне казалось, что ты меня вчера избегал.|I had the feeling that you were avoiding me yesterday.|Ich hatte das Gefühl, dass du mir gestern aus dem Weg gegangen bist.
surprised|Что ты, это просто недоразумение!|Not at all, it’s just a misunderstanding!|Aber nein, das ist nur ein Missverständnis!
thoughtful|Тогда почему ты не ответил на моё сообщение?|Then why didn’t you answer my message?|Warum hast du dann nicht auf meine Nachricht geantwortet?
sad|Честно говоря, я его попросту не заметил.|To be honest, I simply didn’t notice it.|Ehrlich gesagt habe ich sie einfach übersehen.
encouraging|Хорошо, что мы это прояснили.|It’s good that we’ve cleared that up.|Gut, dass wir das geklärt haben.
encouraging|Впредь говори сразу, если тебя что-то задело.|In future tell me straight away if something has hurt you.|Sag es in Zukunft gleich, wenn dich etwas verletzt hat.

избегал|avoided|ist aus dem Weg gegangen
недоразумение|misunderstanding|Missverständnis
честно говоря|to be honest|ehrlich gesagt
сообщение|message|Nachricht
прояснили|cleared up|haben geklärt
впредь|in future|in Zukunft
`),
scene("view-art","Is this art?","Ist das Kunst?","Разве это искусство?","friend","learner",`
surprised|И это чёрное пятно считается шедевром?|And this black blot is considered a masterpiece?|Und dieser schwarze Fleck gilt als Meisterwerk?
thoughtful|Дело не в красоте, а в идее художника.|It’s not about beauty but about the artist’s idea.|Es geht nicht um Schönheit, sondern um die Idee des Künstlers.
thoughtful|Такое мог бы нарисовать любой ребёнок.|Any child could paint something like that.|So etwas könnte jedes Kind malen.
encouraging|Возможно, но никто до него не осмелился.|Perhaps, but nobody before him dared to.|Vielleicht, aber vor ihm hat es niemand gewagt.
curious|То есть важнее всего быть первым?|So the most important thing is to be first?|Am wichtigsten ist es also, der Erste zu sein?
thoughtful|Скорее важно заставить зрителя задуматься.|What matters is rather to make the viewer think.|Wichtig ist eher, den Betrachter zum Nachdenken zu bringen.

пятно|blot|Fleck
шедевром|masterpiece|Meisterwerk
дело не в красоте|it’s not about beauty|es geht nicht um Schönheit
художника|of the artist|des Künstlers
осмелился|dared|hat gewagt
задуматься|to start thinking|ins Nachdenken kommen
`),
scene("view-park","Park or car park?","Park oder Parkplatz?","Парк или парковка?","neighbor","learner",`
sad|На месте нашего парка собираются строить парковку!|They’re going to build a car park in place of our park!|Anstelle unseres Parks soll ein Parkplatz gebaut werden!
surprised|Неужели жителей об этом даже не спросили?|Didn’t they even ask the residents about it?|Wurden die Anwohner dazu nicht einmal gefragt?
neutral|Власти утверждают, что машинам не хватает мест.|The authorities claim that there aren’t enough spaces for cars.|Die Behörden behaupten, dass es zu wenig Plätze für Autos gibt.
thoughtful|Новые места лишь привлекут больше машин.|New spaces will only attract more cars.|Neue Plätze ziehen nur noch mehr Autos an.
encouraging|Завтра мы собираем подписи, присоединяйтесь!|We’re collecting signatures tomorrow, join us!|Morgen sammeln wir Unterschriften, machen Sie mit!
encouraging|Обязательно, с таким решением нельзя мириться.|Definitely, we can’t put up with a decision like that.|Auf jeden Fall, mit so einer Entscheidung darf man sich nicht abfinden.

парковку|car park|Parkplatz
жителей|residents|Anwohner
власти утверждают|the authorities claim|die Behörden behaupten
привлекут|will attract|werden anziehen
собираем подписи|we collect signatures|wir sammeln Unterschriften
присоединяйтесь|join us|machen Sie mit
`),
scene("view-quit","To quit or to stay?","Kündigen oder bleiben?","Уволиться или остаться?","friend","learner",`
sad|Я всё чаще думаю о том, чтобы уволиться.|I think about quitting my job more and more often.|Ich denke immer öfter daran zu kündigen.
curious|Что тебя больше всего не устраивает?|What are you most unhappy with?|Womit bist du am wenigsten zufrieden?
thoughtful|Мою работу не ценят, сколько бы я ни старался.|My work isn’t valued, however hard I try.|Meine Arbeit wird nicht geschätzt, so sehr ich mich auch bemühe.
encouraging|Прежде чем уходить, взвесь за и против.|Before you leave, weigh up all the pros and cons.|Bevor du gehst, wäge das Für und Wider ab.
thoughtful|Главное преимущество здесь, конечно, стабильный доход.|The main advantage here is of course the steady income.|Der größte Vorteil ist hier natürlich das sichere Einkommen.
encouraging|Но здоровьем ради него пренебрегать нельзя.|But you mustn’t neglect your health for it.|Aber dafür darfst du deine Gesundheit nicht vernachlässigen.

уволиться|to quit one’s job|kündigen
всё чаще|more and more often|immer öfter
не ценят|they don’t value|sie schätzen nicht
за и против|pros and cons|Für und Wider
преимущество|advantage|Vorteil
пренебрегать|to neglect|vernachlässigen
`),
scene("view-film","Is the book better?","Ist das Buch besser?","Книга лучше фильма?","friend","learner",`
curious|Тебе не кажется, что фильм испортил книгу?|Don’t you think that the film ruined the book?|Findest du nicht, dass der Film das Buch verdorben hat?
thoughtful|Я бы так не сказал, это просто другой взгляд.|I wouldn’t say that, it’s just a different view.|Das würde ich nicht sagen, es ist einfach ein anderer Blick darauf.
sad|Но ведь главного героя совершенно изменили!|But they completely changed the main character!|Aber die Hauptfigur wurde doch völlig verändert!
thoughtful|Зато его поступки стали понятнее зрителю.|But that made his actions easier for viewers to understand.|Dafür versteht das Publikum besser, warum er so handelt.
thoughtful|Концовка меня всё равно разочаровала.|The ending disappointed me all the same.|Der Schluss hat mich trotzdem enttäuscht.
encouraging|Перечитай последнюю главу, там есть намёк.|Read the last chapter again, there’s a hint in it.|Lies das letzte Kapitel noch einmal, dort gibt es einen Hinweis.

испортил|ruined|hat verdorben
взгляд|view|Blick
главного героя|the main character|die Hauptfigur
поступки|actions|Handlungen
разочаровала|disappointed|hat enttäuscht
намёк|hint|Hinweis
`),
scene("view-risk","Is it worth the risk?","Lohnt sich das Risiko?","Стоит ли рисковать?","colleague","learner",`
curious|Инвестор готов вложить деньги, но требует гарантий.|The investor is willing to put in money but demands guarantees.|Der Investor will Geld geben, verlangt aber Garantien.
thoughtful|Гарантировать успех в нашей отрасли невозможно.|It’s impossible to guarantee success in our industry.|In unserer Branche kann man Erfolg nicht garantieren.
thoughtful|Тогда он, скорее всего, откажется.|Then he will most likely pull out.|Dann steigt er höchstwahrscheinlich aus.
encouraging|Давай честно покажем ему возможные последствия.|Let’s show him the possible consequences honestly.|Zeigen wir ihm ehrlich die möglichen Folgen.
surprised|Ты не боишься, что это его отпугнёт?|Aren’t you afraid that it will scare him off?|Hast du keine Angst, dass ihn das abschreckt?
encouraging|Наоборот, открытость вызывает доверие.|On the contrary, openness creates trust.|Im Gegenteil, Offenheit schafft Vertrauen.

требует гарантий|demands guarantees|verlangt Garantien
в нашей отрасли|in our industry|in unserer Branche
скорее всего|most likely|höchstwahrscheinlich
последствия|consequences|Folgen
наоборот|on the contrary|im Gegenteil
доверие|trust|Vertrauen
`),
scene("view-languages","Why learn languages?","Wozu Sprachen lernen?","Зачем учить языки?","friend","learner",`
curious|Зачем учить языки, если есть переводчики?|Why learn languages if there are translation programs?|Wozu Sprachen lernen, wenn es Übersetzungsprogramme gibt?
thoughtful|Программа переводит слова, а не характер.|A program translates words, not character.|Ein Programm übersetzt Wörter, aber keinen Charakter.
thoughtful|Признаюсь, я считал это пустой тратой времени.|I admit that I considered it a waste of time.|Ich gebe zu, ich hielt das für Zeitverschwendung.
encouraging|Это заблуждение: новый язык меняет само мышление.|That’s a misconception: a new language changes the way you think.|Das ist ein Irrtum: Eine neue Sprache verändert das Denken selbst.
curious|И сколько времени нужно, чтобы свободно заговорить?|And how long does it take to speak fluently?|Und wie lange dauert es, bis man fließend spricht?
happy|Несколько лет, зато теперь я шучу по-русски!|A few years, but now I can joke in Russian!|Ein paar Jahre, aber dafür mache ich jetzt Witze auf Russisch!

переводчики|translators|Übersetzer
характер|character|Charakter
пустой тратой времени|a waste of time|Zeitverschwendung
заблуждение|misconception|Irrtum
мышление|thinking|Denken
свободно заговорить|to start speaking fluently|anfangen, fließend zu sprechen
`),
]
