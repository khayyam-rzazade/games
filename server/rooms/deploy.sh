#!/bin/bash
# Logicers Rooms: puts this folder's worker.js online (28 Dec 2026). A push does not do it: GitHub has no build for logicers-rooms (nor for logicers-me and logicers-checkin).
#   bash ~/games/server/rooms/deploy.sh
# It looks up the id of the database "logicers-rooms", which wrangler.toml leaves open, and changes nothing else. The rooms and their results stay as they are.
cd "$(dirname "$0")" || exit 1
ID=$(npx --yes wrangler d1 list --json 2>/dev/null | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{const x=JSON.parse(s.slice(s.indexOf("["))).find(d=>d.name==="logicers-rooms");process.stdout.write(x?x.uuid:"")}catch(e){}})')
if [ -z "$ID" ]; then echo "I could not find the database logicers-rooms. Nothing was changed. Send this line to Claude."; npx --yes wrangler d1 list; exit 1; fi
trap 'rm -f .deploy.toml' EXIT
sed "s|^database_id = .*|database_id = \"$ID\"|" wrangler.toml > .deploy.toml
npx --yes wrangler deploy --config .deploy.toml --keep-vars
