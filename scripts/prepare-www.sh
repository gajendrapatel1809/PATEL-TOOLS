#!/usr/bin/env bash
# Builds the "www" folder used by the Android app and the Windows app.
# Libraries are downloaded once at build time so the app works offline.
set -e

rm -rf www
mkdir -p www/lib build

cp app-index.html www/index.html
cp app.js www/app.js
cp styles.css www/styles.css
cp icon.svg www/icon.svg
cp icon-192.png www/icon-192.png
cp icon-512.png www/icon-512.png
cp icon-512.png build/icon.png

cd www/lib
curl -fsSL -o pdf-lib.min.js        https://unpkg.com/pdf-lib@1.17.1/dist/pdf-lib.min.js
curl -fsSL -o pdf.min.js            https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.min.js
curl -fsSL -o pdf.worker.min.js     https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js
curl -fsSL -o jszip.min.js          https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js
curl -fsSL -o FileSaver.min.js      https://cdnjs.cloudflare.com/ajax/libs/FileSaver.js/2.0.5/FileSaver.min.js
curl -fsSL -o qrcode.min.js         https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js

echo "www ready:"
ls -la ../ .
