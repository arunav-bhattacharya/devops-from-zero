# Orders fail

## How you see it

The phone rings with OrdersFail. The front page can still
work.

## What you check

1. The log: `kubectl -n shop logs deployment/bookshop
   --tail=5`. Which part gives no answer?
2. The parts: `kubectl -n shop get deployments`. Which one
   has `0/0` or `0/1`?
3. The last changes: `git --no-pager log --oneline -5 --
   deploy/shop`.

## What helps

If a commit is the cause, take it back: `git revert COMMIT`,
`git push`, `./now.sh`.

## How you know that it is over

`./check.sh run` buys a book, and the phone says OVER, about
one minute later.

## It does not help here?

Then it is a new fault. Look at the trace of one order, and
write a new page after it.
