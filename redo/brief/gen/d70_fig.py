"""The figure of lesson d70. Only one part has a figure, because the film and the diagram show the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 1 | A higher limit buys only minutes | bars | four limits on one scale; the film shows only two of them |
"""
from fig2 import bars, figure

ROWS = [(n, (n - 5) * 10 / 60) for n in (20, 40, 100, 200)]
ALT = "Minutes until the last free place is gone, with one new connection every ten seconds. " + " ".join(f"Limit {n}: {m:.1f} minutes." for n, m in ROWS)
B = [(f"Limit {n}", m, f"{m:.1f} min", "sky") for n, m in ROWS]
LEAK = figure("A higher limit buys only minutes",
              "Time until the report script holds each free place. It takes one every ten seconds, and five places are kept for special users.",
              bars(B, 33, ALT, 1, True), bars(B, 33, ALT, 1, False),
              "Calculated: (limit - 5) x 10 seconds. In our run, the shop stopped after 2.4 minutes with the limit 20, and 5.7 minutes after the first new order with the limit 40.")
