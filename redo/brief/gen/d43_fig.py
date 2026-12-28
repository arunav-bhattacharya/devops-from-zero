"""The figure of lesson d43. The other parts have a table, or the film and the diagram show their picture already.

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 6 | The old limit was too low for the sale | chart (question 1) | five measured values against one limit |

The values are the highest memory of any copy in all runs of a test (memory.peak of the container): brief/runs/d43/chain.log, film.log and scale.log."""
import pathlib, re
from fig2 import bars, figure

RUNS = pathlib.Path(__file__).resolve().parents[1] / "runs/d43"


def most(log, head, stop="\n## "):
    """The highest "most N MiB" below each heading that begins with these words."""
    out = []
    for p in (RUNS / log).read_text().split("\n## ")[1:]:
        if p.startswith(head): out += [int(x) for x in re.findall(r"most (\d+) MiB", p)]
    assert out, (log, head); return max(out)


QUIET, TEST = most("chain.log", "a normal evening"), max(most("chain.log", f"run {i}: 120") for i in (1, 2, 3))
SALE = max(most("film.log", "Sam measures"), most("film.log", "the new numbers"))
TWO, SIX = max(most("film.log", f"one copy is lost, two carry the crowd, run {i}") for i in (1, 2, 3)), most("scale.log", "more copies before")


def draw(wide):
    r = [("45 customers, 3 copies", QUIET, f"{QUIET} MiB", "sky"), ("120 customers, 3 copies", TEST, f"{TEST} MiB", "sky"), ("150 customers, 3 copies", SALE, f"{SALE} MiB", "sky"),
         ("150 customers, 2 copies", TWO, f"{TWO} MiB", "sky"), ("150 customers, 6 copies", SIX, f"{SIX} MiB", "mint")]
    if not wide: r = [(n.replace(" customers", ""), *x) for n, *x in r]      # short names, so that the dashed line crosses no word
    return bars(r, 512, "The highest memory of one copy in five tests, compared with the old limit of 256 MiB. Only the tests with 150 customers on three copies or on two copies go over it.", 3, wide, ref=(256, "old limit: 256 MiB"))


F6 = figure("The old limit was too low for the sale", "The number of customers and copies in each test, and the highest memory of one copy. The full width is the new limit, 512 MiB.", draw(True), draw(False),
            "Measured in kind clusters on the test Mac, read from memory.peak in the container.")
if __name__ == "__main__": print(QUIET, TEST, SALE, TWO, SIX)
