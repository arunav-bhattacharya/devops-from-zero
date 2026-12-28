"""The figure of lesson d22.

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 6 | Eight of the eleven faults with a repair came in with pip | chart | question 1: the reader compares three measured numbers. The film shows only the last two |

The other parts have no figure: the film and the lesson diagram show the layers and the stages, and tables have the rules.
The numbers are the lines "Total" of trivy --ignore-unfixed in brief/runs/d22/film1.log.
"""
from fig2 import figure, bars

ROWS = [("nailbox:1.1, with pip", 11, "11", "peach"), ("nailbox:1.2, two stages", 3, "3", "butter"), ("nailbox:1.2, new Jinja2", 0, "0", "mint")]
SAY = "Three images and their number of faults with a repair: " + ", ".join(f"{r[0]}: {r[1]}" for r in ROWS) + "."
F6 = figure("Eight of the eleven faults with a repair came in with pip",
            "The number of known faults with a repair, from trivy with the option --ignore-unfixed.",
            bars(ROWS, 11, SAY, 1, True), bars(ROWS, 11, SAY, 1, False),
            "One scan on the test Mac. The list of known faults grows each day, so your numbers can be different.")
