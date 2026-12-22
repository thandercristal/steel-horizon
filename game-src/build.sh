#!/bin/sh
# Builds the game into public/ (index.html + game.js). Fonts and CSS are inlined so the app only downloads two files.
cd "$(dirname "$0")" && mkdir -p public
NAME=$(python3 -c "import json;print(json.load(open('version.json'))['name'])")
npx esbuild src/main.js --bundle --minify --format=iife --target=es2020 --define:__VERSION__="\"$NAME\"" --outfile=public/game.js --log-level=warning || exit 1
python3 - <<'PY'
import base64
face = lambda fam, w, f: "@font-face{font-family:'%s';font-weight:%d;src:url(data:font/woff2;base64,%s) format('woff2')}" % (fam, w, base64.b64encode(open('fonts/'+f,'rb').read()).decode())
css = face('Barlow Condensed',600,'barlow-condensed-latin-600-normal.woff2')+face('Barlow Condensed',800,'barlow-condensed-latin-800-normal.woff2')+face('Barlow',500,'barlow-latin-500-normal.woff2')+'\n'+open('src/style.css').read()
open('public/index.html','w').write(open('src/index.html').read().replace('/*CSS*/',css))
PY
cp version.json public/version.json; cp src/jetrec.js public/jetrec.js
