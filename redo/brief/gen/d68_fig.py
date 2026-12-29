"""The figure of lesson d68.

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 6 | Nearly all of the way is a wait | chart | question 1: three measured pieces of one time to compare |

The other parts have tables, or the film and the diagram show their picture already. The numbers: brief/runs/d68/film.log, the first change."""
from fig2 import bars, figure
from d68_values import A
P = [("Tests, image, signature", A["green"], "stone"), ("Wait for Argo CD", A["argo"] - A["green"], "stone"), ("New copies start", A["new"] - A["argo"], "stone")]
ROWS = [(n, v, f"{v:.0f} s", c) for n, v, c in P]
SAY = "The way of one change: " + ", ".join(f"{n} {t}" for n, _, t, _ in ROWS)
TOP = 60 * (int(max(r[1] for r in ROWS) // 60) + 1)
F6 = figure("Nearly all of the way is a wait", "The time from git push to the first visitor who reads the new greeting, in three pieces, in seconds.",
            bars(ROWS, TOP, SAY, 1), bars(ROWS, TOP, SAY, 1, wide=False), "Measured one time on a laptop. The wait is different for each push.")
