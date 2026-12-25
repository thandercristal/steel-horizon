#!/bin/sh
# Builds the game into public/ (index.html + game.js). Fonts and CSS are inlined so the app only downloads two files.
cd "$(dirname "$0")" && mkdir -p public
NAME=$(python3 -c "import json;print(json.load(open('version.json'))['name'])")
npx esbuild src/main.js --bundle --minify --format=iife --target=es2020 --define:__VERSION__="\"$NAME\"" --outfile=public/game.js --log-level=warning || exit 1
npx esbuild src/boul/main.js --bundle --minify --format=iife --target=es2020 --loader:.css=text --outfile=public/boul.js --log-level=warning || exit 1
python3 - <<'PY'
import base64
face = lambda fam, w, f: "@font-face{font-family:'%s';font-weight:%d;src:url(data:font/woff2;base64,%s) format('woff2')}" % (fam, w, base64.b64encode(open('fonts/'+f,'rb').read()).decode())
css = face('Barlow Condensed',600,'barlow-condensed-latin-600-normal.woff2')+face('Barlow Condensed',800,'barlow-condensed-latin-800-normal.woff2')+face('Barlow',500,'barlow-latin-500-normal.woff2')
img = lambda n: 'data:image/jpeg;base64,' + base64.b64encode(open('src/pick/'+n,'rb').read()).decode()
pick = open('src/pick/pick.js').read().replace('/*STEEL*/',img('steel.jpg')).replace('/*BOUL*/',img('boulevard.jpg'))
open('public/index.html','w').write(open('src/index.html').read().replace('/*FONTS*/',css).replace('/*CSS*/',open('src/style.css').read()).replace('/*PICKCSS*/',open('src/pick/pick.css').read()).replace('/*PICK*/',pick))
PY
cp version.json public/version.json; cp src/jetrec.js public/jetrec.js
