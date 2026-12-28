"""The figure of lesson d44. The other parts have a table, or the film and the diagram show their picture already.

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 5 | Ten of one hundred is only the average | chart (question 1) | five measured values against one expected value |

The values are the answers of version 1.1 in five runs of 100 requests: brief/runs/d44/film.log."""
from fig2 import bars, figure
from d44_values import SHARES


def draw(wide):
    r = [(f"Run {i}", n, f"{n} of 100", "mint") for i, n in enumerate(SHARES, 1)]
    return bars(r, 20, "How many of 100 requests went to the new version, in five runs. The weights 9 and 1 say ten.", max(range(5), key=lambda i: abs(SHARES[i] - 10)), wide, ref=(10, "the weight says: 10"))


F5 = figure("Ten of one hundred is only the average", "The number of requests that went to version 1.1, in five runs with 100 requests each. The weights were 9 and 1.", draw(True), draw(False),
            "Measured in a kind cluster, through the Gateway with Envoy Gateway 1.10.1.")
