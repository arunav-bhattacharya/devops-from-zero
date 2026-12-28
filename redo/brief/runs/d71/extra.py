"""Numbers of the page that no box prints. Run in labs/normal-or-not: python3 ../../redo/brief/runs/d71/extra.py"""
import collections, csv
W = 168
R = [(h, int(n)) for h, n in csv.reader(open("orders.csv"))]
bad = {l.strip() for l in open("orders-faults.csv")}
def mid(x): s = sorted(x); n = len(s); return (s[(n - 1) // 2] + s[n // 2]) / 2
def rule(i, hol=(), small=2):
    old = [R[i - W * k][1] for k in range(1, 9) if R[i - W * k][0][:10] not in hol]
    u = mid(old); return u, max(small, mid([abs(x - u) for x in old]))
low = [h for h, n in R[-4 * W:] if n < 1 and h not in bad]
print("--limit 1: false by hour:", dict(collections.Counter(h[15:17] for h in low)))
blind = [i for i in range(8 * W, 12 * W) if rule(i)[0] - 3 * rule(i)[1] <= 0]
print("blind:", len(blind), "of 672; by hour:", dict(sorted(collections.Counter(R[i][0][15:17] for i in blind).items())))
print("orders in the blind hours:", sum(R[i][1] for i in blind), "of", sum(n for h, n in R[-4 * W:]))
print("usual orders of the fault, 07 to 11:", [rule(i)[0] for i in range(len(R)) if R[i][0][:10] == "2026-09-28" and 7 <= int(R[i][0][15:17]) <= 11])
print("orders at noon and after:", [R[i] for i in range(len(R)) if R[i][0][:10] == "2026-09-28" and int(R[i][0][15:17]) in (12, 13)])
old = [24, 26, 20, 27, 3, 21, 28, 24]; m = sum(old) / 8; d = sum(abs(x - m) for x in old) / 8
print(f"with averages: usual {m:.1f}, spread {d:.1f}, limit {m - 3 * d:.1f}")
o7 = old[:4] + old[5:]; m = sum(o7) / 7; d = sum(abs(x - m) for x in o7) / 7
print(f"with averages, no holiday: usual {m:.1f}, spread {d:.1f}, limit {m - 3 * d:.1f}; middle: {mid(o7)}, {mid([abs(x - mid(o7)) for x in o7])}")
for n in range(0, 6):
    x = [24, 26, 20, 27, 21, 28, 24, 22][n:] + [3] * n; u = mid(x); s = max(2, mid([abs(v - u) for v in x])); print(n, "bad Mondays of eight:", sorted(x), "usual", u, "spread", s, "limit", u - 3 * s)
x = list(range(31, 23, -1)); u = mid(x); s = mid([abs(v - u) for v in x]); print("slow:", x, "usual", u, "distances", sorted(abs(v - u) for v in x), "spread", s, "limit", u - 3 * s)
day = [(R[i][1], *rule(i)) for i in range(77 * 24, 78 * 24)]
print("Monday 28 September, hour: now, usual, spread, limit"); [print(f"{h:02}: {n:3} {u:5} {s:4} {u - 3 * s:6}") for h, (n, u, s) in enumerate(day)]
