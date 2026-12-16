#!/bin/sh
# Crea il bundle con nome legato al contenuto, cosi' pagina e script restano sempre appaiati.
set -e
cd "$(dirname "$0")"
npx esbuild src/main.js --bundle --minify --format=esm --target=es2020 --legal-comments=none --outfile=docs/js/app.js
H=$(sha1sum docs/js/app.js | cut -c1-8)
cp docs/js/app.js "docs/js/app.$H.js"
# tiene solo l'ultimo e il penultimo bundle con hash
ls -t docs/js/app.*.js 2>/dev/null | tail -n +3 | xargs -r rm -f
sed -i -E "s#js/app(\.[0-9a-f]{8})?\.js#js/app.$H.js#" docs/index.html
C=$(sha1sum docs/css/app.css | cut -c1-8)
sed -i -E "s#css/app\.css(\?v=[0-9a-f]+)?#css/app.css?v=$C#" docs/index.html
echo "bundle js/app.$H.js, css v=$C"
