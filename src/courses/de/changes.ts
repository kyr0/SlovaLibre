/** Lines about the language, the country and the money of the course: in German, in Russian and in English. */
const rows = `
basic-speak | Sprichst du Deutsch? | Ты говоришь по-немецки? | Do you speak German?
basic-speak-l0 | Sprichst du Deutsch? | Ты говоришь по-немецки? | Do you speak German?
basic-from-l1 | Ich komme aus Russland. Und du? | Я из России. А ты? | I’m from Russia. And you?
basic-from-l2 | Ich komme aus Deutschland. | Я из Германии. | I’m from Germany.
basic-from-l3 | Aus Berlin? | Из Берлина? | From Berlin?
basic-from-l4 | Ja, aus Berlin. | Да, из Берлина. | Yes, from Berlin.
basic-live-l1 | Ich wohne in Moskau. Und du? | Я живу в Москве. А ты? | I live in Moscow. And you?
basic-live-l2 | Und ich wohne in Berlin. | А я живу в Берлине. | And I live in Berlin.
basic-this-l4 | Ist er Deutscher? | Он немец? | Is he German?
basic-this-l5 | Ja, er kommt aus Berlin. | Да, он из Берлина. | Yes, he’s from Berlin.
basic-polite-l3 | Ich komme aus Russland. | Я из России. | I’m from Russia.
basic-polite-l4 | Sie sprechen gut Deutsch! | Вы хорошо говорите по-немецки! | You speak German well!
hello-l3 | Ich komme aus Russland. | Я из России. | I’m from Russia.
hello-l4 | Oh, ich spreche auch Russisch! | О, я тоже говорю по-русски! | Oh, I speak Russian too!
hello-l5 | Und ich lerne Deutsch. | А я учу немецкий язык. | And I’m learning German.
market-l4 | Das macht zwei Euro. | С вас два евро. | That’s two euros.
station-l1 | Eine Fahrkarte nach Berlin, bitte. | Мне билет до Берлина. | A ticket to Berlin, please.
teen-test-l5 | Also gut, wer hat Rom gegründet? | Тогда кто основал Рим? | Okay, who founded Rome?
teen-money-l3 | Zwanzig Euro. | Двадцать евро. | Twenty euros.
food-checkout-l2 | Ja, das macht zwanzig Euro. | Да, с вас двадцать евро. | Yes, that’s twenty euros.
food-checkout-l3 | Hier sind fünfzig. | Вот пятьдесят. | Here’s a fifty.
life-flat-l2 | Tausend im Monat, dazu kommt die Kaution. | Тысяча в месяц, плюс залог. | A thousand a month, plus a deposit.
food-bill-l3 | Gut, das macht vierzig Euro. | Хорошо, с вас сорок евро. | Okay, that’s forty euros.
town-post-l2 | Nach Hamburg, hier ist die Adresse. | В Гамбург, вот адрес. | To Hamburg, here’s the address.
town-repeat-l0 | Entschuldigung, ich spreche nicht so gut Deutsch. | Извините, я плохо говорю по-немецки. | Sorry, I don’t speak German very well.
trip-platform-l0 | Von welchem Gleis fährt der Zug nach Hamburg? | С какого пути поезд в Гамбург? | Which track does the train to Hamburg leave from?
trip-checkin-l1 | Nach Wien. Hier ist mein Reisepass. | В Вену. Вот мой паспорт. | To Vienna. Here’s my passport.
trip-gate-l0 | Geht es hier zum Flug nach Wien? | Здесь посадка на рейс в Вену? | Is this where we board the flight to Vienna?
view-climate-l5 | Gut, du hast mich überzeugt: Nach Wien fahren wir mit dem Zug! | Ладно, убедил: в Вену поедем поездом! | All right, you’ve convinced me: we’ll go to Vienna by train!
view-languages-l5 | Ein paar Jahre, aber dafür mache ich jetzt Witze auf Deutsch! | Несколько лет, зато теперь я шучу по-немецки! | A few years, but now I can joke in German!
`
export const changes = Object.fromEntries(
  rows
    .trim()
    .split("\n")
    .map((row) => {
      const [id, de, ru, en] = row.split(" | ")
      return [id, { de, ru, en }]
    }),
)
