#!/bin/sh
# Compares every app's copy of the brand files with brand/tokens/, and says which have drifted.
#   scripts/sync-brand.sh            only reports. Exit code 1 when a copy is out of date
#   scripts/sync-brand.sh --write    also copies the brand's version over the ones that differ
#
# A "Copied from" note at the top of a copy is ignored, and kept. Todos is never written:
# it has a deliberate change (.theme-scope), so update that one by hand.
cd "$(dirname "$0")/.." || exit 2
out=0; count=0; work=$(mktemp -d) || exit 2; trap 'rm -rf "$work"' EXIT

for copy in $(find . \( -name node_modules -o -name dist -o -name out -o -name .next -o -name .git -o -name .claude -o -path ./brand \) -prune -o \
    \( -name promptuary.css -o -name tailwind-theme.css -o -name echarts-theme.js \) -print | sort); do
  from="brand/tokens/$(basename "$copy")"; count=$((count + 1))
  # The note: a first comment that says "Copied from"
  awk 'NR==1 && !/Copied from/ {exit} {print} /\*\// {exit}' "$copy" > "$work/note"
  tail -n "+$(($(wc -l < "$work/note") + 1))" "$copy" > "$work/body"
  case "$copy" in ./todos/*promptuary.css) sed 's/^:root, \.theme-scope {/:root {/' "$work/body" > "$work/b" && mv "$work/b" "$work/body" ;; esac
  cmp -s "$from" "$work/body" && continue
  case "$1:$copy" in
    --write:./todos/*) echo "by hand    $copy"; out=1 ;;
    --write:*) cat "$work/note" "$from" > "$work/new" && cp "$work/new" "$copy" && echo "updated    $copy" ;;
    *) echo "differs    $copy"; out=1 ;;
  esac
done
[ $out = 0 ] && echo "$count copies match brand/tokens/"
exit $out
