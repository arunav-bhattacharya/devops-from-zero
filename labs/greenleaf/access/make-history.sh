#!/usr/bin/env bash
# make-history.sh: makes the small repository shop-code. Its first commit has an invented password, and a later commit deletes it.
set -e
here=$(cd "$(dirname "$0")" && pwd); rm -rf shop-code; git init -q -b main shop-code; cd shop-code
OLD="olive-pot-$((1000 + RANDOM % 9000))"      # an invention, a new one at each start
save() { git add -A; GIT_AUTHOR_DATE="$1T10:00:00Z" GIT_COMMITTER_DATE="$1T10:00:00Z" git -c user.name=Greenleaf -c user.email=team@greenleaf.example -c commit.gpgsign=false commit -qm "$2"; }
cp "$here/shop/app.py" .
printf '"""The settings of the shop."""\n\nDB_HOST = "db.greenleaf.example"\nDB_PASSWORD = "%s"\n' "$OLD" > settings.py; save 2025-10-06 "First version of the shop"
echo "# The web shop of Greenleaf" > README.md; save 2025-10-20 "Add a README"
cp "$here/shop/settings.py" .; save 2025-12-15 "Remove the password from the code"
echo "It shows the price of a plant." >> README.md; save 2026-04-09 "Say what the shop does"
git --no-pager log --format='%h %as %s'
