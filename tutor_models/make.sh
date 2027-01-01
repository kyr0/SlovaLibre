#!/bin/sh
# Builds tutors from the base heads to the files of the app: sh tutor_models/make.sh [name…]
# Keeps portraits that exist. To get another one, delete it or run portrait.ts.
set -e
cd "$(dirname "$0")"
blender="${BLENDER:-/Applications/Blender.app/Contents/MacOS/Blender}"
[ $# -gt 0 ] || set -- marie michi mary max

[ -f work/base-male/base.json ] || bun decode.ts
for kind in female male; do
  [ -f "work/guide-$kind.png" ] || "$blender" -b --factory-startup -P guide.py -- "$kind" > "work/guide-$kind.log"
  [ -f "work/guide-$kind.png.points.json" ] || uv run -q landmarks.py "work/guide-$kind.png"
done
for name in "$@"; do
  mkdir -p "work/$name"
  if [ ! -f "portraits/$name.png" ]; then
    "$blender" -b --factory-startup -P guide.py -- "$name" > "work/$name/guide.log"
    bun portrait.ts "$name"
    rm -f "portraits/$name.png.points.json"
  fi
  [ -f "portraits/$name.png.points.json" ] || uv run -q landmarks.py "portraits/$name.png"
done
# These two need about 10 seconds a tutor and little memory, so all tutors run at once.
pids=""
for name in "$@"; do
  (uv run -q segment.py "$name" && uv run -q build.py "$name") > "work/$name/build.log" 2>&1 &
  pids="$pids $!"
done
failed=""
for pid in $pids; do wait "$pid" || failed=yes; done
for name in "$@"; do tail -n 1 "work/$name/build.log"; done
[ -z "$failed" ] || { echo "A step failed, see tutor_models/work/<name>/build.log" >&2; exit 1; }
bun pack.ts "$@"
