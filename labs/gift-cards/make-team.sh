#!/usr/bin/env bash
# make-team.sh: Tom, Nina and one shared repository, on your own disk.
#
# Usage:  bash make-team.sh [folder] [monday|tuesday]
#         The folder must not exist. Without a name it is ~/gift-cards-team.
#
#   origin.git   the shared repository. It does the job of GitHub.
#   tom/         the laptop of Tom
#   nina/        the laptop of Nina
#
# monday    Nina pushed two commits to gift-cards. Tom has one new commit, and
#           he did not fetch.
# tuesday   The work of Monday is joined. Tom pushed three small commits on his
#           own branch card-message. Nina pushed one commit to gift-cards, and
#           she has a test for card-message that she did not push.
set -euo pipefail

dest="${1:-$HOME/gift-cards-team}"
stage="${2:-monday}"
case "$stage" in monday|tuesday) ;; *)
  echo "make-team: use monday or tuesday, not $stage" >&2; exit 2 ;;
esac
if [ -e "$dest" ]; then
  echo "make-team: $dest exists already. Use a different folder." >&2
  exit 1
fi

# Only in this script: no settings of yours, so the commit ids are always the same.
export GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_NOSYSTEM=1

# save DATE MESSAGE: commit all changes in this folder.
save() {
  git add -A
  GIT_AUTHOR_DATE="$1" GIT_COMMITTER_DATE="$1" git commit --quiet -m "$2"
}

# laptop NAME MAIL FOLDER: a clone of the shared repository for one person.
laptop() {
  git clone --quiet origin.git "$3" 2> /dev/null
  git -C "$3" remote set-url origin ../origin.git
  git -C "$3" config user.name "$1"
  git -C "$3" config core.pager cat   # Git prints its answer directly. The reader less can wait, or take a letter of the next pasted line
  git -C "$3" config user.email "$2"
}

# giftcard LIST LINE: write giftcard.py with this list of cards and this line.
giftcard() {
  cat > giftcard.py <<PY
cards = {$1}


def pay(code, price):
    rest = $2
    return rest
PY
}
ONE='"BOOK-20": 20'
TWO='"BOOK-20": 20, "BOOK-50": 50'

mkdir -p "$dest"
cd "$dest"
git init --quiet --bare -b main origin.git
git -C origin.git config core.pager cat

# Wednesday: Tom starts the branch gift-cards, and Nina gets it.
laptop "Tom" "tom@example.com" tom
cd tom
git symbolic-ref HEAD refs/heads/main
printf '# Bookshop\n\nThe checkout of an online bookshop.\n' > README.md
printf '__pycache__/\n' > .gitignore
save "2026-10-07T09:00:00+02:00" "Start the checkout"
git push --quiet -u origin main 2> /dev/null
git switch --quiet -c gift-cards
giftcard "$ONE" 'price - cards[code]'
cat > test_giftcard.py <<'PY'
import unittest
import giftcard


class GiftCard(unittest.TestCase):
    def setUp(self):
        giftcard.cards = {"BOOK-20": 20}

    def test_card_pays_a_part(self):
        self.assertEqual(giftcard.pay("BOOK-20", 50), 30)
PY
save "2026-10-07T15:00:00+02:00" "Add the gift cards"
git push --quiet -u origin gift-cards 2> /dev/null
cd ..
laptop "Nina" "nina@example.com" nina
git -C nina switch --quiet gift-cards

# Thursday and Friday: Nina writes the rule and its test, and she pushes both.
cd nina
giftcard "$ONE" 'price - cards.pop(code, 0)'
save "2026-10-08T16:00:00+02:00" "One card, one payment"
cat > test_one_payment.py <<'PY'
import unittest
import giftcard


class OnePayment(unittest.TestCase):
    def test_card_pays_one_time(self):
        giftcard.cards = {"BOOK-20": 20}
        self.assertEqual(giftcard.pay("BOOK-20", 50), 30)
        self.assertEqual(giftcard.pay("BOOK-20", 50), 50)
PY
save "2026-10-09T15:30:00+02:00" "Test: a card pays one time"
git push --quiet 2> /dev/null
cd ..

# Friday: Tom changes the same line on his laptop. He does not fetch.
cd tom
giftcard "$ONE" 'max(price - cards[code], 0)'
cat >> test_giftcard.py <<'PY'

    def test_price_is_never_below_zero(self):
        self.assertEqual(giftcard.pay("BOOK-20", 12), 0)
PY
save "2026-10-09T17:00:00+02:00" "The price is never below zero"
cd ..

if [ "$stage" = tuesday ]; then
  # The two lines of work are joined, and Tom pushes the result.
  cd tom
  git fetch --quiet
  git merge --quiet origin/gift-cards > /dev/null 2>&1 || true
  giftcard "$ONE" 'max(price - cards.pop(code, 0), 0)'
  save "2026-10-13T09:40:00+02:00" "Merge the rule of Nina"
  git push --quiet 2> /dev/null

  # Tom starts his own branch with three small commits.
  git switch --quiet -c card-message
  cat >> giftcard.py <<'PY'


def message(code):
    if code not in cards:
        return "This card is emty."
PY
  save "2026-10-13T11:00:00+02:00" "Show what is on a card"
  echo '    return f"This card has {cards[code]} euros."' >> giftcard.py
  save "2026-10-13T11:20:00+02:00" "wip"
  sed -i.bak 's/emty/empty/' giftcard.py && rm giftcard.py.bak
  save "2026-10-13T11:40:00+02:00" "Fix a typo"
  git push --quiet -u origin card-message 2> /dev/null
  cd ..

  # Nina adds a second card to gift-cards, and she writes a test for the message.
  cd nina
  git pull --quiet --ff-only
  giftcard "$TWO" 'max(price - cards.pop(code, 0), 0)'
  save "2026-10-13T13:00:00+02:00" "Add a card of 50 euros"
  git push --quiet 2> /dev/null
  git switch --quiet card-message
  cat > test_message.py <<'PY'
import unittest
import giftcard


class Message(unittest.TestCase):
    def test_empty_card(self):
        giftcard.cards = {}
        self.assertEqual(giftcard.message("BOOK-20"), "This card is empty.")
PY
  save "2026-10-13T14:20:00+02:00" "Test the empty card"
  cd ..
fi

echo "The team is ready ($stage): $dest"
echo "Next:  cd \"$dest/tom\""
