#!/bin/sh
# Redraws the share pictures in public/images. Needs Google Chrome on a Mac.
# /images/* is cached for a year, so if a picture changes after it went live,
# save it under a new name and update src/utils/shareCard.ts.
set -e
cd "$(dirname "$0")/../.."
for card in pl en pragmatiq-pl pragmatiq-en; do
  out=$(mktemp -d)
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --no-first-run \
    --user-data-dir="$out/profile" --allow-file-access-from-files --window-size=1200,630 --force-device-scale-factor=1 \
    --virtual-time-budget=2000 --screenshot="$out/card.png" "file://$PWD/scripts/share-cards/card.html#$card" 2>/dev/null
  node -e "require('sharp')('$out/card.png').extract({left:0,top:0,width:1200,height:630}).jpeg({quality:86,mozjpeg:true}).toFile('public/images/share-$card.jpg').then(i=>console.log('$card',i.width+'x'+i.height,Math.round(i.size/1024)+' KB'))"
done
