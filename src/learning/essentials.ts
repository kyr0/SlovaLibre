/**
 * The first words after the alphabet, level A0: word | sentence | English | German.
 * A sentence uses only words of its own group or of an earlier one, so it can be understood without any other lesson.
 * The meaning and the picture of a word stand on its card in the lexicon.
 */
export const essentials: [group: string, rows: string][] = [
  ["hello", `
да|Да, это я.|Yes, it’s me.|Ja, das bin ich.
нет|Нет, это не я.|No, that’s not me.|Nein, das bin ich nicht.
я|Я здесь.|I am here.|Ich bin hier.
ты|Ты здесь?|Are you here?|Bist du hier?
вы|Это вы?|Is that you?|Sind Sie das?
это|Это ты?|Is that you?|Bist du das?
здесь|Всё здесь.|Everything is here.|Alles ist hier.
не|Это не всё.|That is not all.|Das ist nicht alles.
привет|Привет! Это я.|Hi! It’s me.|Hallo! Ich bin’s.
здравствуйте|Здравствуйте, как дела?|Hello, how are you?|Guten Tag, wie geht’s?
как|Привет! Как ты?|Hi! How are you?|Hallo! Wie geht es dir?
дела|Привет! Как дела?|Hi! How are things?|Hallo! Wie geht’s?
спасибо|Спасибо, очень хорошо.|Thank you, very well.|Danke, sehr gut.
пожалуйста|Да, пожалуйста.|Yes, please.|Ja, bitte.
извините|Извините, это здесь?|Excuse me, is it here?|Entschuldigen Sie, ist es hier?
хорошо|Всё хорошо.|All is well.|Alles ist gut.
плохо|Это очень плохо.|That is very bad.|Das ist sehr schlecht.
очень|Очень хорошо!|Very good!|Sehr gut!
всё|Это всё?|Is that everything?|Ist das alles?
и|Это ты и я.|That’s you and me.|Das sind du und ich.
а|Я здесь. А ты?|I am here. And you?|Ich bin hier. Und du?
или|Да или нет?|Yes or no?|Ja oder nein?
тоже|Я тоже здесь.|I am here too.|Ich bin auch hier.
пока|Всё, пока!|That’s it, bye!|Das war’s, tschüss!
до|Пока, до завтра!|Bye, see you tomorrow!|Tschüss, bis morgen!
завтра|До завтра!|See you tomorrow!|Bis morgen!
свидания|Спасибо, до свидания!|Thank you, goodbye!|Danke, auf Wiedersehen!
`],
  ["people", `
он|Он здесь.|He is here.|Er ist hier.
она|Она тоже здесь.|She is here too.|Sie ist auch hier.
мы|Мы дома.|We are at home.|Wir sind zu Hause.
они|Они дома?|Are they at home?|Sind sie zu Hause?
дома|Я дома.|I am at home.|Ich bin zu Hause.
кто|Кто это?|Who is that?|Wer ist das?
что|Что это?|What is that?|Was ist das?
где|Где мама?|Where is Mom?|Wo ist Mama?
вот|Вот мой дом.|Here is my house.|Hier ist mein Haus.
меня|У меня всё хорошо.|I am fine.|Mir geht es gut.
тебя|Как тебя зовут?|What’s your name?|Wie heißt du?
зовут|Как вас зовут?|What’s your name?|Wie heißen Sie?
вас|У вас всё хорошо?|Is everything all right with you?|Ist bei Ihnen alles gut?
нас|У нас всё хорошо.|We are fine.|Uns geht es gut.
у|У тебя есть брат?|Do you have a brother?|Hast du einen Bruder?
есть|У меня есть сестра.|I have a sister.|Ich habe eine Schwester.
мой|Это мой брат.|This is my brother.|Das ist mein Bruder.
моя|Это моя мама.|This is my mom.|Das ist meine Mama.
твой|Это твой дом?|Is this your house?|Ist das dein Haus?
твоя|Это твоя сестра?|Is that your sister?|Ist das deine Schwester?
наш|Это наш дом.|This is our house.|Das ist unser Haus.
ваш|Это ваш сын?|Is this your son?|Ist das Ihr Sohn?
дом|Наш дом здесь.|Our house is here.|Unser Haus ist hier.
мама|Мама дома.|Mom is at home.|Mama ist zu Hause.
папа|Папа тоже дома.|Dad is at home too.|Papa ist auch zu Hause.
брат|Где твой брат?|Where is your brother?|Wo ist dein Bruder?
сестра|Моя сестра здесь.|My sister is here.|Meine Schwester ist hier.
друг|Он мой друг.|He is my friend.|Er ist mein Freund.
семья|Это моя семья.|This is my family.|Das ist meine Familie.
муж|Это мой муж.|This is my husband.|Das ist mein Mann.
жена|Это моя жена.|This is my wife.|Das ist meine Frau.
сын|Наш сын дома.|Our son is at home.|Unser Sohn ist zu Hause.
дочь|У вас есть дочь?|Do you have a daughter?|Haben Sie eine Tochter?
дети|Где дети?|Where are the children?|Wo sind die Kinder?
`],
  ["food", `
хочу|Я хочу кофе.|I want coffee.|Ich möchte Kaffee.
хочешь|Хочешь чай?|Would you like tea?|Möchtest du Tee?
хочет|Она хочет сок.|She wants juice.|Sie möchte Saft.
хотите|Вы хотите чай?|Would you like tea?|Möchten Sie Tee?
люблю|Я люблю кофе.|I love coffee.|Ich liebe Kaffee.
пить|Я хочу пить.|I am thirsty.|Ich habe Durst.
пью|Я пью чай.|I am drinking tea.|Ich trinke Tee.
ем|Я ем суп.|I am eating soup.|Ich esse Suppe.
ест|Она ест салат.|She is eating salad.|Sie isst Salat.
вода|Где вода?|Where is the water?|Wo ist das Wasser?
воды|Хочешь воды?|Would you like some water?|Möchtest du etwas Wasser?
чай|Чай, пожалуйста.|Tea, please.|Tee, bitte.
кофе|Чай или кофе?|Tea or coffee?|Tee oder Kaffee?
молоко|У нас есть молоко?|Do we have milk?|Haben wir Milch?
сок|Я пью сок.|I am drinking juice.|Ich trinke Saft.
хлеб|Вот хлеб и сыр.|Here are bread and cheese.|Hier sind Brot und Käse.
сыр|Я люблю сыр.|I love cheese.|Ich liebe Käse.
мясо|Я не ем мясо.|I don’t eat meat.|Ich esse kein Fleisch.
рыба|Это рыба или мясо?|Is this fish or meat?|Ist das Fisch oder Fleisch?
яблоко|Хочешь яблоко?|Would you like an apple?|Möchtest du einen Apfel?
суп|Вот ваш суп.|Here is your soup.|Hier ist Ihre Suppe.
салат|Я хочу салат.|I want a salad.|Ich möchte einen Salat.
картошка|У нас есть картошка.|We have potatoes.|Wir haben Kartoffeln.
соль|Где соль?|Where is the salt?|Wo ist das Salz?
сахар|Это сахар или соль?|Is this sugar or salt?|Ist das Zucker oder Salz?
еда|Где моя еда?|Where is my food?|Wo ist mein Essen?
завтрак|Это твой завтрак.|This is your breakfast.|Das ist dein Frühstück.
обед|Это ваш обед.|This is your lunch.|Das ist Ihr Mittagessen.
ужин|Где мой ужин?|Where is my dinner?|Wo ist mein Abendessen?
вкусно|Очень вкусно!|Very tasty!|Sehr lecker!
кафе|Где здесь кафе?|Where is there a café here?|Wo ist hier ein Café?
`],
  ["can", `
можно|Можно воды?|May I have some water?|Darf ich etwas Wasser haben?
нельзя|Здесь нельзя есть.|You are not allowed to eat here.|Hier darf man nicht essen.
могу|Я могу помочь.|I can help.|Ich kann helfen.
можешь|Ты можешь помочь?|Can you help?|Kannst du helfen?
можете|Вы можете помочь?|Can you help?|Können Sie helfen?
помочь|Папа хочет помочь.|Dad wants to help.|Papa möchte helfen.
помогите|Помогите, пожалуйста!|Help me, please!|Helfen Sie mir, bitte!
мне|Мне очень нравится!|I like it a lot!|Mir gefällt es sehr!
нравится|Мне нравится дом.|I like the house.|Mir gefällt das Haus.
тебе|Тебе здесь нравится?|Do you like it here?|Gefällt es dir hier?
вам|Вам помочь?|Can I help you?|Kann ich Ihnen helfen?
надо|Мне надо домой.|I have to go home.|Ich muss nach Hause.
домой|Я хочу домой.|I want to go home.|Ich möchte nach Hause.
нужен|Мне нужен сахар.|I need sugar.|Ich brauche Zucker.
нужна|Мне нужна помощь.|I need help.|Ich brauche Hilfe.
помощь|Нам нужна помощь.|We need help.|Wir brauchen Hilfe.
нам|Нам надо домой.|We have to go home.|Wir müssen nach Hause.
знаю|Я не знаю.|I don’t know.|Ich weiß es nicht.
знаешь|Ты знаешь, кто это?|Do you know who that is?|Weißt du, wer das ist?
думаю|Я думаю, да.|I think so.|Ich denke, ja.
понимаю|Я не понимаю.|I don’t understand.|Ich verstehe nicht.
понимаете|Вы меня понимаете?|Do you understand me?|Verstehen Sie mich?
немного|Я немного понимаю.|I understand a little.|Ich verstehe ein bisschen.
говорю|Я говорю по-немецки.|I speak German.|Ich spreche Deutsch.
говорите|Вы говорите по-русски?|Do you speak Russian?|Sprechen Sie Russisch?
по-русски|Как это по-русски?|What is that in Russian?|Wie heißt das auf Russisch?
по-немецки|Это по-немецки?|Is that in German?|Ist das auf Deutsch?
делаешь|Что ты делаешь?|What are you doing?|Was machst du?
живу|Я живу здесь.|I live here.|Ich wohne hier.
работаю|Я здесь работаю.|I work here.|Ich arbeite hier.
`],
  ["places", `
куда|Куда ты идёшь?|Where are you going?|Wohin gehst du?
иду|Я иду домой.|I am walking home.|Ich gehe nach Hause.
идёшь|Ты идёшь домой?|Are you going home?|Gehst du nach Hause?
идём|Идём домой!|Let’s go home!|Gehen wir nach Hause!
идите|Идите туда.|Go there.|Gehen Sie dorthin.
еду|Я еду домой.|I am going home.|Ich fahre nach Hause.
там|Там наш дом.|Our house is there.|Dort ist unser Haus.
туда|Нам туда.|We have to go there.|Wir müssen dorthin.
прямо|Идите прямо.|Go straight ahead.|Gehen Sie geradeaus.
налево|Вам налево.|You have to go to the left.|Sie müssen nach links.
направо|Направо или налево?|To the right or to the left?|Nach rechts oder nach links?
слева|Туалет слева.|The toilet is on the left.|Die Toilette ist links.
справа|Кафе справа.|The café is on the right.|Das Café ist rechts.
рядом|Метро рядом?|Is the metro nearby?|Ist die U-Bahn in der Nähe?
близко|Это близко?|Is it close by?|Ist es in der Nähe?
далеко|Это очень далеко.|It is very far away.|Das ist sehr weit weg.
туалет|Извините, где туалет?|Excuse me, where is the toilet?|Entschuldigen Sie, wo ist die Toilette?
в|Он в кафе.|He is in the café.|Er ist im Café.
город|Это большой город.|This is a big city.|Das ist eine große Stadt.
большой|У вас большой дом.|You have a big house.|Sie haben ein großes Haus.
какая|Какая это улица?|Which street is this?|Welche Straße ist das?
улица|Это моя улица.|This is my street.|Das ist meine Straße.
вокзал|Где здесь вокзал?|Where is the train station here?|Wo ist hier der Bahnhof?
поезд|Это мой поезд?|Is this my train?|Ist das mein Zug?
билет|Вот мой билет.|Here is my ticket.|Hier ist meine Fahrkarte.
на|Билет на поезд, пожалуйста.|A ticket for the train, please.|Eine Fahrkarte für den Zug, bitte.
метро|Метро там.|The metro is there.|Die U-Bahn ist dort.
автобус|Вот наш автобус.|Here is our bus.|Hier ist unser Bus.
такси|Где такси?|Where is the taxi?|Wo ist das Taxi?
машина|Это твоя машина?|Is this your car?|Ist das dein Auto?
аэропорт|Где автобус в аэропорт?|Where is the bus to the airport?|Wo ist der Bus zum Flughafen?
отель|Где мой отель?|Where is my hotel?|Wo ist mein Hotel?
магазин|Магазин рядом.|The shop is nearby.|Das Geschäft ist in der Nähe.
аптека|Здесь есть аптека?|Is there a pharmacy here?|Gibt es hier eine Apotheke?
работа|У меня есть работа.|I have a job.|Ich habe Arbeit.
откуда|Откуда вы?|Where are you from?|Woher kommen Sie?
из|Вы из Германии?|Are you from Germany?|Sind Sie aus Deutschland?
германии|Я из Германии.|I am from Germany.|Ich bin aus Deutschland.
`],
  ["numbers", `
один|Один чай, пожалуйста.|One tea, please.|Einen Tee, bitte.
два|Два кофе, пожалуйста.|Two coffees, please.|Zwei Kaffee, bitte.
три|Три кофе и один чай.|Three coffees and one tea.|Drei Kaffee und ein Tee.
четыре|Вот дом четыре.|Here is house number four.|Hier ist Haus Nummer vier.
пять|Где дом пять?|Where is house number five?|Wo ist Haus Nummer fünf?
шесть|Это дом шесть?|Is this house number six?|Ist das Haus Nummer sechs?
семь|Дом семь там.|House number seven is there.|Haus Nummer sieben ist dort.
восемь|Дом восемь рядом.|House number eight is nearby.|Haus Nummer acht ist in der Nähe.
девять|Дом девять очень далеко.|House number nine is very far away.|Haus Nummer neun ist sehr weit weg.
десять|Дом десять слева.|House number ten is on the left.|Haus Nummer zehn ist links.
сколько|Сколько вас?|How many of you are there?|Wie viele sind Sie?
много|Это очень много.|That is a lot.|Das ist sehr viel.
мало|Это мало.|That is not much.|Das ist wenig.
ещё|Ещё один чай, пожалуйста.|One more tea, please.|Noch einen Tee, bitte.
только|Только один?|Only one?|Nur einer?
вместе|Мы вместе.|We are together.|Wir sind zusammen.
`],
  ["time", `
сейчас|Я сейчас дома.|I am at home now.|Ich bin jetzt zu Hause.
сегодня|Сегодня я дома.|Today I am at home.|Heute bin ich zu Hause.
потом|Можно потом?|Can we do it later?|Geht das später?
когда|Когда завтрак?|When is breakfast?|Wann gibt es Frühstück?
время|У меня есть время.|I have time.|Ich habe Zeit.
доброе|Доброе утро, мама!|Good morning, Mom!|Guten Morgen, Mama!
утро|Доброе утро!|Good morning!|Guten Morgen!
добрый|Добрый день, это я!|Good afternoon, it’s me!|Guten Tag, ich bin’s!
день|Добрый день!|Good afternoon!|Guten Tag!
вечер|Добрый вечер!|Good evening!|Guten Abend!
ночь|Уже ночь.|It is night already.|Es ist schon Nacht.
утром|Утром я пью кофе.|In the morning I drink coffee.|Morgens trinke ich Kaffee.
вечером|Вечером я дома.|In the evening I am at home.|Am Abend bin ich zu Hause.
ночью|Ночью я сплю.|At night I sleep.|Nachts schlafe ich.
спать|Я хочу спать.|I want to sleep.|Ich möchte schlafen.
сплю|Я ещё сплю.|I am still sleeping.|Ich schlafe noch.
уже|Вы уже здесь?|Are you here already?|Sind Sie schon hier?
скоро|Скоро обед.|Lunch is soon.|Bald gibt es Mittagessen.
рано|Ещё рано.|It is still early.|Es ist noch früh.
поздно|Уже поздно.|It is late already.|Es ist schon spät.
каждый|Каждый день я пью чай.|Every day I drink tea.|Jeden Tag trinke ich Tee.
всегда|Он всегда дома.|He is always at home.|Er ist immer zu Hause.
никогда|Я никогда не пью кофе.|I never drink coffee.|Ich trinke nie Kaffee.
час|Который час?|What time is it?|Wie spät ist es?
который|Который сейчас час?|What time is it now?|Wie spät ist es jetzt?
часа|Сейчас три часа.|It is three o’clock now.|Es ist jetzt drei Uhr.
часов|Сейчас восемь часов.|It is eight o’clock now.|Es ist jetzt acht Uhr.
минут|Ещё десять минут!|Ten more minutes!|Noch zehn Minuten!
одиннадцать|Уже одиннадцать часов.|It is eleven o’clock already.|Es ist schon elf Uhr.
двенадцать|Обед в двенадцать часов.|Lunch is at twelve o’clock.|Mittagessen gibt es um zwölf Uhr.
пятнадцать|Сейчас пять пятнадцать.|It is five fifteen now.|Es ist jetzt fünf Uhr fünfzehn.
тридцать|Сейчас семь тридцать.|It is seven thirty now.|Es ist jetzt sieben Uhr dreißig.
`],
  ["tenses", `
вчера|Где вы были вчера?|Where were you yesterday?|Wo waren Sie gestern?
был|Он был дома.|He was at home.|Er war zu Hause.
была|Она была здесь.|She was here.|Sie war hier.
было|Было очень вкусно.|It was very tasty.|Es war sehr lecker.
были|Вчера мы были дома.|Yesterday we were at home.|Gestern waren wir zu Hause.
буду|Завтра я буду дома.|Tomorrow I will be at home.|Morgen werde ich zu Hause sein.
будет|Всё будет хорошо.|Everything will be fine.|Alles wird gut.
будем|Мы будем вместе.|We will be together.|Wir werden zusammen sein.
`],
  ["shopping", `
купить|Где можно купить хлеб?|Where can I buy bread?|Wo kann ich Brot kaufen?
куплю|Завтра я куплю сыр.|Tomorrow I will buy cheese.|Morgen kaufe ich Käse.
стоит|Сколько это стоит?|How much does it cost?|Wie viel kostet das?
рублей|Это десять рублей.|That is ten rubles.|Das sind zehn Rubel.
деньги|У вас есть деньги?|Do you have money?|Haben Sie Geld?
дорого|Это очень дорого.|That is very expensive.|Das ist sehr teuer.
дайте|Дайте, пожалуйста, хлеб.|Give me the bread, please.|Geben Sie mir bitte das Brot.
возьму|Я возьму это.|I’ll take this.|Ich nehme das.
счёт|Счёт, пожалуйста.|The bill, please.|Die Rechnung, bitte.
касса|Где касса?|Where is the checkout?|Wo ist die Kasse?
оплатить|Где можно оплатить?|Where can I pay?|Wo kann ich bezahlen?
карта|У меня есть карта.|I have a card.|Ich habe eine Karte.
картой|Можно картой?|Can I pay by card?|Kann ich mit Karte zahlen?
`],
  ["phone", `
телефон|Где мой телефон?|Where is my phone?|Wo ist mein Telefon?
зарядить|Можно зарядить телефон?|May I charge my phone?|Darf ich mein Telefon aufladen?
зарядка|У вас есть зарядка?|Do you have a charger?|Haben Sie ein Ladegerät?
розетка|Где здесь розетка?|Where is there a power outlet here?|Wo ist hier eine Steckdose?
интернет|Здесь есть интернет?|Is there internet here?|Gibt es hier Internet?
работает|Телефон не работает.|The phone doesn’t work.|Das Telefon funktioniert nicht.
номер|Вот мой номер.|Here is my number.|Hier ist meine Nummer.
позвонить|Можно позвонить?|May I make a call?|Darf ich telefonieren?
`],
  ["signs", `
вход|Где здесь вход?|Where is the entrance here?|Wo ist hier der Eingang?
выход|Выход там.|The exit is there.|Der Ausgang ist dort.
открыто|Кафе уже открыто.|The café is open already.|Das Café ist schon offen.
закрыто|Извините, уже закрыто.|Sorry, we are already closed.|Entschuldigung, es ist schon geschlossen.
свободно|Здесь свободно?|Is this seat free?|Ist hier frei?
занято|Извините, здесь занято.|Sorry, this seat is taken.|Entschuldigung, hier ist besetzt.
стоп|Стоп! Туда нельзя.|Stop! You are not allowed to go there.|Stopp! Dort darf man nicht hin.
дверь|Где дверь?|Where is the door?|Wo ist die Tür?
осторожно|Осторожно, дверь!|Careful, the door!|Vorsicht, die Tür!
от|Это от нас.|This is from us.|Das ist von uns.
себя|На себя или от себя?|Pull or push?|Ziehen oder drücken?
`],
  ["feeling", `
врач|Мне нужен врач.|I need a doctor.|Ich brauche einen Arzt.
болит|Где болит?|Where does it hurt?|Wo tut es weh?
голова|У меня болит голова.|My head hurts.|Mein Kopf tut weh.
устал|Он очень устал.|He is very tired.|Er ist sehr müde.
устала|Она тоже устала.|She is tired too.|Sie ist auch müde.
холодно|Мне холодно.|I am cold.|Mir ist kalt.
жарко|Сегодня очень жарко.|It is very hot today.|Heute ist es sehr heiß.
`],
  ["logic", `
но|Я хочу, но не могу.|I want to, but I can’t.|Ich möchte, aber ich kann nicht.
почему|Почему нет?|Why not?|Warum nicht?
потому|Я сплю, потому что уже ночь.|I am sleeping because it is night already.|Ich schlafe, weil es schon Nacht ist.
если|Если хочешь, идём!|If you like, let’s go!|Wenn du möchtest, gehen wir!
так|Это не так.|That’s not so.|Das ist nicht so.
правда|Это правда?|Is that true?|Ist das wahr?
может|Может, завтра?|Maybe tomorrow?|Vielleicht morgen?
конечно|Да, конечно!|Yes, of course!|Ja, natürlich!
для|Это для вас.|This is for you.|Das ist für Sie.
с|Кофе с молоком, пожалуйста.|Coffee with milk, please.|Kaffee mit Milch, bitte.
молоком|Чай с молоком?|Tea with milk?|Tee mit Milch?
без|Чай без сахара, пожалуйста.|Tea without sugar, please.|Tee ohne Zucker, bitte.
сахара|Я пью кофе без сахара.|I drink coffee without sugar.|Ich trinke Kaffee ohne Zucker.
бы|Было бы хорошо!|That would be good!|Das wäre gut!
хотел|Он хотел бы чай.|He would like tea.|Er möchte gern Tee.
хотела|Она хотела бы кофе.|She would like coffee.|Sie möchte gern Kaffee.
могли|Вы могли бы помочь?|Could you help?|Könnten Sie helfen?
`],
  ["describing", `
хороший|Он хороший друг.|He is a good friend.|Er ist ein guter Freund.
новый|Это новый телефон?|Is this a new phone?|Ist das ein neues Telefon?
старый|Мой телефон очень старый.|My phone is very old.|Mein Telefon ist sehr alt.
маленький|Наш дом маленький.|Our house is small.|Unser Haus ist klein.
красиво|Здесь очень красиво.|It is very beautiful here.|Hier ist es sehr schön.
`],
]
