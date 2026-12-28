#!/bin/bash
# try.sh: first trials of the tools (m2.sh d84 lab redo/brief/runs/d84/try.sh)
R="$PWD/redo/brief/runs/d84"; W=$(mktemp -d); cp -R labs/nailbox-search/. "$W"; cd "$W" || exit 1; export HOME="$W/home"; mkdir -p "$HOME"
{
IMG=ghcr.io/betterleaks/betterleaks:v2.0.3
trap 'docker image rm $IMG >/dev/null 2>&1; rm -rf "$W"' EXIT
uv venv -q --python 3.14 .venv; . .venv/bin/activate; uv pip install -q bandit==1.9.4
docker pull -q $IMG; docker image ls $IMG
bl() { docker run --rm --network none -v "$W":/code -w /code $IMG "$@"; echo "[exit $?]"; }
bl version; bl fs --help
python3 -m shop.data; python3 make-key.py
echo "## key id only"; sed -i.bak "/^KEY =/d" shop/settings.py; rm shop/settings.py.bak; bl fs shop --redact
echo "## with a secret"; python3 make-key.py
bl fs shop --redact
echo "## a weak password and vouchers"; cat > shop/settings.py <<'P'
OFFICE_PASSWORD = "hammer2026"
DB_PASSWORD = "olive-pot-4711"
P
bl fs shop --redact; bandit -q -r shop | grep -E "Issue|Sever|Loca"
echo "## the same password with another name"; echo 'OFFICE_WORD = "hammer2026"' > shop/settings.py; bl fs shop --redact; bandit -q -r shop | grep -A2 -E "B105"; grep -n VOUCHERS shop/data.py
echo "## clean"; rm shop/settings.py; bl fs shop --redact
echo "## bandit: other ways to glue"; mkdir x; cat > x/a.py <<'P'
def a(db, w):
    return db.execute("".join(["SELECT name FROM tool WHERE kind = '", w, "'"]))
def b(db, w):
    start = "SELECT name FROM tool WHERE kind = '"
    q = start + w
    return db.execute(q + "'")
def c(db, w):
    return db.execute("SELECT name FROM tool WHERE kind = '%s'" % w)
def d(db, w):
    return db.execute("SELECT name FROM tool WHERE kind = '{}'".format(w))
P
bandit -q -r x | grep -E "Issue|Sever|Loca"
echo "## order by a parameter"; python3 - <<'P'
import sqlite3
from shop.data import fill
db=fill(sqlite3.connect(":memory:"))
print(db.execute("SELECT name, price FROM tool ORDER BY ?",("price",)).fetchall()); print(db.execute("SELECT name, price FROM tool ORDER BY price").fetchall())
try: db.execute("SELECT 1; SELECT 2")
except Exception as e: print(type(e).__name__, e)
P
echo "## after the repair"; cp right/search.py shop/search.py; cp right/test_search.py .; python3 -m unittest; bandit -r shop; echo "[exit $?]"; bandit -q -r shop; echo "[exit $?]"
} 2>&1 | sed -E "s/$(printf '\033')\[[0-9;]*m//g" > "$R/try.log"
