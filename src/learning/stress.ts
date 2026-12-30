/** Texts of the app in which the local Russian voice would pick the wrong reading of a word, with the right accent. */
export const accented = `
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
двери́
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
