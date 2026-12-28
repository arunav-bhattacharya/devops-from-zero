"""The figure of lesson d23. Only one part has a figure, because the film and the diagram show the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 5 | Squash gives main one commit in place of three | compare | the same branch, merged in two ways, at the same places |
"""
from fig2 import compare, figure

W, H, GAP = 52, 30, 15
X = [i * (W + GAP) for i in range(5)]
TOP, LOW = 0, 62


def box(s, x, y, col, lane, t, hue):
    s.card(x + X[col], y + lane, W, H, t, hue, "cap sm")


def go(s, x, y, a, b, lane):
    s.line(x + X[a] + W + 2, y + lane + H / 2, x + X[b] - 3, y + lane + H / 2, "ln", True)


def branch(s, x, y):
    box(s, x, y, 0, TOP, "undo", "stone")
    box(s, x, y, 1, LOW, "0.5", "sky"); box(s, x, y, 2, LOW, "0.05", "sky")
    s.line(x + W / 2, y + H + 3, x + X[1] - 4, y + LOW + H / 2 - 3, "ln", True)
    go(s, x, y, 1, 2, LOW)


def merge(s, x, y):
    branch(s, x, y)
    box(s, x, y, 4, TOP, "join", "mint")
    go(s, x, y, 0, 4, TOP)
    s.line(x + X[2] + W + 3, y + LOW + H / 2 - 3, x + X[4] + W / 2, y + H + 4, "ln", True)
    s.text(x + X[2] + W / 2, y + LOW + H + 20, "main gets all three commits", "cap sm mute")


def squash(s, x, y):
    branch(s, x, y)
    box(s, x, y, 4, TOP, "#12", "acc")
    go(s, x, y, 0, 4, TOP)
    s.text(x + X[2] + W / 2, y + LOW + H + 20, "main gets only #12", "cap sm mute")


def draw(wide):
    return compare("One branch with two commits, 0.5 and 0.05, merged in two ways. With a merge commit, the two commits and one more go into main. "
                   "With squash, main gets one new commit with the full change, and the two commits of the branch are not in main.",
                   124, ("Create a merge commit", merge), ("Squash and merge", squash), wide)


SQUASH = figure("Squash gives main one commit in place of three",
                "The same branch, five-percent-off, with its two commits. The upper line is main.",
                draw(True), draw(False),
                "“undo” is the last commit of main before the merge. The two names are the words of the menu at GitHub.")
