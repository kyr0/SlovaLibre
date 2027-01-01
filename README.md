# SlovaLibre

Learn Russian, German or English by speaking. A tutor in 3D talks with you, listens and praises. SlovaLibre is free, needs no account and runs in your browser. What you say and write stays on your device.

**[Open SlovaLibre](https://kyr0.github.io/SlovaLibre/)**

![A Russian dialogue with the tutor Masha in SlovaLibre](docs/screenshot.webp)

| You learn | Explained in | Your tutors |
| --- | --- | --- |
| Russian | English or German | Маша (Masha) and Максим (Maxim) |
| German | English or Russian | Marie and Michi |
| English | Russian or German | Mary and Max |

Choose the languages at the top right. Each course has its own progress.

## What you can do

- **Basics:** letters, reading rules, numbers, times and prices, with pictures and sound.
- **Vocabulary:** cards that come back shortly before you forget them.
- **Exercises:** more than 130 worksheets per course, to solve on the screen or to print.
- **Dialogues:** 136 everyday scenes from A1 to B2. You speak or type your part.
- **Chat:** talk freely with your tutor.
- **Tests:** find out your level, from the alphabet to B2.

## Run it on your computer

You need [Git](https://git-scm.com/downloads) and [Bun](https://bun.sh/) 1.5 or newer. Download and set up SlovaLibre once:

```sh
git clone https://github.com/kyr0/SlovaLibre.git
cd SlovaLibre
bun install --frozen-lockfile
```

Start it:

```sh
bun run dev
```

Then open <http://127.0.0.1:4318>. Stop it with Ctrl+C. To update later, run `git pull` and `bun install --frozen-lockfile` in the same folder.

## Good to know

- The first visit downloads the voices and the speech recognition, about 160 MB for Russian. The chat asks before it loads another 219 MB. On a computer whose browser has no translator of its own, such as Firefox, the Russian chat loads 77 MB more.
- The chat needs a browser with WebGPU, such as a current Chrome or Edge. Chrome also translates the chat.
- Your progress is stored in your browser only. **Settings** saves it to a file and loads it again.

## More

[Development and hosting](DEVELOPMENT.md) · [Architecture](ARCH.md) · [Sources of pictures, voices and data](ASSETS.md)

SlovaLibre is free software under the [GNU General Public License 3](LICENSE). The voices, models, pictures and dictionaries of others keep their own licenses, listed in **Settings** under **Licenses**.
