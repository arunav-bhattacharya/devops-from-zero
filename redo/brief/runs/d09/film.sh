#!/usr/bin/env bash
# Each terminal of the film, in the order of the story. Run: bash film.sh NEW-FOLDER > film.log
. "$(dirname "$0")/lib.sh"
run git --version
cd "$W"; bash "$TEAM" "$W/team" monday > /dev/null; cd team/tom

part "steps 1 and 2: Monday, the refused push, the push with force, the green tests"
run git push
run git push --force
run python3 -m unittest
run "python3 -c 'from giftcard import pay; print(pay(\"BOOK-20\", 50), pay(\"BOOK-20\", 50))'"
run git ls-tree --name-only origin/gift-cards
run git log --oneline origin/gift-cards

part "step 5: a branch is a name for a commit"
run git branch -v
run wc -c .git/refs/heads/gift-cards

part "step 6: the remote"
run git remote -v
run git branch -r

part "step 7: Tuesday, on the laptop of Nina"
cd ../nina
run git log --oneline -3
run git switch -c one-payment
run git push -u origin one-payment

part "step 8: fetch, on the laptop of Tom"
cd ../tom
run git fetch
run git status -sb
run git log --oneline HEAD..origin/one-payment

part "steps 9 to 11: merge, conflict, solution"
run git merge-base HEAD origin/one-payment
run git diff 0790545 HEAD -- giftcard.py
run git diff 0790545 origin/one-payment -- giftcard.py
at "2026-10-13T09:40:00+02:00"
run git merge origin/one-payment
run git status --short
run cat giftcard.py
python3 - <<'PY'
import re
t = open("giftcard.py").read()
t = re.sub(r"<<<<<<<.*>>>>>>> [^\n]*\n", "    rest = max(price - cards.pop(code, 0), 0)\n", t, flags=re.S)
open("giftcard.py", "w").write(t)
PY
run cat giftcard.py
run python3 -m unittest
run git add giftcard.py
run 'git commit -m "Merge the rule of Nina"'

part "step 12: the normal push"
run git push
run git log --oneline --graph
run "python3 -c 'from giftcard import pay; print(pay(\"BOOK-20\", 50), pay(\"BOOK-20\", 50))'"

part "step 13: the own branch, and one new commit of Nina on gift-cards (from the lab, tuesday)"
run git switch -c card-message
cd "$W"; rm -rf team; bash "$TEAM" "$W/team" tuesday > /dev/null; cd "$W/team/tom"
git -C ../origin.git branch --quiet -D card-message; git branch --unset-upstream     # as before the first push of Tom
run git push -u origin card-message
run git log --oneline -4
run git fetch
run git log --oneline HEAD..origin/gift-cards

part "step 14: rebase"
at "2026-10-13T14:00:00+02:00"
run git log --oneline --graph HEAD origin/gift-cards -5
run git rebase origin/gift-cards
run git log --oneline --graph -5

part "step 15: three commits become one"
at "2026-10-13T14:10:00+02:00"
export GIT_SEQUENCE_EDITOR="$W/ed.sh"
printf '#!/bin/sh\ngrep "^pick" "$1" > "%s/todo-before"\nsed -i.bak "2,3s/^pick/fixup/" "$1"\ngrep "^[pf]" "$1" > "%s/todo-after"\n' "$W" "$W" > "$W/ed.sh"; chmod +x "$W/ed.sh"
run git rebase -i origin/gift-cards
run cat "../../todo-before"
run cat "../../todo-after"
run git log --oneline -3
run python3 -m unittest

part "step 16: the numbers changed, and the push is refused"
run git log --oneline origin/gift-cards..origin/card-message
run git log --oneline origin/gift-cards..card-message
run git push

part "step 17: Nina pushes her test to card-message, and what force would do (a copy of the team)"
( cd ../nina && run git log --oneline -1 && run git push )
cp -R "$W/team" "$W/copy"
( cd "$W/copy/tom" && run git push --force && run git ls-tree --name-only origin/card-message )

part "steps 18 and 19: the lease, the look, the test of Nina, the push"
run git push --force-with-lease
run git fetch
run git log --oneline HEAD..origin/card-message
at "2026-10-13T14:30:00+02:00"
run git cherry-pick 09afce4
run python3 -m unittest
run git push --force-with-lease
run git log --oneline -3

part "step 20: a fetch that nobody read (a second copy)"
rm -rf "$W/copy"; bash "$TEAM" "$W/copy" tuesday > /dev/null
( cd "$W/copy/nina" && git push --quiet 2> /dev/null )
( cd "$W/copy/tom" && at "2026-10-13T14:10:00+02:00" && git fetch --quiet && git rebase --quiet -i origin/gift-cards
  run git push --force-with-lease --force-if-includes
  run git push --force-with-lease
  run git ls-tree --name-only origin/card-message )

part "step 21: into the shared branch"
cd "$W/team/tom"
run git switch gift-cards
run git merge card-message
run git push
run git ls-tree --name-only origin/gift-cards
run git log --oneline --graph
run python3 -m unittest

part "step 23: a protected branch (here with a setting of the bare repository)"
bash "$TEAM" "$W/team3" monday > /dev/null; cd "$W/team3/tom"
run git -C ../origin.git config receive.denyNonFastForwards true
run git push --force
run git push --force-with-lease
