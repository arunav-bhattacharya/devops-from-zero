"""How long does the queue get? A calculation, not a test.

python3 wait.py WINDOWS TIME GUESTS HOW_LONG

  WINDOWS   how many guests can be served at the same time
  TIME      how long one guest keeps a window
  GUESTS    how many new guests come in each minute (or second)
  HOW_LONG  how many minutes (or seconds) they come

Use minutes for all numbers, or seconds for all numbers."""
import sys

if len(sys.argv) != 5:
    sys.exit(__doc__)
windows, time, guests, how_long = (float(a) for a in sys.argv[1:])
go = windows / time                       # so many can go in one minute
stay = max(0, guests - go)                # so many are left in the queue
queue = stay * how_long
print(f"{guests:g} come, {go:g} can go, {stay:g} stay")
print(f"after {how_long:g}: {queue:g} in the queue, and the last one waits {queue / go:g}")
