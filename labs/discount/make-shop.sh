#!/usr/bin/env bash
# make-shop.sh: the Bookshop, Olivia, Tom and one shared repository, on your own disk.
#
# Usage:  bash make-shop.sh [folder] [friday|review|two-branches]
#         The folder must not exist. Without a name it is ~/bookshop.
#
#   origin.git   the shared repository. It does the job of GitHub.
#   olivia/      the laptop of Olivia
#   tom/         the laptop of Tom
#
# friday         Olivia pushed the new discount directly to main. The shop is in
#                shop/prices.py, with the line DISCOUNT = 0.5.
# review         The push is undone. The same line waits on the branch
#                five-percent-off, and Tom must read it.
# two-branches   The discount is right and has the version v1.4.1. Two new
#                branches wait: clear-name and cart. The tests of both are good.
set -euo pipefail

here="$(cd "$(dirname "$0")" && pwd)"
dest="${1:-$HOME/bookshop}"
stage="${2:-friday}"
case "$stage" in friday|review|two-branches) ;; *)
  echo "make-shop: use friday, review or two-branches, not $stage" >&2; exit 2 ;;
esac
if [ -e "$dest" ]; then
  echo "make-shop: $dest exists already. Use a different folder." >&2
  exit 1
fi

# Only in this script: no settings of yours, so the commit ids are always the same.
export GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_NOSYSTEM=1

# at DATE COMMAND...: run a git command at this date.
at() { local d="$1"; shift; GIT_AUTHOR_DATE="$d" GIT_COMMITTER_DATE="$d" "$@"; }

# save DATE MESSAGE: commit all changes in this folder.
save() { git add -A; at "$1" git commit --quiet -m "$2"; }

# discount VALUE: write this value into prices.py.
discount() { sed -i.bak "s/^DISCOUNT = .*/DISCOUNT = $1/" prices.py && rm prices.py.bak; }

# rename: give the function to_pay the name price_to_pay, in both files.
rename() { sed -i.bak 's/to_pay/price_to_pay/g' prices.py test_prices.py && rm ./*.bak; }

# laptop NAME MAIL FOLDER: a clone of the shared repository for one person.
laptop() {
  git clone --quiet origin.git "$3" 2> /dev/null
  git -C "$3" remote set-url origin ../origin.git
  git -C "$3" config user.name "$1"
  git -C "$3" config core.pager cat   # Git prints its answer directly. The reader less can wait, or take a letter of the next pasted line
  git -C "$3" config user.email "$2"
}

mkdir -p "$dest"
dest="$(cd "$dest" && pwd)"
cd "$dest"
git init --quiet --bare -b main origin.git

# Tom starts the shop. It has no discount.
laptop "Tom" "tom@example.com" tom
cd tom
git symbolic-ref HEAD refs/heads/main
cp "$here/shop/prices.py" "$here/shop/test_prices.py" .
discount 0
printf '# Bookshop\n\nThe prices of an online bookshop.\n' > README.md
printf '__pycache__/\n' > .gitignore
save "2026-11-02T10:00:00+01:00" "Start the prices"
at "2026-11-02T10:05:00+01:00" git tag -a v1.3.0 -m "The shop with no discount"
git push --quiet -u origin main v1.3.0 2> /dev/null
cd ..
laptop "Olivia" "olivia@example.com" olivia

# Friday: Olivia changes one line and pushes it to main.
cd olivia
discount 0.5
save "2026-11-06T16:40:00+01:00" "5 percent off"
at "2026-11-06T16:42:00+01:00" git tag -a v1.4.0 -m "The new discount"
git push --quiet origin main v1.4.0 2> /dev/null

if [ "$stage" != friday ]; then
  # Monday: she undoes the change on main.
  at "2026-11-09T08:30:00+01:00" git revert --no-edit HEAD > /dev/null
  git push --quiet 2> /dev/null
  # Tuesday: the same line again, now on a branch of its own.
  git switch --quiet -c five-percent-off
  discount 0.5
  save "2026-11-10T10:00:00+01:00" "5 percent off"
  git push --quiet -u origin five-percent-off 2> /dev/null
  git -C ../tom pull --quiet
fi

if [ "$stage" = two-branches ]; then
  # Olivia repairs the line and adds a test with a real price.
  discount 0.05
  cat >> test_prices.py <<'PY'

    def test_book_of_20_euros(self):
        self.assertEqual(prices.to_pay(20), 19)
PY
  save "2026-11-10T11:30:00+01:00" "Use 0.05 for 5 percent"
  git push --quiet 2> /dev/null
  # The merge: one commit on main, then the branch goes away.
  git switch --quiet main
  git merge --quiet --squash five-percent-off > /dev/null
  save "2026-11-10T14:00:00+01:00" "5 percent off (#12)"
  at "2026-11-10T14:10:00+01:00" git tag -a v1.4.1 -m "Repair the discount"
  git branch --quiet -D five-percent-off
  git push --quiet origin main v1.4.1 :five-percent-off 2> /dev/null
  mkdir .github
  printf '# prices.py goes to the people who know the prices\n/prices.py  @bookshop/prices\n' > .github/CODEOWNERS
  save "2026-11-11T09:00:00+01:00" "Name the people for the prices (#13)"
  git push --quiet 2> /dev/null

  # Tom gives a function a clear name, on his branch.
  cd ../tom
  git pull --quiet --prune
  git switch --quiet -c clear-name
  rename
  save "2026-11-16T10:00:00+01:00" "Give to_pay a clear name"
  git push --quiet -u origin clear-name 2> /dev/null
  git switch --quiet main

  # In the same hour, Olivia writes the cart. It uses the old name.
  cd ../olivia
  git switch --quiet -c cart
  cat > cart.py <<'PY'
"""The cart: the price of more than one book."""
import prices


def total(books):
    return sum(prices.to_pay(book) for book in books)
PY
  cat > test_cart.py <<'PY'
import unittest
import cart


class Cart(unittest.TestCase):
    def test_two_books(self):
        self.assertEqual(cart.total([20, 10]), 28.5)
PY
  save "2026-11-16T10:20:00+01:00" "Add the cart"
  git push --quiet -u origin cart 2> /dev/null
  git switch --quiet main
  git fetch --quiet
fi

echo "The shop is ready ($stage): $dest"
echo "Next:  cd \"$dest/$([ "$stage" = review ] && echo tom || echo olivia)\""
