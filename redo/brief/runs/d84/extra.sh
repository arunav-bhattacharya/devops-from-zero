#!/bin/bash
# extra.sh: the facts of the page that the film does not show. Only Python and bandit, no Docker, so it runs on each computer.
R="$PWD/redo/brief/runs/d84"; W=$(mktemp -d); cp -R labs/nailbox-search/. "$W"; cd "$W" || exit 1; rm -rf .venv; export HOME="$W/home" NO_COLOR=1; mkdir -p "$HOME"; trap 'rm -rf "$W"' EXIT
uv venv -q --python 3.14 .venv; . .venv/bin/activate; uv pip install -q bandit==1.9.4
short() { grep -E "Issue|Severity: |Location|No issues"; }
{
python3 -V; bandit --version | head -1; python3 -c 'import sqlite3; print("SQLite", sqlite3.sqlite_version)'; python3 -m shop.data
echo; echo "## only findings with confidence medium or more: -ii"; bandit -q -r shop -ii | short
echo; echo "## the time of one scan"; for i in 1 2 3; do /usr/bin/time -p bandit -q -r shop 2>&1 >/dev/null | grep real; done
echo; echo "## what bandit sees of five ways to glue"; mkdir glue
cat > glue/a.py <<'P'
def plus(db, word):
    return db.execute("SELECT name FROM tool WHERE kind = '" + word + "'")
P
cat > glue/b.py <<'P'
def f_text(db, word):
    return db.execute(f"SELECT name FROM tool WHERE kind = '{word}'")
P
cat > glue/c.py <<'P'
def percent(db, word):
    return db.execute("SELECT name FROM tool WHERE kind = '%s'" % word)
P
cat > glue/d.py <<'P'
def join(db, word):
    parts = ["SELECT name FROM tool WHERE kind = '", word, "'"]
    return db.execute("".join(parts))
P
cat > glue/e.py <<'P'
def two_lines(db, word):
    start = "SELECT name FROM tool WHERE kind = '"
    question = start + word
    return db.execute(question + "'")
P
for f in a b c d e; do echo "-- $(sed -n 1p glue/$f.py)"; bandit -q glue/$f.py | short; [ -z "$(bandit -q glue/$f.py | short)" ] && echo "no finding"; done
echo; echo "## a password with two names"; mkdir pw; printf 'OFFICE_PASSWORD = "hammer2026"\nOFFICE_WORD = "hammer2026"\n' > pw/a.py; bandit -q pw/a.py | short
echo; echo "## a column name as a parameter"; python3 - <<'P'
import sqlite3
from shop.data import fill
db = fill(sqlite3.connect(":memory:"))
print("ORDER BY ? with price:", db.execute("SELECT name, price FROM tool ORDER BY ?", ("price",)).fetchall())
print("ORDER BY price:       ", db.execute("SELECT name, price FROM tool ORDER BY price").fetchall())
glue = lambda w: "SELECT name, price FROM tool WHERE kind = '" + w + "'"
print("' OR 1=1 -- :", db.execute(glue("' OR 1=1 --")).fetchall())
print("the tables:", db.execute("SELECT name FROM sqlite_schema").fetchall())
try: db.execute(glue("hammer'; DELETE FROM tool --"))
except sqlite3.Error as e: print("a second command:", type(e).__name__, "-", e)
print("no hammer with a parameter:", db.execute("SELECT name, price FROM tool WHERE kind = ?", ("' OR 1=1 --",)).fetchall())
P
echo; echo "## the shell has the same border"; printf 'hello\n' > photo.jpg
cat > size.py <<'P'
import subprocess
import sys

name = sys.argv[1]
subprocess.run("wc -c " + name, shell=True)
P
cat > size_safe.py <<'P'
import subprocess
import sys

name = sys.argv[1]
subprocess.run(["wc", "-c", name])
P
for f in size.py size_safe.py; do for n in photo.jpg "photo.jpg; echo I am a command"; do echo "\$ python3 $f \"$n\""; python3 $f "$n" 2>&1; done; bandit -q $f | short; done
} 2>&1 | sed "s#$W#<this folder>#g" > "$R/extra.log"
