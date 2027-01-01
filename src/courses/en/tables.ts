/** A row: the sign in the first column, the text and sometimes a sign for its picture. ">" starts a group with its rule. */
export const tables = {
  numbers: `
> Сначала числа от 0 до 10. В слове *two* буква *w* не читается.
0 | zero
1 | one
2 | two
3 | three
4 | four
5 | five
6 | six
7 | seven
8 | eight
9 | nine
10 | ten
> Числа *eleven* и *twelve* особые. От 13 до 19 в конце стоит ударное *-teen*.
11 | eleven
12 | twelve
13 | thirteen
14 | fourteen
15 | fifteen
16 | sixteen
17 | seventeen
18 | eighteen
19 | nineteen
> У десятков в конце безударное *-ty*. Десятки и единицы соединяет дефис: 25 это *twenty-five*. В *forty* нет буквы *u*.
20 | twenty
21 | twenty-one
25 | twenty-five
30 | thirty
40 | forty
50 | fifty
60 | sixty
70 | seventy
80 | eighty
90 | ninety
100 | one hundred
1000 | one thousand
`,
  clock: `
> Так спрашивают о времени.
? | What time is it?
> К ровному часу добавляют *o'clock*. Это слово не меняется.
1:00 | one o'clock
2:00 | two o'clock
5:00 | five o'clock
10:00 | ten o'clock
> Минуты просто стоят после часа, без *o'clock*.
5:15 | five fifteen
7:30 | seven thirty
8:45 | eight forty-five
> Можно сказать и так. *Past* значит после, *to* значит до. *Half past seven* это 7:30, половина после семи, а по-русски половина восьмого.
7:30 | half past seven
5:15 | quarter past five
8:45 | quarter to nine
> В Америке день делят на *a.m.* и *p.m.*, вслух чаще говорят *in the morning* и *in the evening*. «В» перед временем это *at*.
8:00 | eight in the morning
20:00 | eight in the evening
12:00 | noon
0:00 | midnight
7:00 | at seven o'clock | ⏰
`,
  prices: `
> Так спрашивают о цене.
? | How much is it? | 🏷️
> После *one* слово стоит в единственном числе, после всех других чисел с *-s*. Знак доллара пишут перед числом.
25 ¢ | twenty-five cents
$1 | one dollar
> Банкноты.
$5 | five dollars
$10 | ten dollars
$20 | twenty dollars
$50 | fifty dollars
$100 | one hundred dollars
> В ценах называют сначала доллары, потом центы. Слова *dollars* и *cents* часто опускают.
$2.50 | two fifty
$9.99 | nine ninety-nine
> На кассе.
$35 | That's thirty-five dollars. | 🧾
$$$ | expensive | 💎
$ | cheap | 🍭
? | Can I pay by card? | 💳
`,
}
