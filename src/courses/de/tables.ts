/** A row: the sign in the first column, the text and sometimes a sign for its picture. ">" starts a group with its rule. */
export const tables = {
  numbers: `
> Сначала числа от 0 до 10. В слове *sechs* буквы *chs* звучат как кс.
0 | null
1 | eins
2 | zwei
3 | drei
4 | vier
5 | fünf
6 | sechs
7 | sieben
8 | acht
9 | neun
10 | zehn
> Числа *elf* и *zwölf* особые. От 13 до 19 в конце стоит *-zehn*. В *sechzehn* и *siebzehn* часть букв выпадает.
11 | elf
12 | zwölf
13 | dreizehn
14 | vierzehn
15 | fünfzehn
16 | sechzehn
17 | siebzehn
18 | achtzehn
19 | neunzehn
> Единицы стоят перед десятками, всё пишется одним словом: 25 это *fünfundzwanzig*, пять и двадцать.
20 | zwanzig
21 | einundzwanzig
25 | fünfundzwanzig
30 | dreißig
40 | vierzig
50 | fünfzig
60 | sechzig
70 | siebzig
80 | achtzig
90 | neunzig
100 | hundert
1000 | tausend
`,
  clock: `
> Так спрашивают о времени.
? | Wie spät ist es?
> Час называют числом и словом *Uhr*, которое не меняется. Говорят *ein Uhr*, но без *Uhr* будет *eins*.
1:00 | ein Uhr
2:00 | zwei Uhr
5:00 | fünf Uhr
10:00 | zehn Uhr
12:00 | zwölf Uhr
> Минуты стоят после слова *Uhr*.
5:15 | fünf Uhr fünfzehn
7:30 | sieben Uhr dreißig
8:45 | acht Uhr fünfundvierzig
> В разговоре половину и четверть называют отдельно. *Halb acht* это 7:30, половина восьмого, как и по-русски. *Nach* значит после, *vor* значит до.
7:30 | halb acht
5:15 | Viertel nach fünf
8:45 | Viertel vor neun
> Утро, вечер, полдень и полночь. «В» перед временем это *um*.
8:00 | acht Uhr morgens
20:00 | acht Uhr abends
12:00 | Mittag
0:00 | Mitternacht
7:00 | um sieben Uhr | ⏰
`,
  prices: `
> Так спрашивают о цене.
? | Wie viel kostet das? | 🏷️
> Слова *Euro* и *Cent* после числа не меняются. Перед ними говорят *ein*, а не *eins*.
50 ¢ | fünfzig Cent
1 € | ein Euro
2 € | zwei Euro
> Банкноты.
5 € | fünf Euro
10 € | zehn Euro
20 € | zwanzig Euro
50 € | fünfzig Euro
100 € | hundert Euro
200 € | zweihundert Euro
> В ценах сначала называют евро, потом центы. Слово *Cent* обычно опускают.
2,50 € | zwei Euro fünfzig
9,99 € | neun Euro neunundneunzig
> На кассе.
35 € | Das macht fünfunddreißig Euro. | 🧾
€€€ | teuer | 💎
€ | günstig | 🍭
? | Kann ich mit Karte zahlen? | 💳
`,
}
