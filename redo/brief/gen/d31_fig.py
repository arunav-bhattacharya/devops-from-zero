"""The figure of lesson d31. Only one part has a figure, because the film and the diagram show the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 6 | Three questions decide the sign of a change | flow | one block of the file goes through stages, and each question has its own way out |
"""
from fig2 import Svg, figure

ALT = ("Terraform looks at one block of the file. Question 1: does the thing exist? If not, plus: create. Question 2: are the settings the same? "
       "If yes, no sign: nothing to do. Question 3: can the setting change on the thing? If yes, a wave: update. If not, minus and plus: replace.")
ROWS = [("Does it exist?", "no", "yes", "+", "create"), ("Same settings?", "yes", "no", "no sign", "nothing to do"), ("Can it change?", "yes", "no", "~", "update")]


def signs(wide):
    if wide:
        s = Svg(700, 190, ALT); w, gap, x = 162, 36, 6
        for q, out, on, e, why in ROWS:
            s.card(x, 24, w, 50, q, "sky", "cap")
            s.line(x + w + 5, 49, x + w + gap - 5, 49, "ln", True)
            s.text(x + w + gap / 2, 18, on, "cap sm mute")
            s.line(x + w / 2, 80, x + w / 2, 122, "ln", True)
            s.text(x + w / 2 + 8, 104, out, "cap sm mute", "start")
            s.card(x, 128, w, 52, e, "mint", sub=why)
            x += w + gap
        s.card(x, 24, 94, 50, "-/+", "acc", sub="replace")
        return s.svg()
    s = Svg(340, 356, ALT); y = 6
    for q, out, on, e, why in ROWS:
        s.card(6, y, 186, 48, q, "sky", "cap sm")
        s.line(197, y + 24, 222, y + 24, "ln", True)
        s.text(210, y + 15, out, "cap sm mute")
        s.card(228, y, 106, 48, e, "mint", "lbl sm", sub=None)
        s.text(281, y + 65, why, "cap sm mute")
        s.line(99, y + 54, 99, y + 92, "ln", True)
        s.text(108, y + 76, on, "cap sm mute", "start")
        y += 98
    s.card(6, y, 186, 48, "-/+", "acc", sub="replace")
    return s.svg()


SIGNS = figure("Three questions decide the sign of a change",
               "The way of one block of the file through the plan. Each question has its own way out, with a sign.",
               signs(True), signs(False),
               "The signs come from our runs with the container `tea-shop`. The provider knows the answer to the third question.")
