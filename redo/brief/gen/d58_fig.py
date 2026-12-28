"""The figure of lesson d58. Only one part has a figure, because the film shows the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 5 | Nine of 150 requests waited, and copy B stays out longer each time | chart over time | the reader compares the length of the breaks (question 1) |

The numbers: redo/brief/runs/d58/extra.log, "watch, run 2".
"""
from fig2 import Svg, figure

SLOW = [(1, 3), (36, 38), (101, 103)]      # the seconds with a slow answer
OUT = [(4, 36, "32 s"), (39, 101, "62 s"), (104, 150, "still out")]
ALT = ("A line of time with 150 seconds, one request in each second. The requests 1 to 3, 36 to 38 and 101 to 103 take one second. "
       "Between them, copy B is out of the list: first for 32 seconds, then for 62 seconds.")


def line(wide):
    W, left, k = (700, 84, 4) if wide else (340, 14, 2.08)
    s = Svg(W, 168 if wide else 200, ALT); y = 30 if wide else 40
    X = lambda t: left + t * k
    if wide:
        s.text(74, y + 26, "Slow", "cap", "end"); s.text(74, y + 76, "Copy B", "cap", "end")
    else:
        s.text(left, 16, "Slow answers, 1 second each", "cap sm", "start"); s.text(left, y + 66, "Copy B is out of the list", "cap sm", "start")
    top = y + 50 if wide else y + 74
    for a, b in SLOW:
        s.rect(X(a), y, max(8, (b - a) * k), 40, "bar peach", rx=2)
        s.text(X(b + 1) + 6, y + 25, "3", "lbl num", "start")
    for i, (a, b, t) in enumerate(OUT):
        s.rect(X(a), top, (b - a) * k, 40, "bar " + ("acc" if i == 1 else "stone"), rx=3)
        s.text(X((a + b) / 2), top + 25, t, ("lbl" if wide else "lbl sm") + (" on-acc" if i == 1 else ""))
    ax = top + 52
    s.line(X(0), ax, X(150), ax, "axis")
    for t in (0, 50, 100, 150): s.text(X(t), ax + 18, f"{t} s" if t else "0", "cap sm mute", "end" if t == 150 else "start" if t == 0 and not wide else "middle")
    return s.svg()


WATCH = figure("Nine of 150 requests waited, and copy B stays out longer each time",
               "One request in each second for 150 seconds, and copy B is sick all the time. Each bar in the first row is three answers, and each of them took one second.",
               line(True), line(False),
               "Measured with `python3 watch.py 150`. Each other answer came in less than 0.5 seconds, and no request failed.")
