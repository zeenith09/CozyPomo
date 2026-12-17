#!/usr/bin/env bash
# Adds Study Buddy to the app menu and the Desktop, so it can be opened with a double-click.
set -e

APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
chmod +x "$APP_DIR/scripts/launch-desktop.sh"
ENTRY="$(sed "s#__APP_DIR__#$APP_DIR#g" "$APP_DIR/scripts/study-buddy.desktop.in")"
DESKTOP_DIR="$(xdg-user-dir DESKTOP 2>/dev/null || true)"

for dir in "$HOME/.local/share/applications" "${DESKTOP_DIR:-$HOME/Desktop}"; do
  mkdir -p "$dir"
  printf '%s\n' "$ENTRY" >"$dir/study-buddy.desktop"
  chmod +x "$dir/study-buddy.desktop"
  # Ubuntu only runs desktop-icon launchers that are marked trusted.
  gio set "$dir/study-buddy.desktop" metadata::trusted true 2>/dev/null || true
  echo "Installed $dir/study-buddy.desktop"
done

# Open the app now, detached from this terminal.
setsid bash "$APP_DIR/scripts/launch-desktop.sh" >/dev/null 2>&1 < /dev/null &
echo "Opening Study Buddy (first launch takes a few seconds to build)."
