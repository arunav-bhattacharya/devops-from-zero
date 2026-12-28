"""The figure of lesson d76. Only one part has a figure, because the film shows the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 4 | With 20 customers, a good page can also show 90 | dots on one scale | the reader compares how far the groups lie apart (question 1) |

The numbers: `python3 chance.py 20`, `100`, `1000` (redo/brief/runs/d76/film.log and extra.log).
"""
from fig2 import Svg, figure

ROWS = [("20 customers", [100, 100, 95, 90, 100, 100, 100, 100, 100, 100]),
        ("100 customers", [97, 100, 96, 98, 99, 98, 99, 98, 97, 96]),
        ("1,000 customers", [98, 98, 98, 98, 98, 98, 97, 99, 98, 98])]
ALT = ("A scale from 88 to 100 paid of each 100. Ten groups of 20 customers lie at 90, 95 and eight times at 100. "
       "Ten groups of 100 customers lie between 96 and 100. Ten groups of 1,000 customers lie between 97 and 99.")


def draw(wide):
    W, left, right = (700, 170, 670) if wide else (340, 26, 318)
    low, k = 89, (right - left) / 11.5
    d, gap = (15, 18) if wide else (11, 13)
    X = lambda v: left + (v - low) * k
    rows = [160, 90, 170] if wide else [118, 56, 118]                                  # the height of a row fits its highest stack
    s = Svg(W, 24 + sum(rows) + 40 + (0 if wide else 84), ALT); y = 12
    for (name, vals), h in zip(ROWS, rows):
        if not wide:
            s.text(12, y + 24, name, "lbl", "start"); y += 28
        base = y + h
        if wide:
            s.text(12, base - 10, name, "lbl", "start")
        s.line(left - 14, base, right + 14, base, "axis")
        for v in sorted(set(vals)):
            for i in range(vals.count(v)):
                s.rect(X(v) - d / 2, base - 4 - (i + 1) * gap, d, d, "bar " + ("acc" if v == 90 else "sky"), rx=d / 2)
        y = base
    for v in (90, 92, 94, 96, 98, 100):
        s.text(X(v), y + 20, str(v), "cap")
    return s.svg()


CHANCE = figure("With 20 customers, a good page can also show 90",
                "Each small square is one group of customers, and all groups have the same good page. Its place is the number of payments of each 100 customers.",
                draw(True), draw(False),
                "Played with `python3 chance.py 20`, `100` and `1000`. Each customer pays with a chance of 98 of 100.")
