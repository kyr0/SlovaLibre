/** Lines about the language, the country and the money of the course: in English, in Russian and in German. */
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
trip-checkin-l1 | To London. Here’s my passport. | В Лондон. Вот мой паспорт. | Nach London. Hier ist mein Reisepass.
trip-gate-l0 | Is this where we board the flight to London? | Здесь посадка на рейс в Лондон? | Geht es hier zum Flug nach London?
view-climate-l5 | All right, you’ve convinced me: we’ll go to Boston by train! | Ладно, убедил: в Бостон поедем поездом! | Gut, du hast mich überzeugt: Nach Boston fahren wir mit dem Zug!
view-languages-l5 | A few years, but now I can joke in English! | Несколько лет, зато теперь я шучу по-английски! | Ein paar Jahre, aber dafür mache ich jetzt Witze auf Englisch!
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
