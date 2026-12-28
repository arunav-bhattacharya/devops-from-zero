#!/usr/bin/env bash
# The facts of the page that the film does not show. Run: bash extra.sh NEW-FOLDER > extra.log
. "$(dirname "$0")/lib.sh"
cd "$W"; bash "$SHOP" "$W/a" friday > /dev/null; cd a/olivia
part "page part 1: three values, one test"
for v in 0 0.5 0.05; do set_discount $v; run python3 -m unittest; run python3 prices.py 20; done
git checkout -q prices.py

part "page part 2: two dots and three dots, when main has new work"
cd "$W"; bash "$SHOP" "$W/b" review > /dev/null; cd b/olivia; git switch -q main
at "2026-11-10T10:30:00+01:00"; echo "News" > NEWS.md; git add NEWS.md; git commit -q -m "Add the news"
run git diff --stat main...five-percent-off
run git diff --stat main..five-percent-off

part "page part 7: a tag that moves"
cd "$W"; bash "$SHOP" "$W/c" two-branches > /dev/null; cd c/tom
run git rev-parse --short 'v1.4.1^{commit}'
at "2026-11-12T10:00:00+01:00"
( cd ../olivia; git tag -f -a v1.4.1 -m "moved" main > /dev/null; git push -q --force origin v1.4.1 )
run git fetch
run git rev-parse --short 'v1.4.1^{commit}'

part "a push of a branch does not send a tag"
( cd ../olivia; git tag -a v1.5.0 -m "test"; echo x > x.txt; git add x.txt; git commit -q -m x; git push -q 2> /dev/null )
run git ls-remote --tags origin v1.5.0

part "undo a merge commit: revert needs -m 1"
cd ../olivia; git reset -q --hard HEAD~1; git merge -q --no-ff -m "Give to_pay a clear name (#14)" origin/clear-name
run git revert --no-edit HEAD
run git revert -m 1 --no-edit HEAD
