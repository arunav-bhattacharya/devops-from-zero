"""The figure of lesson d15. Only one part has a figure, because the film shows the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 5 | Three checks stand before a zero | flow | one run goes through stages, and each check has its own way out |
"""
from fig2 import Svg, figure

ALT = ("One run of the script. Check 1: is the file there? If not, exit code 2. Check 2: does it have requests? If not, exit code 2. "
       "Check 3: is the rate under the limit? If not, exit code 1. After three times yes, exit code 0.")
ROWS = [("Is the file there?", "exit 2", "no such file"), ("Any requests in it?", "exit 2", "no requests"), ("Under the limit?", "exit 1", "above the limit")]


def checks(wide):
    if wide:
        s = Svg(700, 190, ALT); w, gap, x = 168, 32, 6
        for i, (q, e, why) in enumerate(ROWS):
            s.card(x, 24, w, 50, q, "sky", "cap")
            s.line(x + w + 5, 49, x + w + gap - 5, 49, "ln", True)
            s.text(x + w + gap / 2, 18, "yes", "cap sm mute")
            s.line(x + w / 2, 80, x + w / 2, 122, "ln", True)
            s.text(x + w / 2 + 8, 104, "no", "cap sm mute", "start")
            s.card(x, 128, w, 52, e, "peach", sub=why)
            x += w + gap
        s.card(x, 24, 90, 50, "exit 0", "acc")
        return s.svg()
    s = Svg(340, 356, ALT); y = 6
    for q, e, why in ROWS:
        s.card(6, y, 186, 48, q, "sky", "cap sm")
        s.line(197, y + 24, 222, y + 24, "ln", True)
        s.text(210, y + 15, "no", "cap sm mute")
        s.card(228, y, 106, 48, e, "peach", "lbl sm", sub=None)
        s.text(281, y + 65, why, "cap sm mute")
        s.line(99, y + 54, 99, y + 92, "ln", True)
        s.text(108, y + 76, "yes", "cap sm mute", "start")
        y += 98
    s.card(6, y, 186, 48, "exit 0", "acc")
    return s.svg()


CHECKS = figure("Three checks stand before a zero",
                "One run of the complete script. Each check has its own way out, with an exit code and a message.",
                checks(True), checks(False),
                "The file `steps/4-report.py`. We ran each of the four ways on the test Mac.")
