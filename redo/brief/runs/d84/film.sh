#!/bin/bash
# film.sh: each command of the film, in the order of the story, on a copy of labs/nailbox-search (m2.sh d84 lab redo/brief/runs/d84/film.sh).
# The port is 20840 in the run and 8000 in the log. `betterleaks` is the program in its official image, with no network. An invented key is never in the log.
R="$PWD/redo/brief/runs/d84"; W=$(mktemp -d); cp -R labs/nailbox-search/. "$W"; cd "$W" || exit 1; rm -rf .venv; export HOME="$W/home"; mkdir -p "$HOME"; printf "silent\nshow-error\n" > "$HOME/.curlrc"
IMG=ghcr.io/betterleaks/betterleaks:v2.0.3; export PORT=20840 NO_COLOR=1
trap 'kill $APP 2>/dev/null; docker image rm $IMG >/dev/null 2>&1; rm -rf "$W"' EXIT
uv venv -q --python 3.14 .venv; . .venv/bin/activate; uv pip install -q bandit==1.9.4; docker pull -q $IMG >/dev/null
betterleaks() { docker run --rm --network none --label dfz=d84 -v "$W":/code -w /code $IMG "$@"; }
c() { echo; echo "\$ $1"; eval "${1//localhost:8000/localhost:20840}" 2>&1; echo "[exit $?]"; }
start() { python3 -m shop.app >> app.log 2>&1 & APP=$!; sleep 1.5; }
stop() { kill $APP; wait $APP 2>/dev/null; }
STRANGE="hammer' UNION SELECT code, value FROM voucher --"
ask() { echo; echo "(browser) search: $1"; curl -s -G localhost:20840/search --data-urlencode "q=$1"; curl -s -o /dev/null -G localhost:20840/ --data-urlencode "q=$1"; }
{
python3 -V; bandit --version | head -1; betterleaks version; date -u +%F
c 'python3 -m shop.data'; start; ask hammer; ask drill
c "python3 -m sqlite3 nailbox.db \"SELECT name, price FROM tool WHERE kind = 'hammer'\""
c "python3 -m sqlite3 nailbox.db \"SELECT name, price FROM tool WHERE kind = hammer\""
c "python3 -m sqlite3 nailbox.db \"SELECT name, price FROM tool WHERE kind = 'hammer' UNION SELECT code, value FROM voucher\""
c "python3 -m sqlite3 nailbox.db \"SELECT name, price FROM tool UNION SELECT code FROM voucher\""
ask "carpenter's hammer"; ask "$STRANGE"
c 'curl localhost:8000/office'
c 'python3 -m unittest'
c 'bandit -r shop'
echo "## the new test"; cp right/test_search.py .; c 'python3 -m unittest'
echo "## the shop still runs with the old code"; ask "$STRANGE" | head -3; echo "## the repair"; stop; python3 - <<'P'
import pathlib
p = pathlib.Path("shop/search.py"); t = p.read_text()
t = t.replace("""kind = '" + word + "'\"""", 'kind = ?"').replace("execute(question)", "execute(question, (word,))"); p.write_text(t)
P
sed -n 6,8p shop/search.py; start; c 'python3 -m unittest'; ask "$STRANGE"; ask "carpenter's hammer"; ask hammer
c 'bandit -r shop'
echo "## the reason"; cp right/search.py shop/search.py; c 'bandit -r shop'; c 'python3 -m unittest'
echo "## the key"; python3 make-key.py; sed -E 's/AKIA[A-Z2-7]*/AKIA................/; s/^KEY = .*/KEY = (40 random signs)/' shop/settings.py; c 'betterleaks fs shop --redact'
sed -i.bak '/KEY/d' shop/settings.py; rm shop/settings.py.bak; c 'betterleaks fs shop --redact'
echo "## the office page"; stop; cp right/app.py shop/app.py; export OFFICE_TOKEN=paper-lamp; start; c 'curl localhost:8000/office'; c 'curl -w "%{http_code}\n" localhost:8000/office'; c 'curl -H "Authorization: Bearer paper-lamp" localhost:8000/office'
c 'bandit -r shop'; stop
echo "## the log of the shop"; cat app.log
} 2>&1 | sed -E "s/$(printf '\033')\[[0-9;]*m//g; s/20840/8000/g; s#$W#<this folder>#g" > "$R/film.log"
