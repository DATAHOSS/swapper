#!/bin/sh
set -eu

ROOT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
VERSION=$(cat "$ROOT_DIR/VERSION")
DIST_DIR="$ROOT_DIR/dist"
ZIP_PATH="$DIST_DIR/swapper-$VERSION.zip"

rm -rf "$DIST_DIR"
mkdir -p "$DIST_DIR"

cd "$ROOT_DIR"
zip -r "$ZIP_PATH" \
  manifest.json \
  src \
  README.md \
  VERSION \
  CHANGELOG.md \
  LICENSE \
  -x "*.DS_Store"

echo "$ZIP_PATH"
