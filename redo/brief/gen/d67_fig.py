"""The figure of lesson d67.

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 7 | The same apps leave less empty space on a smaller server | chart | question 1: the reader compares four numbers. The film shows only the server with ten processors |

The other parts have no figure: the film and the lesson diagram show the bill, the path, the label, the check and the list, and tables have the rules.
The reserved part, 3.95 processors, is measured (brief/runs/d67/cluster.log and cluster-quiet.log). The four sizes of the server are examples.
"""
from fig2 import figure, bars

USED = 3.95
ROWS = [(f"{n} processors", n - USED, f"{n - USED:.2f} empty, {round((n - USED) / n * 100)}%", "stone") for n in (16, 10, 8, 5)]
SAY = "The empty part of four servers with the same apps: " + "; ".join(f"{r[0]}: {r[2]}" for r in ROWS) + "."
F7 = figure("The same apps leave less empty space on a smaller server",
            "The number of processors that nobody reserved, and their share of the server. In each row, the Pods reserve 3.95 processors.",
            bars(ROWS, 12, SAY, 1, True), bars(ROWS, 12, SAY, 1, False),
            "The reserved part and the row with 10 processors are measured. The other rows are calculated.")
