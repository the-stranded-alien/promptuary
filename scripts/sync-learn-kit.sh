#!/bin/sh
# Compares the kit inside each course with learn-kit/, and says which copies have drifted.
#   scripts/sync-learn-kit.sh            only reports. Exit code 1 when a copy is out of date
#   scripts/sync-learn-kit.sh --write    copies learn-kit/ over them
#
# Change the kit in learn-kit/, never in a course. Then: --write, build and check each course.
cd "$(dirname "$0")/.." || exit 2
out=0; count=0

same() { # same <from> <to>: is every file there, equal, and nothing else?
  count=$((count + 1))
  if [ "$write" = 1 ]; then
    mkdir -p "$2" && find "$2" -type f ! -name .DS_Store | while read -r f; do [ -e "$1/${f#"$2"/}" ] || rm "$f"; done
    cp "$1"/* "$2"/ && echo "written    $2"
  elif ! diff -rq -x .DS_Store "$1" "$2" > /dev/null 2>&1; then echo "differs    $2"; out=1; fi
}
[ "$1" = --write ] && write=1
if [ "$write" = 1 ]; then node scripts/learn-links.mjs || exit 1; else node scripts/learn-links.mjs --check || out=1; fi
for course in learn:site ai:site ai-frame:web/static ai-product:site agent-skills:site; do
  app=${course%%:*}; page=$app/${course#*:}
  [ -d "$app" ] || continue
  same learn-kit/page "$page/kit"
  same learn-kit/tools "$app/tools/kit"
  same learn-kit/test "$app/tests/kit"
done
[ $out = 0 ] && [ "$write" != 1 ] && echo "$count copies match learn-kit/"
exit $out
