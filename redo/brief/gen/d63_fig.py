"""The figure of lesson d63.

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 4 | The scan of the list misses the eight faults inside pip | chart | question 1: the reader compares four measured numbers. The film shows only the scan of the list |

The other parts have no figure: the film and the lesson diagram show the chain, the list, the signature and the check, and tables have the rules.
The numbers are the lines "Total" of trivy --ignore-unfixed in brief/runs/d63/film1.log.
"""
from fig2 import figure, bars

ROWS = [("image 1.4.0", 9, "9", "peach"), ("list of 1.4.0", 1, "1", "butter"), ("image 1.4.1", 8, "8", "peach"), ("list of 1.4.1", 0, "0", "mint")]
SAY = "Four scans and their number of known faults with a repair: " + ", ".join(f"{r[0]}: {r[1]}" for r in ROWS) + "."
F4 = figure("The scan of the list misses the eight faults inside pip",
            "The number of known faults with a repair, from trivy with the option --ignore-unfixed. The lists come from syft.",
            bars(ROWS, 9, SAY, 1, True), bars(ROWS, 9, SAY, 1, False),
            "One day on the test Mac. The list of known faults grows, so your numbers can be different.")
