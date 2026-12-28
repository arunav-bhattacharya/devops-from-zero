"""The figure of lesson d45. The other parts have a table, or the film and the diagram show their picture already.

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 1 | With one copy, each order waits longer than the one before | chart (question 1) | five measured waits against one of six copies |

The values: brief/runs/d45/film.log, the middle one of three runs for each moment."""
from fig2 import bars, figure
from d45_values import waits

HEAD = "one copy against six"
SIX, ONE = [waits(HEAD, i) for i in range(3)], [waits(HEAD, i) for i in range(3, 6)]
mid = lambda runs, k: sorted(r[k] for r in runs)[1]


def draw(wide):
    r = [(f"1 copy, after {s} s", mid(ONE, k), f"{mid(ONE, k):.1f} s", "sky") for k, s in enumerate((0, 15, 30, 45, 60))]
    r.append(("6 copies, after 60 s", mid(SIX, 4), f"{mid(SIX, 4):.1f} s", "mint"))
    return bars(r, 65, "How long an order waits, for orders that come later and later. With one copy, the wait grows by about one second for each second. With six copies, it stays under two seconds.", 4, wide)


F1 = figure("With one copy, each order waits longer than the one before", "The moment when the order comes, and its wait. Four orders come in each second.", draw(True), draw(False),
            "Measured in a kind cluster on a Mac with 18 cores: the middle one of three runs.")
if __name__ == "__main__": print(SIX, ONE)
