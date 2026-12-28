"""The figure of lesson d59. Only one part has a figure, because the film shows the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 6 | Without a route, the new version gets half of the calls at once | bars | the reader compares numbers (question 1) |

The numbers: redo/brief/runs/d59/more.log (part "o", no route) and film.log (part 9).
"""
from fig2 import bars, figure

ROWS = [("No route", 55, "55", "peach"), ("Weight 0", 0, "0", "stone"), ("Weight 10", 9, "9", "stone")]
ALT = "Three bars: calls to version 2 out of 100. With no route 55, with weight 0 none, with weight 10 nine."
CANARY = figure("Without a route, the new version gets half of the calls at once",
                "Calls to version 2, out of 100 calls from the checkout. One Pod runs version 1, and one Pod runs version 2.",
                bars(ROWS, 100, ALT, 0), bars(ROWS, 100, ALT, 0, wide=False),
                "Measured in the lab. Two more runs with weight 10 gave 13 and 6 calls.")
