#!/bin/sh
# Install Bloodletter into a Herdr config folder without touching other layouts.
set -eu
here=$(cd "$(dirname "$0")/.." && pwd)
dest="${HERDR_APP_HOME:-$HOME/.config/herdr-app}"
mkdir -p "$dest/layouts" "$dest/themes" "$dest/mods"
cp "$here/layouts/bloodletter.json" "$dest/layouts/bloodletter.json"
cp "$here/themes/bloodletter.json" "$dest/themes/bloodletter.json"
if [ -f "$here/preview.png" ]; then
  cp "$here/preview.png" "$dest/layouts/bloodletter.png"
fi
for mod in "$here"/mods/bloodletter-*; do
  name=$(basename "$mod")
  rm -rf "$dest/mods/$name"
  cp -R "$mod" "$dest/mods/$name"
done
echo "Bloodletter synced to $dest"
