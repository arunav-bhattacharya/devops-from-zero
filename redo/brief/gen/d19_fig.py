"""The figure of lesson d19.

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 5 | The order saves more time than all other changes | chart | question 1: the reader compares five measured times. The film shows only two of them |

The other parts have no figure: the film and the lesson diagram show the stack of layers, and tables have the rules.
The times are from the run of the film (brief/runs/d19/film2.log), as the builds print them after "Building".
"""
from fig2 import figure, bars

SLOW1, SLOW2, FAST1, FAST2, FAST3 = 16.2, 13.8, 17.2, 1.1, 0.2
f = lambda v: f"{v:.1f} s"
ROWS = [("Slow order, first build", SLOW1, f(SLOW1), "stone"), ("Slow order, one word", SLOW2, f(SLOW2), "peach"),
        ("Good order, first build", FAST1, f(FAST1), "stone"), ("Good order, one word", FAST2, f(FAST2), "mint"),
        ("With .dockerignore", FAST3, f(FAST3), "mint")]
SAY = "Five builds and their times in seconds: " + ", ".join(f"{r[0]} {r[1]}" for r in ROWS) + "."
TOP = max(r[1] for r in ROWS)
F5 = figure("The order saves more time than all other changes",
            "The time of a full build in seconds, for the small copy of Nailbox with three libraries.",
            bars(ROWS, TOP, SAY, 3, True), bars(ROWS, TOP, SAY, 3, False),
            "One run on the test Mac. Your times can be different: in our other runs, the install alone took 4 to 38 seconds, because other programs also worked.")
