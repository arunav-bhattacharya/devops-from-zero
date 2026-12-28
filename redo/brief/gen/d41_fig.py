"""The figure of lesson d41. The other parts have a table, or the film and the diagram show their picture already.

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 3 | The rule chooses for each connection, not for each call | compare | the same 20 calls in two versions; the way of the line and the place of the dots are different |

The numbers come from brief/runs/d41/more.log (the first of three runs)."""
import pathlib, re
from fig2 import Svg, compare, figure

LOG = (pathlib.Path(__file__).resolve().parents[1] / "runs/d41/more.log").read_text()
RUNS = [[int(x) for x in re.findall(r"^ *(\d+) answers", b, re.M)] for b in LOG.split("calls.py 20")[1:7]]
NEW, ONE = RUNS[0], RUNS[1]
assert sum(NEW) == 20 and len(NEW) == 2 and ONE == [20], (NEW, ONE)


def side(counts, accent):
    def draw(s, x, y):
        s.card(x, y + 56, 76, 48, "Shop", "sky")
        for k, n in enumerate(counts):
            py = y + 4 + k * 92
            if n: s.line(x + 76, y + 80, x + 124, py + 32, "ln", True)
            s.rect(x + 130, py, 186, 64, "card acc" if accent and n else "card mint", rx=6)
            s.text(x + 142, py + 20, f"Copy {k + 1}: {n} calls", "lbl on-acc" if accent and n else "lbl", "start")
            for i in range(n): s.rect(x + 142 + (i % 10) * 16, py + 30 + (i // 10) * 15, 10, 10, "bar sky", rx=2)
    return draw


A, B = ("20 new connections", side(NEW, False)), ("20 calls, one connection", side([0, 20], True))
F3 = figure("The rule chooses for each connection", "Each small square is one call for the price. In the first picture, each call opens a new connection. In the second one, all calls use the same connection.",
            compare("The same 20 calls two times. With new connections, copy 1 gets 9 and copy 2 gets 11. With one connection, copy 2 gets all 20.", 164, A, B),
            compare("The same 20 calls two times. With new connections, copy 1 gets 9 and copy 2 gets 11. With one connection, copy 2 gets all 20.", 164, A, B, wide=False),
            "Measured in a kind cluster on the test Mac, the first of three runs. The other two runs with new connections gave 12 and 8. With one connection, it was always one copy with 20.")
