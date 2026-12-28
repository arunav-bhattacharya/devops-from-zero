"""Why three spreads, a smallest spread of two, two low hours and eight weeks? The counts behind the reasons of the film and the page.
Run from the project folder: python3 redo/brief/runs/d71/widths.py > redo/brief/runs/d71/widths.log
It needs about one minute, because it makes 200 other files. It has its own calculation and does not use normal.py (only the first part runs normal.py)."""
import datetime as dt, pathlib, statistics as st, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
LAB = pathlib.Path("labs/normal-or-not")
WEEK, HOUR = dt.timedelta(weeks=1), dt.timedelta(hours=1)
OFF = {dt.date(2026, 8, 31), dt.date(2026, 9, 17)}
BAD = {dt.datetime(2026, 9, 23, h) for h in (2, 3, 4)} | {dt.datetime(2026, 9, 28, h) for h in range(7, 12)}


def load(folder):
    lines = [l.rsplit(",", 1) for l in open(f"{folder}/orders.csv").read().split("\n") if l]
    return {dt.datetime.strptime(a[:10] + a[-5:], "%Y-%m-%d%H:%M"): int(n) for a, n in lines}


def old(o, t, weeks=8, calendar=True):
    days = [t - WEEK * w for w in range(1, weeks + 1)]
    return [o[d] for d in days if d in o and not (calendar and d.date() in OFF)]


def rule(o, row=2, calendar=True, spreads=3, smallest=2):
    """Gives the number of false alarms and of found hours, and if the Monday rang."""
    rang, low = [], 0
    for t in sorted(o)[-672:]:
        if calendar and t.date() in OFF:
            low = 0
            continue
        h = old(o, t, calendar=calendar); m = st.median(h)
        limit = m - spreads * max(smallest, st.median([abs(x - m) for x in h]))
        low = low + 1 if o[t] < limit else 0
        if low >= row: rang.append(t)
    return len([t for t in rang if t not in BAD]), len([t for t in rang if t in BAD]), any(t in BAD and t.day == 28 for t in rang)


print("$ python3 normal.py --spreads N (no other option), the last line")
for n in (1, 2, 3, 4):
    p = subprocess.run([sys.executable, "normal.py", "--spreads", str(n)], cwd=LAB, capture_output=True, text=True, check=True)
    print(f"{n} spreads: {p.stdout.strip().splitlines()[-1]}, limit of Monday at ten: {24 - n * 3}")
real = load(LAB)
day = [t for t in sorted(real)[-672:] if 8 <= t.hour < 22]
own = []
for t in day:
    h = old(real, t); m = st.median(h); own.append(st.median([abs(x - m) for x in h]))
print(f"spread with no smallest value, hours 08:00 to 22:00: {sum(s >= 2 for s in own)} of {len(own)} are 2 or more")


def one(seed):
    with tempfile.TemporaryDirectory() as d:
        subprocess.run([sys.executable, LAB / "make_orders.py", "--seed", str(seed), "--to", d], check=True)
        return load(d)


with ThreadPoolExecutor(8) as p: files = list(p.map(one, range(1, 201)))
print("200 other files (seeds 1 to 200), average of each file, with the list of holidays:")
for name, k in (("two low hours", {}), ("three low hours", {"row": 3}), ("two low hours, smallest spread 1", {"smallest": 1}), ("two low hours, smallest spread 3", {"smallest": 3}), ("two low hours, 4 spreads", {"spreads": 4})):
    r = [rule(o, **k) for o in files]
    print(f"{name:34} false {st.mean(x[0] for x in r):.2f}, found {st.mean(x[1] for x in r):.2f} of 8, files with no alarm on the Monday: {sum(not x[2] for x in r)}; files with 0, 1, 2 false alarms: {[sum(x[0] == n for x in r) for n in (0, 1, 2)]}")
