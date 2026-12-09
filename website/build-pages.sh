#!/usr/bin/env bash
# Builds a self-contained copy of the craft-desk site for GitHub Pages.
# The source in website/ reaches up to ../assets, ../imgs and the resume PDF;
# this copies only the files the site uses and rewrites those paths to live
# beside index.html, so the output can be the root of any Pages repo.
#
#   usage: website/build-pages.sh <output-dir>
#   e.g.   website/build-pages.sh ../mikkei-chester.github.io
#
# The output dir's own .git (if any) is left alone; site files are replaced.
set -euo pipefail

SRC="$(cd "$(dirname "$0")" && pwd)"   # .../website
ROOT="$(cd "$SRC/.." && pwd)"           # repo root
OUT="${1:?usage: build-pages.sh <output-dir>}"
mkdir -p "$OUT"
OUT="$(cd "$OUT" && pwd)"

if [ "$OUT" = "$ROOT" ] || [ "$OUT" = "$SRC" ]; then
  echo "refusing to build into the source tree: $OUT" >&2; exit 1
fi

ASSETS=(
  props/blue-ruler.svg props/blue-scissors.png props/drafting-compass.svg
  props/keyboard-top-clean.png props/lanyard-id-frame.svg props/mini-clipboard.svg
  props/pink-binder-clip.png props/yellow-cursor.png props/yellow-folder.png
  props/yellow-pencil.png props/yellow-triangle-ruler.png
  textures/crumpled-paper.jpg textures/wood-desk.jpg
  vectors/arrow-doodle.svg vectors/cutting-mat-grid.svg
  vectors/sparkle-blue.svg vectors/sparkle-pink.svg
)
IMGS=(
  "PetSim RPG-A Virtual Pet Simulation and Training System.pdf"
  bloodlink-admin.jpg bloodlink-home.jpg civicpatrol.png civicpatrol-before.jpg
  daybrik.png flow.png flow-before.jpg
  obstacle-circuit-clean.jpg obstacle_avoidance_car.jpg
  petsim-paper.png picshur-clean.png qbank.png sarry-scan.webp sarry-web.png
)

# clear previous site files (never .git)
find "$OUT" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +

# site files, with ../ paths rewritten to sit beside index.html
for f in index.html style.css script.js motion.css motion.js; do
  sed -e 's#\.\./assets/#assets/#g' \
      -e 's#\.\./imgs/#imgs/#g' \
      -e 's#\.\./Mike_Chester_Dumail_Resume\.pdf#Mike_Chester_Dumail_Resume.pdf#g' \
      "$SRC/$f" > "$OUT/$f"
done
cp -R "$SRC/img" "$OUT/img"

for a in "${ASSETS[@]}"; do
  mkdir -p "$OUT/assets/craft-desk/$(dirname "$a")"
  cp "$ROOT/assets/craft-desk/$a" "$OUT/assets/craft-desk/$a"
done
mkdir -p "$OUT/imgs"
for i in "${IMGS[@]}"; do cp "$ROOT/imgs/$i" "$OUT/imgs/$i"; done
cp "$ROOT/Mike_Chester_Dumail_Resume.pdf" "$OUT/"
touch "$OUT/.nojekyll"   # serve files as-is, skip Jekyll

if grep -nE '\.\./(assets|imgs)/|\.\./Mike_' "$OUT"/index.html "$OUT"/style.css "$OUT"/script.js; then
  echo "unrewritten ../ paths remain (above)" >&2; exit 1
fi
echo "built $(find "$OUT" -type f ! -path '*/.git/*' | wc -l | tr -d ' ') files into $OUT"
