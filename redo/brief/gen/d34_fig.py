"""The figure of lesson d34. Only one part has a figure, because the film and the diagram show the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 4 | With one state, the plan for production replaces the test | compare | question 3: the same module and the same two values, with one state and with two |

The facts: redo/brief/runs/d34/more.log ("one folder, one state, two files of values") and film.log (two folders).
"""
from fig2 import compare, figure

ALT = ("Two panels. Left, one folder with one state: test.tfvars and prod.tfvars go to the same state, and the state leads to the container mailer-test, which must go when the values of prod come. "
       "Right, two folders with two states: the state of test leads to mailer-test, and the state of prod leads to mailer-prod.")


def one(s, x, y):
    for i, n in enumerate(("test", "prod")):
        s.card(x + 4 + 176 * i, y + 6, 136, 40, f"{n}.tfvars", "peach")
    s.line(x + 72, y + 50, x + 126, y + 76, "ln", True)
    s.line(x + 248, y + 50, x + 194, y + 76, "ln", True)
    s.card(x + 92, y + 82, 136, 40, "One state", "lilac")
    s.line(x + 160, y + 126, x + 160, y + 152, "ln", True)
    s.card(x + 92, y + 158, 136, 48, "mailer-test", "acc", sub="goes with prod")


def two(s, x, y):
    for i, n in enumerate(("test", "prod")):
        a = x + 4 + 176 * i
        s.card(a, y + 6, 136, 40, f"envs/{n}", "peach")
        s.line(a + 68, y + 50, a + 68, y + 76, "ln", True)
        s.card(a, y + 82, 136, 40, f"State of {n}", "lilac")
        s.line(a + 68, y + 126, a + 68, y + 152, "ln", True)
        s.card(a, y + 158, 136, 48, f"mailer-{n}", "mint", sub="stays")


PAIR = (("One folder, two files of values", one), ("Two folders", two))
STATES = figure("With one state, the plan for production replaces the test",
                "From the values, over the state, to the real container.",
                compare(ALT, 218, *PAIR), compare(ALT, 218, *PAIR, wide=False),
                "From our runs. In the left case, the plan said `1 to add, 0 to change, 1 to destroy`.")
