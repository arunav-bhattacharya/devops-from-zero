"""The figure of lesson d09. Only one part has a figure, because the film and the diagram show the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 5 | A merge adds a commit, a rebase writes yours again | compare | the same branch in two versions, at the same places |
"""
from fig2 import compare, figure

W, H, GAP = 52, 30, 15
X = [i * (W + GAP) for i in range(5)]


def box(s, x, y, col, lane, t, hue):
    s.card(x + X[col], y + lane, W, H, t, hue, "cap sm")


def go(s, x, y, a, la, b, lb):
    """An arrow from the box in column a, lane la, to the box in column b, lane lb."""
    s.line(x + X[a] + W + 2, y + la + H / 2, x + X[b] - 3, y + lb + H / 2, "ln", True)


def down(s, x, y, low):
    """From the bottom of "start" to the first box of the lower lane."""
    s.line(x + W / 2, y + H + 3, x + X[1] - 4, y + low + H / 2 - 3, "ln", True)


def merge(s, x, y):
    top, low = 0, 62
    box(s, x, y, 0, top, "start", "stone"); box(s, x, y, 1, top, "Nina", "lilac"); box(s, x, y, 4, top, "join", "acc")
    for i in (1, 2, 3):
        box(s, x, y, i, low, str(i), "sky")
    for a in ((0, top, 1, top), (1, top, 4, top), (1, low, 2, low), (2, low, 3, low)):
        go(s, x, y, *a)
    down(s, x, y, low)
    s.line(x + X[3] + W + 3, y + low + H / 2 - 3, x + X[4] + W / 2, y + H + 4, "ln", True)
    s.text(x + X[2] + W / 2, y + low + H + 20, "your commits keep their numbers", "cap sm mute")


def rebase(s, x, y):
    top, low = 0, 62
    box(s, x, y, 0, top, "start", "stone"); box(s, x, y, 1, top, "Nina", "lilac")
    for i in (1, 2, 3):
        box(s, x, y, i + 1, top, f"new {i}", "sky")
        box(s, x, y, i, low, f"old {i}", "")
    for i in range(4):
        go(s, x, y, i, top, i + 1, top)
    for a in ((1, low, 2, low), (2, low, 3, low)):
        go(s, x, y, *a)
    down(s, x, y, low)
    s.text(x + X[2] + W / 2, y + low + H + 20, "the old ones lose their name", "cap sm mute")


def draw(wide):
    return compare("One branch with three commits, joined in two ways. With a merge, the three commits stay, and one more commit joins the two lines. "
                   "With a rebase, three new commits stand after the commit of Nina, and the three old ones are not on the branch any more.",
                   124, ("Merge", merge), ("Rebase", rebase), wide)


JOIN = figure("A merge adds a commit, a rebase writes yours again",
              "The same three commits on the branch card-message, joined with the new commit of Nina in two ways.",
              draw(True), draw(False),
              "The numbers 1, 2 and 3 are the commits of Tom, before the clean-up. “Old” and “new” have the same change, but different commit numbers.")
