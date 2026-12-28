#!/usr/bin/env bash
# Facts of the page that the film does not show. Run: bash extra.sh NEW-FOLDER > extra.log
. "$(dirname "$0")/lib.sh"
new() { cd "$W"; rm -rf t; bash "$TEAM" "$W/t" "$1" > /dev/null; cd t/tom; }

part "the lease on Monday, in place of force"
new monday
run git push --force-with-lease

part "a merge that stops: back to the state before it"
run git fetch
run git merge origin/gift-cards
run git status
run git merge --abort
run git status -sb

part "the third text in a conflict: zdiff3"
run git -c merge.conflictStyle=zdiff3 merge origin/gift-cards
run cat giftcard.py
run git diff --check
git merge --abort

part "git pull with two lines of work, and no setting"
run git pull

part "the pushed commits after a force: does the shared copy still have them?"
new monday
git push --quiet --force 2> /dev/null
run git -C ../origin.git branch --contains df68047
run git -C ../origin.git cat-file -t df68047
run git -C ../nina log --oneline -2 gift-cards
run git -C ../nina push
( cd ../nina; run git fetch; run git status -sb )

part "a blind lease, the reflog of the note, and force-if-includes"
new tuesday
git -C ../nina push --quiet 2> /dev/null
export GIT_SEQUENCE_EDITOR="sed -i.bak '2,3s/^pick/fixup/'"
at "2026-10-13T14:10:00+02:00"
run git fetch --quiet
run git rebase --quiet -i origin/gift-cards
run git push --force-with-lease --force-if-includes
run git push --force-with-lease
run git reflog origin/card-message
run git log --oneline -1 'origin/card-message@{1}'

part "force-if-includes after the cherry-pick"
new tuesday
git rebase --quiet -i origin/gift-cards
git -C ../nina push --quiet 2> /dev/null; git fetch --quiet
at "2026-10-13T14:30:00+02:00"
git cherry-pick 09afce4 > /dev/null
run git push --force-with-lease --force-if-includes
run git push --force-with-lease=card-message:09afce4

part "a rebase with a conflict"
new monday
git fetch --quiet
run git rebase origin/gift-cards
run git status --short --branch
run git rebase --abort

part "the commits after the force, without the laptop of Nina: the id in the line of the push"
new monday
run git push --force
run git fetch origin df68047a
run git -C ../origin.git branch rescued df68047
run git fetch
run git log --oneline HEAD..origin/rescued

part "one branch, one laptop: the normal push"
new monday
run git status -sb
run git log --oneline 'HEAD..@{u}'
run git fetch
run git status -sb
run git log --oneline 'HEAD..@{u}'
run git log --oneline '@{u}..HEAD'

part "revert: a mistake on the shared branch, with no force"
run git switch --quiet --detach origin/gift-cards
at "2026-10-13T16:00:00+02:00"
run git revert --no-edit df68047
run git log --oneline -3

part "the wrong solution: only the line of Tom, and the test of Nina"
new monday
git fetch --quiet; git merge origin/gift-cards > /dev/null 2>&1
git checkout --ours giftcard.py 2> /dev/null
run git diff --check
run "python3 -m unittest 2>&1 | grep -v '^  File'"

part "a rebase: which side is HEAD, and an empty list"
new monday
git fetch --quiet; git rebase origin/gift-cards > /dev/null 2>&1
run cat giftcard.py
git rebase --abort
GIT_SEQUENCE_EDITOR="sed -i.bak d" run git rebase -i origin/gift-cards
run git log --oneline -1

part "ff-only"
run git merge --ff-only origin/gift-cards

part "the drill: git merge with no name takes the note of the branch"
run "git merge 2>&1 | head -2"
