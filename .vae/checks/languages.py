"""Only a course, the files of a language and a few named modules may know a single language.

Everything else asks `course` and `target`, so that one more language needs new files and no change to the code.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OWN = ("courses/", "dialogues/", "i18n/", "local/kartoffel/")
# The list of languages, the names of stored data, the habits of voices and recognizer, and the models for each language.
KNOW = {"languages.ts", "stored.ts", "learning/backup.ts", "local/habits.ts", "local/packs.ts", "local/language.ts"}
COMMENT = re.compile(r"^\s*(?://|/?\*).*$|\s//\s.*$", re.M)
RULES = [
    (re.compile("[\u0400-\u04ff]"), "text in Cyrillic letters: move it to the course or a file of the language"),
    (re.compile(r"""["'`]ru["'`]"""), 'the language "ru": use course.language'),
    (re.compile(r"(?<=[\w)\]!?])\.ru\b"), "the field .ru: use .text"),
]

found = []
for path in sorted((ROOT / "src").rglob("*.ts")):
    name = path.relative_to(ROOT / "src").as_posix()
    if name.startswith(OWN) or name in KNOW:
        continue
    code = COMMENT.sub("", path.read_text(encoding="utf-8"))
    for number, line in enumerate(code.split("\n"), 1):
        found += [f"src/{name}:{number}: {fix}" for rule, fix in RULES if rule.search(line)]
print("\n".join(found))
sys.exit(1 if found else 0)
