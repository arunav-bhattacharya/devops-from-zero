"""Writes the example logs of labs/ticketline-report. The numbers are chosen, the times come from a fixed seed.
    python3 redo/brief/runs/d62/make_logs.py"""
import csv, pathlib, random
from datetime import datetime as D, timedelta as T
LAB = pathlib.Path(__file__).resolve().parents[4] / "labs/ticketline-report"; r = random.Random(62)
A, NOW = D(2026, 11, 12, 12), D(2026, 11, 19, 12); rows = []
def times(n, a, b): return [a + T(seconds=r.randrange(int((b - a).total_seconds()))) for _ in range(n)]
def put(ts, level, part, text): rows.extend((t, level, part, text) for t in ts)
BAD = "bank: no answer in 10 s"
day = lambda d, h=0, m=0: D(2026, 11, d, h, m)
for n, a, b in [(4, A, day(13)), (6, day(13), day(14)), (11, day(14, 11), day(15)), (360, day(14, 10), day(14, 11)), (12, day(15), day(16)), (5, day(16), day(17)), (6, day(17), day(18)), (4, day(18), day(19)), (1, day(19, 5), day(19, 9)), (3, day(19, 10, 5), day(19, 11, 55))]:
    put(times(n, a, b), "ERROR", "payments", BAD)
put(times(180, day(14, 10), day(14, 12)) + times(1351, A, day(19, 10)) + times(57, day(19, 10), day(19, 11, 58)), "INFO", "payments", "paid")
put(times(37, A, day(19, 10)) + times(1, day(19, 10), day(19, 11, 50)), "ERROR", "mail", "mailbox is full")
put(times(300, A, day(19, 10)) + times(18, day(19, 10), day(19, 11, 58)), "INFO", "mail", "ticket sent")
put(times(21, A, day(19, 9)), "ERROR", "web", "page not built")
put(times(200, A, day(19, 10)) + times(12, day(19, 10), day(19, 11, 58)), "INFO", "web", "page sent")
def save(name, rows):
    n = 41000
    with open(LAB / name, "w", newline="") as f:
        w = csv.writer(f, lineterminator="\n"); w.writerow(["timestamp", "loglevel", "k8s.workload.name", "content"])
        for t, l, p, c in sorted(rows):
            if p == "payments": n += 1; c = f"order {n}: {c}"
            w.writerow([t.isoformat(" "), l, p, c])
save("logs.csv", rows); rows = []
for start, bad in ((D(2026, 11, 25, 14), 9), (D(2026, 11, 25, 15, 30), 1)):
    put(times(bad, start + T(minutes=2), start + T(minutes=14)), "ERROR", "payments", BAD); put(times(400 - bad, start, start + T(minutes=15)), "INFO", "payments", "paid")
save("test-runs.csv", rows)
