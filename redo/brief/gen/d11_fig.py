"""The figure of lesson d11. Only one part has a figure, because the film shows the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 4 | A broken renewal has two weeks of warning | flow on a line of time | one certificate goes through its 90 days, and the gaps have a length |
"""
from fig2 import Svg, figure

ALT = ("The 90 days of one certificate. Day 0: it starts. Day 60: the timer renews it, with 30 days left. "
       "Day 76: the check at the door gives an alarm, when the server still shows the old one, with 14 days left. Day 90: it ends, and the red page comes.")
ROWS = [(0, "day 0", "it starts", "stone"), (60, "day 60", "the timer renews", "mint"), (76, "day 76", "alarm of the check", "acc"), (90, "day 90", "the red page", "peach")]


def life(wide):
    if wide:
        s = Svg(700, 186, ALT); x0, span = 84, 530
        X = lambda d: x0 + span * d / 90
        s.line(X(0), 96, X(90), 96, "axis")
        for d, name, what, hue in ROWS:
            up = d in (0, 76); x = X(d)
            s.line(x, 90, x, 102, "ln")
            if up:
                s.card(x - 77, 14, 154, 50, name, hue, sub=what); s.line(x, 68, x, 86, "ln-b")
            else:
                s.line(x, 106, x, 122, "ln-b"); s.card(x - 77, 126, 154, 50, name, hue, sub=what)
        return s.svg()
    s = Svg(340, 420, ALT); Y = lambda d: 32 + 354 * d / 90
    s.line(40, Y(0), 40, Y(90), "axis")
    for d, name, what, hue in ROWS:
        y = Y(d); s.line(34, y, 46, y, "ln"); s.line(50, y, 72, y, "ln-b")
        s.card(78, y - 22, 228, 44, name, hue, sub=what)
    return s.svg()


LIFE = figure("A broken renewal has two weeks of warning",
              "The 90 days of one certificate. A timer renews it when 30 days are left. The check gives an alarm when the server still shows it with 14 days left.",
              life(True), life(False),
              "90 days is the longest life of a Let\u2019s Encrypt certificate now. The 14 days are the number in `check-door.sh`. You can set the two times.")
