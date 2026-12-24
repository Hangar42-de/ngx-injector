#!/usr/bin/env bash
set -euo pipefail
repo=$(cd "$(dirname "$0")/.." && pwd)
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
cd "$repo"
npm run build -- ngx-injector
npm pack ./dist/ngx-injector --pack-destination "$tmp" --ignore-scripts >/dev/null
archive=$(find "$tmp" -maxdepth 1 -name '*.tgz' -print)
cd "$tmp"
npx --yes @angular/cli@22.3.2 new packed-consumer --skip-git --skip-install --defaults --routing=false --style=css --package-manager=npm
cd packed-consumer
npm install --ignore-scripts "$archive"
cp "$repo/scripts/packed-consumer/"*.ts src/app/
npm run build
npm test -- --watch=false
