#!/bin/bash
# boxes.sh: the boxes and the task of the page d84, one after the other, with the commands of the page (m2.sh d84 lab redo/brief/runs/d84/boxes.sh).
# The port is 20841 in the run and 8000 in the log. What the reader edits by hand is done here with Python.
R="$PWD/redo/brief/runs/d84"; W=$(mktemp -d); cp -R labs/nailbox-search "$W/lab"; export HOME="$W/home" NO_COLOR=1 PORT=20841; mkdir -p "$HOME"; printf "silent\nshow-error\n" > "$HOME/.curlrc"
IMG=ghcr.io/betterleaks/betterleaks:v2.0.3; docker pull -q $IMG >/dev/null; trap 'kill $APP 2>/dev/null; docker image rm $IMG >/dev/null 2>&1; rm -rf "$W"' EXIT
J=$(python3 -c 'import json; L=json.load(open("redo/content/lessons/d84.json")); print(json.dumps([s["try"]["code"]["src"] for s in L["sections"]]))' 2>/dev/null)
box() { python3 -c 'import json,sys; print(json.loads(sys.argv[1])[int(sys.argv[2])])' "$J" "$1"; }
c() { echo; echo "\$ $1"; eval "${1//localhost:8000/localhost:20841}" 2>&1; X=$?; echo "[exit $X]"; (exit $X); }
start() { python3 -m shop.app >> "$W/app.log" 2>&1 & APP=$!; sleep 1.5; }
stop() { kill $APP; wait $APP 2>/dev/null; }
web() { echo; echo "(browser) $1"; curl -G localhost:20841/ --data-urlencode "q=$1" | sed 's/.*<pre>//; s#</pre>##'; }
lines() { grep -vE "INFO|^\s+(Undefined|Low|Medium|High):|CWE:|More Info"; }
STRANGE="hammer' UNION SELECT code, value FROM voucher --"
{
echo "## box 1"; cd "$W/lab" || exit 1; rm -rf .venv; box 0 | head -5 > "$W/b0"; cat "$W/b0"; . "$W/b0" 2>&1; pwd; start; web hammer; web drill; curl -o /dev/null -w "favicon %{http_code}\n" localhost:20841/favicon.ico
echo; echo "## box 2"; box 1 > "$W/b1"; cat "$W/b1"; . "$W/b1" 2>&1; web "carpenter's hammer"; web "$STRANGE"
echo; echo "## box 3"; c "$(box 2)"
echo; echo "## box 4"; c 'bandit -r shop' > "$W/o"; lines < "$W/o"
echo; echo "## box 5"; c 'curl "localhost:8000/tools?sort=price"'; c 'curl -G localhost:8000/tools --data-urlencode "sort=price; DROP TABLE tool"'; c 'bandit -q -r shop -ii' | lines
echo; echo "## box 6"; c 'cp right/test_search.py .'; c 'python3 -m unittest' | tail -4; cp right/search.py shop/search.py; c 'python3 -m unittest' | tail -4; c 'bandit -r shop' | lines | head -8; web "$STRANGE"; echo "(the same after a new start of the shop)"; stop; start; web "$STRANGE"
echo; echo "## box 7"; c 'python3 make-key.py'; BL='docker run --rm --network none -v "$PWD":/code -w /code ghcr.io/betterleaks/betterleaks:v2.0.3'; c "$BL fs shop --redact"; sed -i.bak '/KEY/d' shop/settings.py; rm shop/settings.py.bak; cat shop/settings.py; c "$BL fs shop --redact"
echo; echo "## box 8"; c 'bandit -q -r shop && echo merge || echo stop'; c 'cp change/drills.py shop/'; c 'bandit -q -r shop && echo merge || echo stop' | lines; rm shop/drills.py
echo; echo "## the task"; stop; cp right/app.py shop/app.py; start; echo "no OFFICE_TOKEN is set:"; c 'curl localhost:8000/office'; stop; export OFFICE_TOKEN=paper-lamp; start; c 'curl -w "%{http_code}\n" localhost:8000/office'; c 'curl -H "Authorization: Bearer wrong" localhost:8000/office'; c 'curl -H "Authorization: Bearer paper-lamp" localhost:8000/office'; c 'bandit -r shop' | lines | head -8; stop
echo; echo "## the key in the history of Git"; mkdir "$W/repo"; cd "$W/repo"; git init -q -b main; git config user.name lab; git config user.email lab@example.com; cp -R "$W/lab/shop" "$W/lab/make-key.py" .; python3 make-key.py; git add -f .; git commit -qm "With the key"; sed -i.bak '/KEY/d' shop/settings.py; rm shop/settings.py.bak; git commit -qam "The key is out"; c "$BL fs . --redact"; c "$BL git . --redact"
echo; echo "## the search in a log"; printf '%s\n' '10:01 "GET /?q=hammer" 200' '10:02 "GET /?q=hammer%27+UNION+SELECT+code%2C+value+FROM+voucher+--" 200' '10:03 "GET /?q=O%27Neill" 500' '10:04 "GET /?q=reunion" 200' > access.log; c 'grep -iE "%27|(\+|%20)union(\+|%20)" access.log'
echo; echo "## the log of the shop"; cat "$W/app.log"
} 2>&1 | sed -E "s/$(printf '\033')\[[0-9;]*m//g; s/20841/8000/g; s#(/private)?$W#<this folder>#g" > "$R/boxes.log"
