/**
 * Lines about the language, the country and the money of the course, and words that differ in American English:
 * in English, in Russian and in German.
 */
const rows = `
basic-speak | Do you speak English? | Ты говоришь по-английски? | Sprichst du Englisch?
basic-speak-l0 | Do you speak English? | Ты говоришь по-английски? | Sprichst du Englisch?
basic-from-l1 | I’m from Russia. And you? | Я из России. А ты? | Ich komme aus Russland. Und du?
basic-from-l2 | I’m from America. | Я из Америки. | Ich komme aus Amerika.
basic-from-l3 | From Boston? | Из Бостона? | Aus Boston?
basic-from-l4 | Yes, from Boston. | Да, из Бостона. | Ja, aus Boston.
basic-live-l1 | I live in Moscow. And you? | Я живу в Москве. А ты? | Ich wohne in Moskau. Und du?
basic-live-l2 | And I live in Boston. | А я живу в Бостоне. | Und ich wohne in Boston.
basic-this-l4 | Is he American? | Он американец? | Ist er Amerikaner?
basic-this-l5 | Yes, he’s from Boston. | Да, он из Бостона. | Ja, er kommt aus Boston.
basic-polite-l3 | I’m from Russia. | Я из России. | Ich komme aus Russland.
basic-polite-l4 | You speak English well! | Вы хорошо говорите по-английски! | Sie sprechen gut Englisch!
hello-l3 | I’m from Russia. | Я из России. | Ich komme aus Russland.
hello-l4 | Oh, I speak Russian too! | О, я тоже говорю по-русски! | Oh, ich spreche auch Russisch!
hello-l5 | And I’m learning English. | А я учу английский язык. | Und ich lerne Englisch.
market-l4 | That’s two dollars. | С вас два доллара. | Das macht zwei Dollar.
station-l1 | A ticket to Boston, please. | Мне билет до Бостона. | Eine Fahrkarte nach Boston, bitte.
teen-test-l5 | Okay, who founded Rome? | Тогда кто основал Рим? | Also gut, wer hat Rom gegründet?
teen-money-l3 | Twenty dollars. | Двадцать долларов. | Zwanzig Dollar.
food-checkout-l2 | Yes, that’s twenty dollars. | Да, с вас двадцать долларов. | Ja, das macht zwanzig Dollar.
food-bill-l3 | Okay, that’s forty dollars. | Хорошо, с вас сорок долларов. | Gut, das macht vierzig Dollar.
town-post-l2 | To Chicago, here’s the address. | В Чикаго, вот адрес. | Nach Chicago, hier ist die Adresse.
town-repeat-l0 | Sorry, I don’t speak English very well. | Извините, я плохо говорю по-английски. | Entschuldigung, ich spreche nicht so gut Englisch.
trip-platform-l0 | Which track does the train to Chicago leave from? | С какого пути поезд в Чикаго? | Von welchem Gleis fährt der Zug nach Chicago?
trip-checkin-l1 | To London. Here’s my passport. | В Лондон. Вот мой паспорт. | Nach London. Hier ist mein Reisepass.
trip-gate-l0 | Is this where we board the flight to London? | Здесь посадка на рейс в Лондон? | Geht es hier zum Flug nach London?
view-climate-l5 | All right, you’ve convinced me: we’ll go to Boston by train! | Ладно, убедил: в Бостон поедем поездом! | Gut, du hast mich überzeugt: Nach Boston fahren wir mit dem Zug!
view-languages-l5 | A few years, but now I can joke in English! | Несколько лет, зато теперь я шучу по-английски! | Ein paar Jahre, aber dafür mache ich jetzt Witze auf Englisch!
kid-toilet | I need the bathroom | Мне нужно в туалет | Ich muss aufs Klo
kid-toilet-l0 | Dad, I need the bathroom. | Пап, мне нужно в туалет. | Papa, ich muss aufs Klo.
kid-toilet-l3 | There’s a bathroom over there. | Вон там туалет. | Da drüben ist eine Toilette.
home-clean | Cleaning the apartment | Уборка квартиры | Die Wohnung putzen
home-clean-l0 | Let’s clean the apartment. | Давай уберём квартиру. | Lass uns die Wohnung putzen.
home-rubbish | Taking out the trash | Выносим мусор | Den Müll rausbringen
home-rubbish-l0 | Will you take out the trash on your way out? | Вынесешь мусор по дороге? | Bringst du auf dem Weg nach draußen den Müll raus?
food-lunch-l2 | How about the cafeteria? | Может, в столовую? | Wie wäre es mit der Kantine?
food-checkout-l3 | Here’s a hundred. | Вот сто. | Hier sind hundert.
food-bill | Asking for the check | Просим счёт | Nach der Rechnung fragen
food-bill-l0 | Could we have the check, please? | Можно счёт, пожалуйста? | Die Rechnung, bitte.
food-pizza-l4 | Five Peace Street, apartment three. | Улица Мира, дом пять, квартира три. | Friedensstraße fünf, Wohnung drei.
food-courier-l5 | The third, we have an elevator. | На третий, у нас есть лифт. | In den dritten, wir haben einen Aufzug.
town-work-l0 | Do you have a minute? | У тебя есть минутка? | Hast du kurz Zeit?
life-flat | Renting an apartment | Аренда квартиры | Eine Wohnung mieten
life-flat-l0 | The apartment is bright, but it’s on the first floor. | Квартира светлая, но на первом этаже. | Die Wohnung ist hell, liegt aber im Erdgeschoss.
life-flat-l2 | Two thousand a month, plus a deposit. | Две тысячи в месяц, плюс залог. | Zweitausend im Monat, dazu kommt die Kaution.
life-stress-l2 | Do you find time to rest on the weekend? | Вы успеваете отдыхать в выходные? | Haben Sie am Wochenende Zeit, sich zu erholen?
view-mistake-l5 | In the future, tell me right away if something has hurt you. | Впредь говори сразу, если тебя что-то задело. | Sag es in Zukunft gleich, wenn dich etwas verletzt hat.
view-park | Park or parking lot? | Парк или парковка? | Park oder Parkplatz?
view-park-l0 | They’re going to build a parking lot in place of our park! | На месте нашего парка собираются строить парковку! | Anstelle unseres Parks soll ein Parkplatz gebaut werden!
praise-marvellous | Marvelous! | Замечательно! | Hervorragend!
`
export const changes = Object.fromEntries(
  rows
    .trim()
    .split("\n")
    .map((row) => {
      const [id, en, ru, de] = row.split(" | ")
      return [id, { en, ru, de }]
    }),
)
