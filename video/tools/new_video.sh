#!/usr/bin/env bash
# Creates a new AZPOL.PL video project from the proven template (video/murad-family-reunion).
# Usage: video/tools/new_video.sh <slug>      e.g. video/tools/new_video.sh karta-pobytu
set -euo pipefail
SLUG="${1:?usage: new_video.sh <slug>}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$ROOT/murad-family-reunion"
DST="$ROOT/$SLUG"
[ -e "$DST" ] && { echo "already exists: $DST"; exit 1; }
mkdir -p "$DST"
# copy code + shared assets, skip renders, generated audio, node_modules and story-specific data
tar -C "$SRC" -cf - \
  --exclude=./node_modules --exclude=./out --exclude=./.remotion \
  --exclude='./public/assets/audio/*' --exclude='./data/*' --exclude=./AZPOL_Murad_Assets \
  . | tar -C "$DST" -xf -
mkdir -p "$DST/out" "$DST/data" "$DST/public/assets/audio"
sed -i "s/azpol-murad-family-reunion/azpol-$SLUG/" "$DST/package.json"
sed -i "s#out/AZPOL_Murad_Family_Reunion_Final.mp4#out/AZPOL_${SLUG}_Final.mp4#g; s#out/AZPOL_Murad_Preview.mp4#out/AZPOL_${SLUG}_Preview.mp4#g" "$DST/package.json"
sed -i "s#out/AZPOL_Murad_Subtitles.srt#out/AZPOL_${SLUG}_Subtitles.srt#" "$DST/scripts/build_timeline.py"
(cd "$DST" && npm install --silent >/dev/null 2>&1 && echo "npm install ok")
echo "Created $DST"
