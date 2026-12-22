#!/bin/sh
# Builds the game into public/ (index.html + game.js). Version label comes from version.json.
cd "$(dirname "$0")"
NAME=$(python3 -c "import json;print(json.load(open('version.json'))['name'])")
npx esbuild src/main.js --bundle --minify --format=iife --target=es2020 --define:__VERSION__="\"$NAME\"" --outfile=public/game.js --log-level=warning
cp version.json public/version.json
