#!/usr/bin/env bash
# Build the practice repository of Bookshop, an example shop.
#
#   bash make-shop.sh         ~/grace/bookshop: six commits, and the cart is complete
#   bash make-shop.sh start   ~/grace/bookshop-start: three commits, and the cart waits for its first commit
#
# Each name, address and date is fixed, so the commit ids are the same on each computer.
# If the script made the folder before, it makes it new. It does not touch another folder.
set -euo pipefail

case "${1:-all}" in
  all)   shop="$HOME/grace/bookshop" ;;
  start) shop="$HOME/grace/bookshop-start" ;;
  *)     echo "usage: bash make-shop.sh [start]" >&2; exit 2 ;;
esac

if [ -e "$shop" ]; then
  if [ ! -f "$shop/.git/made-by-make-shop" ]; then
    echo "make-shop: $shop exists, and this script did not make it" >&2
    exit 1
  fi
  rm -rf "$shop"
fi

# Your own Git settings must not change the commits.
export GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_NOSYSTEM=1

git init --quiet --initial-branch=main "$shop"
cd "$shop"
touch .git/made-by-make-shop
git config user.name "Grace"
git config core.pager cat   # Git prints its answer directly. The reader less can wait, or take a letter of the next pasted line
git config user.email "grace@example.com"
git config commit.gpgsign false

# save DATE MESSAGE FILE...: one commit with a fixed date
save() {
  export GIT_AUTHOR_DATE="$1" GIT_COMMITTER_DATE="$1"
  local message="$2"
  shift 2
  git add "$@"
  git commit --quiet -m "$message"
}

# The first three commits: the shop before the cart
printf '%s\n' '# Bookshop' '' 'A small online shop for books.' > README.md
printf '%s\n' '.env' '*.log' > .gitignore
printf '%s\n' 'DB_PASSWORD=only-an-example' > .env
save "2026-10-05T10:00:00+0000" "Start the Bookshop project" README.md .gitignore

printf '%s\n' '"""The delivery cost of Bookshop, in euros."""' '' 'COST = 4' 'FREE_FROM = 30' > delivery.py
save "2026-10-05T11:30:00+0000" "Add the delivery cost" delivery.py

printf '%s\n' '"""The delivery cost of Bookshop, in euros."""' '' 'COST = 4' 'FREE_FROM = 20' > delivery.py
save "2026-10-05T15:00:00+0000" "Free delivery from 20 euros" delivery.py

# The morning of Grace: the cart in three commits
cat > cart.py <<'PY'
"""The shopping cart of Bookshop."""

cart = {}


def add(book):
    cart[book] = cart.get(book, 0) + 1
PY
echo "Gift cards for Christmas?" > ideas.txt
if [ "$shop" = "$HOME/grace/bookshop-start" ]; then
  echo "Made ~/grace/bookshop-start: 3 commits, and 2 new files with no commit."
  exit 0
fi
save "2026-10-06T10:00:00+0000" "Add the cart" cart.py

cat >> cart.py <<'PY'


def change(book, number):
    cart[book] = number
PY
save "2026-10-06T11:00:00+0000" "Change the number of a book" cart.py

cat >> cart.py <<'PY'


def remove(book):
    cart.clear()
PY
save "2026-10-06T12:00:00+0000" "Remove a book from the cart" cart.py

echo "Made ~/grace/bookshop: 6 commits. The newest one is $(git rev-parse --short HEAD)."
