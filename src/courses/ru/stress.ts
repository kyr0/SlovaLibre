/** Texts of the app, praise included, in which the local Russian voice would pick the wrong reading of a word, with the right accent. */
export const accented = `
Здо́рово!
Так держа́ть!
Вот э́то да!
Я горжу́сь тобой!
Все буквы на ме́сте!
Большое спасибо, приходи́те ещё!
А ты взяла паспорта́?
Вот, держи́те!
Нет, уже е́ду.
уже е́ду
е́ду
Ру́ки замёрзли?
Ру́ки замёрзли
ру́ки замёрзли
ру́ки
Ух ты, кака́я высокая!
Слушай, кака́я красивая музыка!
Хорошо, но фильм уже начался́.
К сожалению, сте́ны здесь очень тонкие.
Мне казалось, что ты меня вчера избега́л.
Мне казалось, что ты меня вчера избега́ла.
начался́
избега́л
избега́ла
Кака́я погода?
Эти брюки мне велики́.
велики́
Я возьму эти джи́нсы.
джи́нсы
стороны́, это удобно.
четырьмя́
-е́ние, -а́ние
го́лоса
друго́м
две́ри
ду́ша
но́мера
окна́
о́строва
плачу́
по́езда
реки́
тени́
цве́та
часа́`
  .trim()
  .split("\n")
const readings = new Map(accented.map((text) => [text.replaceAll("\u0301", ""), text]))

/** VERIFIED: Only a whole text gets its accent. In another sentence the same letters can have the other reading:
 * "окна" is "window" after "у" and "windows" elsewhere. */
export const withStress = (text: string) => readings.get(text) ?? text
