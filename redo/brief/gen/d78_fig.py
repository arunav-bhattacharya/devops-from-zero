"""The figure of lesson d78. The other parts have a table, or the film and the diagram show their picture already.

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 4 | The budget and a good end of the copy save the orders | chart (question 1) | four measured values of the same test |

The values are the worst of three or four runs: redo/brief/runs/d78/more.log."""
from fig2 import bars, figure
from d78_values import FIG


def draw(wide):
    r = [("No rule", FIG["none"], str(FIG["none"]), "stone"), ("Budget, but the copy stops at once", FIG["leave"], str(FIG["leave"]), "stone"), ("Budget, and the copy finishes its work", FIG["rule"], str(FIG["rule"]), "stone")]
    if not wide: r = [(a.replace(", but the copy stops", ", copy stops").replace(", and the copy finishes its work", ", copy ends its work"), b, c, d) for a, b, c, d in r]
    return bars(r, max(FIG.values()), "Lost orders while a machine with both copies is emptied, in three tests.", 2, wide)


F4 = figure("The budget saves most orders, and a good end saves the rest", "Lost orders while drain empties a machine with both copies of the order app. The guests send five orders each second.", draw(True), draw(False),
            "Measured in a kind cluster on a Mac with 12 cores: the worst of three or four runs for each row.")
