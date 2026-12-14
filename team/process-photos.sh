#!/usr/bin/env bash
set -euo pipefail

# Processes square-cropped, EXIF-stripped 800x800 and 400x400 WebP portraits
# from team/photos/<member-id>.<jpg|jpeg|png|webp> into public/team/.

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
INPUT_DIR="$ROOT_DIR/team/photos"
OUTPUT_DIR="$ROOT_DIR/public/team"

if ! command -v cwebp >/dev/null 2>&1; then
  echo "Error: cwebp is required (brew install webp)." >&2
  exit 1
fi

if ! command -v sips >/dev/null 2>&1; then
  echo "Error: sips is required on macOS to inspect/normalize image dimensions." >&2
  exit 1
fi

if [ ! -d "$INPUT_DIR" ]; then
  echo "No team/photos directory found at $INPUT_DIR. Skipping photo export."
  exit 0
fi

mkdir -p "$OUTPUT_DIR"
TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

shopt -s nullglob nocaseglob
FILES=("$INPUT_DIR"/*.{jpg,jpeg,png,webp})
shopt -u nocaseglob

if [ ${#FILES[@]} -eq 0 ]; then
  echo "No photos found in $INPUT_DIR."
  exit 0
fi

for src in "${FILES[@]}"; do
  base="$(basename "$src")"
  slug="${base%.*}"
  norm="$TMP_DIR/${slug}.png"

  # Normalize orientation/format into temporary PNG first
  sips -s format png "$src" --out "$norm" >/dev/null

  width="$(sips -g pixelWidth "$norm" | awk '/pixelWidth/ {print $2}')"
  height="$(sips -g pixelHeight "$norm" | awk '/pixelHeight/ {print $2}')"

  if [ "$width" -lt "$height" ]; then
    side="$width"
  else
    side="$height"
  fi

  crop_x=$(( (width - side) / 2 ))
  crop_y=$(( (height - side) / 2 ))

  cwebp -quiet -metadata none -q 85 -crop "$crop_x" "$crop_y" "$side" "$side" -resize 800 800 "$norm" -o "$OUTPUT_DIR/${slug}-800.webp"
  cwebp -quiet -metadata none -q 85 -crop "$crop_x" "$crop_y" "$side" "$side" -resize 400 400 "$norm" -o "$OUTPUT_DIR/${slug}-400.webp"

  echo "Processed $base -> public/team/${slug}-800.webp, public/team/${slug}-400.webp (EXIF stripped)"
done
