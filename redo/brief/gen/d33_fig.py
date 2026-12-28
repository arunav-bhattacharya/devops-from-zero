"""The figure of lesson d33. Only one part has a figure, because the film and the diagram show the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 3 | With a fixed name, two states claim one volume | compare | question 3: the same two states and the same `apply`, with another name |

The facts: redo/brief/runs/d33/film.log (random words) and fixed.log (fixed names).
"""
from fig2 import compare, figure

ALT = ("Two panels. Left, random names: the state of Tom has a line to the volume tea-data-calm-owl, and the state of Zoe has a line to the volume tea-data-brave-fox. "
       "Right, fixed names: the lines of both states go to the same volume, tea-data.")


def states(s, x, y):
    s.card(x + 8, y + 12, 128, 40, "State of Tom", "lilac")
    s.card(x + 184, y + 12, 128, 40, "State of Zoe", "lilac")


def two(s, x, y):
    states(s, x, y)
    s.line(x + 72, y + 56, x + 72, y + 114, "ln", True)
    s.line(x + 248, y + 56, x + 248, y + 114, "ln", True)
    s.card(x + 4, y + 120, 136, 48, "Volume", "mint", sub="...-calm-owl")
    s.card(x + 180, y + 120, 136, 48, "Volume", "mint", sub="...-brave-fox")


def one(s, x, y):
    states(s, x, y)
    s.line(x + 72, y + 56, x + 126, y + 114, "ln", True)
    s.line(x + 248, y + 56, x + 194, y + 114, "ln", True)
    s.card(x + 92, y + 120, 136, 48, "Volume", "acc", sub="tea-data")


PAIR = (("Name with random words", two), ("Fixed name", one))
VOLUME = figure("With a fixed name, two states claim one volume",
                "The arrows go from each state to the volume that it has in its list after `apply`.",
                compare(ALT, 180, *PAIR), compare(ALT, 180, *PAIR, wide=False),
                "From our runs with two folders. Docker refused the second container, but it gave no error for the volume.")
