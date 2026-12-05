#!/usr/bin/env bash
# Make the root promptuary-* skills available when Claude Code runs inside an app folder.
#   ./scripts/link-skills.sh <app-folder>   symlink into <app>/.claude/skills/
#   ./scripts/link-skills.sh --user         symlink into ~/.claude/skills/ (all projects)
# Symlinks keep one source of truth: edit the skill once at the root.
# Existing files with the same name are left alone.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$ROOT/.claude/skills"

if [[ $# -ne 1 ]]; then echo "Usage: $0 <app-folder> | --user" >&2; exit 1; fi
if [[ "$1" == "--user" ]]; then DEST="$HOME/.claude/skills"; else
  APP="$ROOT/${1%/}"
  [[ -d "$APP" ]] || { echo "No such app folder: $APP" >&2; exit 1; }
  DEST="$APP/.claude/skills"
fi
mkdir -p "$DEST"
for skill in "$SRC"/*/; do
  skill="${skill%/}"
  name="$(basename "$skill")"
  if [[ -e "$DEST/$name" || -L "$DEST/$name" ]]; then echo "skip  $name (already exists)"; continue; fi
  ln -s "$skill" "$DEST/$name" && echo "link  $name → $DEST/$name"
done
echo "Done. Add the linked folders to the app's .gitignore if you don't want them committed."
