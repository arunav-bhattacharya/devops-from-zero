#!/usr/bin/env bash
# Each terminal of the film, in the order of the story. Run: bash film.sh NEW-FOLDER > film.log
# The commands of gh need an account, so they did not run. The commands of git after "in place of gh" do the same job on the disk.
. "$(dirname "$0")/lib.sh"
run git --version
cd "$W"; bash "$SHOP" "$W/a" friday > /dev/null; cd a/olivia
git reset -q --hard HEAD~1; git tag -d v1.4.0 > /dev/null; git push -q --force origin main :v1.4.0 2> /dev/null

part "steps 1 to 3: Friday. One line, a green test, a push to main"
at "2026-11-06T16:40:00+01:00"
set_discount 0.5
run cat prices.py
run cat test_prices.py
run python3 -m unittest
run 'git commit -am "5 percent off"'
run git push
run python3 prices.py 20
at "2026-11-06T16:42:00+01:00"; git tag -a v1.4.0 -m "The new discount"; git push -q origin v1.4.0 2> /dev/null

part "step 4: Monday. Undo it"
at "2026-11-09T08:30:00+01:00"
run git revert --no-edit HEAD
run git push
run python3 prices.py 20
run git log --oneline

part "step 7: a branch"
run git switch -c five-percent-off
set_discount 0.5
at "2026-11-10T10:00:00+01:00"
run 'git commit -am "5 percent off"'
run "grep DISCOUNT prices.py | head -1"
run "git show main:prices.py | grep DISCOUNT | head -1"

part "step 8: the push before the pull request (gh pr create --fill needs an account)"
run git push -u origin five-percent-off

part "step 9: the diff"
run git diff main...five-percent-off

part "step 10: what the machine tests: the branch together with main"
git -C ../tom fetch -q
( cd ../tom; git switch -q --detach origin/main; run git merge --no-ff --no-commit origin/five-percent-off; run python3 -m unittest; git merge --abort; git switch -q main )

part "step 11: what Tom can do: read the line, and try it with a real price"
( cd ../tom; git switch -q --detach origin/five-percent-off; run python3 prices.py 20; git switch -q main )

part "step 13: the repair on the same branch"
set_discount 0.05
cat >> test_prices.py <<'PY'

    def test_book_of_20_euros(self):
        self.assertEqual(prices.to_pay(20), 19)
PY
run tail -3 test_prices.py
run python3 -m unittest
run python3 prices.py 20
at "2026-11-10T11:30:00+01:00"
run 'git commit -am "Use 0.05 for 5 percent"'
run git push
echo "# the new test with the old line:"
set_discount 0.5; run python3 -m unittest; set_discount 0.05

part "step 15: a rule on main. In place of the rule of GitHub: a hook at origin that refuses main"
printf '#!/bin/sh\nif [ "$1" = refs/heads/main ]; then echo "main takes changes only through a pull request" >&2; exit 1; fi\n' > ../origin.git/hooks/update; chmod +x ../origin.git/hooks/update
git switch -q main; git commit -q --allow-empty -m "test"; run git push; git reset -q --hard HEAD~1; rm ../origin.git/hooks/update

part "step 16: squash. In place of gh pr merge --squash --delete-branch"
run git log --oneline main..five-percent-off
git merge --squash five-percent-off > /dev/null
at "2026-11-10T14:00:00+01:00"
run 'git commit -m "5 percent off (#12)"'
git push -q; git branch -q -D five-percent-off; git push -q origin :five-percent-off
run git log --oneline
run git log --oneline main
run git branch -a
run python3 prices.py 20

part "steps 19 and 20: the version"
run git tag
at "2026-11-10T14:10:00+01:00"
run 'git tag -a v1.4.1 -m "Repair the discount"'
run git push origin v1.4.1
run git describe
run git diff v1.4.0 v1.4.1 -- prices.py
cd "$W"

part "step 21: two green pull requests"
bash "$SHOP" "$W/b" two-branches > /dev/null; cd b/olivia
run git log --oneline --graph --all -4
run git diff --stat main...origin/clear-name
run git diff --stat main...origin/cart
for b in clear-name cart; do git switch -q --detach origin/$b; echo "# on $b"; run python3 -m unittest; done
git switch -q main
at "2026-11-16T11:00:00+01:00"
run 'git merge --no-ff -m "Give to_pay a clear name (#14)" origin/clear-name'
run 'git merge --no-ff -m "Add the cart (#15)" origin/cart'
run python3 -m unittest
