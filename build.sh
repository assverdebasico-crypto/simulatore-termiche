#!/bin/sh
set -e
cd "$(dirname "$0")"
npx esbuild src/main.js --bundle --minify --format=esm --target=es2020 --legal-comments=none --outfile=docs/js/app.js
ls -la docs/js/app.js
