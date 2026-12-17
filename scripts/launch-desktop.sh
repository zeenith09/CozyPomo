#!/usr/bin/env bash
# Builds the desktop bundle and starts Study Buddy. Used by the app-menu / Desktop launcher.
set -e

APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
LOG="${XDG_CACHE_HOME:-$HOME/.cache}/study-buddy-launch.log"

# Desktop launchers don't read ~/.bashrc, so load nvm (node) and pnpm explicitly.
[ -s "$HOME/.nvm/nvm.sh" ] && . "$HOME/.nvm/nvm.sh" >/dev/null
export PATH="$HOME/.local/share/pnpm:$PATH"

cd "$APP_DIR"
mkdir -p "$(dirname "$LOG")"
pnpm build:desktop >"$LOG" 2>&1
exec ./node_modules/.bin/electron . --no-sandbox >>"$LOG" 2>&1
