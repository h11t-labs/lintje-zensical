#!/usr/bin/env bash
# Copies Lintje's built files into the theme, where the package carries them. Without an argument
# it fetches the version in LINTJE_VERSION from npm; with one it takes a Lintje checkout that has
# run `npm run build:elements` and `npm run build:icons`.
set -euo pipefail

out="src/lintje_zensical/theme/assets/lintje"

if [ $# -eq 0 ]; then
  version="$(tr -d '[:space:]' < LINTJE_VERSION)"
  tmp="$(mktemp -d)"
  trap 'rm -rf "$tmp"' EXIT
  (cd "$tmp" && npm pack "lintje@$version" --silent >/dev/null && tar xzf "lintje-$version.tgz")
  src="$tmp/package"
else
  src="$1"
fi

for dir in "$src/dist-elements" "$src/dist-icons"; do
  [ -d "$dir" ] || { echo "Missing $dir: build Lintje first." >&2; exit 1; }
done

rm -rf "$out"
mkdir -p "$out"
# The theme loads core.js and one file per tag, never a whole bundle; types are for TypeScript hosts.
cp "$src/dist-elements/core.js" "$out/"
cp -R "$src"/dist-elements/{chunks,tag,workers,fonts} "$out/"
cp "$src"/dist-elements/{tokens.css,fonts.css,prose.css} "$out/"
find "$out" -name '*.d.ts' -delete
cp -R "$src/dist-icons" "$out/icons"
# What travels with Lintje's files: its licence, its notices (the icons and the font) and its version.
cp "$src/LICENSE" "$src/NOTICE.md" "$out/"
python3 -c 'import json, sys; print(json.load(open(sys.argv[1]))["version"])' "$src/package.json" > "$out/VERSION"
echo "Lintje $(cat "$out/VERSION") copied to $out"
