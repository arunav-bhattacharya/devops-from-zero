"""The figure of lesson d84. Only one part has a figure, because the film and the diagram show the others:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 7 | The order of the repair decides how long the key is open | compare on one line of time | the same two steps in two orders. The film only says the right order |

The times are an example, and the figure says so.
"""
from fig2 import Svg, figure

ALT = ("Two lines of time from Monday to Thursday. Above: the line in the file goes away on Monday, and the key ends on Thursday, so a copy of the key works for three days more. "
       "Below: the key ends on Monday, and the line goes away a little later, so a copy of the key works no more.")


def order(wide):
    w, h = (700, 262) if wide else (340, 330)
    s = Svg(w, h, ALT)
    x0, full = (190, 500) if wide else (10, 320)
    day = full / 4
    y = 18
    for head, rows in (("First the file, then the key", [("The line in the file", 0.35, "lilac"), ("The key works", 3.35, "acc")]),
                       ("First the key, then the file", [("The key works", 0.35, "mint"), ("The line in the file", 0.6, "lilac")])):
        s.text(10, y, head, "lbl", "start")
        y += 12
        for name, d, hue in rows:
            if wide:
                s.text(10, y + 19, name, "cap", "start"); s.rect(x0, y, d * day, 26, "card " + hue, 3); y += 34
            else:
                s.text(10, y + 13, name, "cap", "start"); s.rect(x0, y + 19, d * day, 22, "card " + hue, 3); y += 48
        y += 26
    y -= 12
    s.line(x0, y, x0 + full, y, "axis")
    for i, n in enumerate(("Mon", "Tue", "Wed", "Thu")):
        s.text(x0 + i * day + day / 2, y + 18, n, "cap sm mute")
    return s.svg()


ORDER = figure("The order of the repair decides how long the key is open", "Each bar shows how long a thing lives. A copy of the key can be with a stranger from the start.",
               order(True), order(False), "An example with invented days.")
