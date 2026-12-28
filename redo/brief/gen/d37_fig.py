"""The figure of lesson d37. Only one part has a figure, because the film and the diagram show the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 7 | A value with -e lives for one run only | flow | two runs go through the same stages, and the second one brings the old value back |
"""
from fig2 import Svg, figure

ALT = ("Two runs for web1. Run 1 has the option -e with a time limit of 30, so the file on the server says 30. "
       "Run 2 has no option, Ansible takes the default of 5, and the file says 5 again.")
RUNS = [("Run 1", "-e says 30", "butter", "strongest place", "30 seconds", "mint", "the file on web1"),
        ("Run 2", "defaults say 5", "stone", "no option", "5 seconds", "peach", "the file on web1")]


def once(wide):
    if wide:
        s = Svg(700, 230, ALT)
        for i, (name, a, ha, sa, b, hb, sb) in enumerate(RUNS):
            y = 12 + i * 72
            s.text(60, y + 32, name, "lbl")
            s.card(130, y, 240, 54, a, ha, sub=sa); s.line(376, y + 27, 418, y + 27, "ln", True)
            s.card(424, y, 240, 54, b, hb, sub=sb)
        s.card(130, 162, 534, 48, "nobody changed a file, so the repair is gone", "acc")
        return s.svg()
    s = Svg(340, 262, ALT)
    for i, (name, a, ha, sa, b, hb, sb) in enumerate(RUNS):
        x = 6 + i * 170; c = x + 79
        s.text(c, 20, name, "lbl")
        s.card(x, 34, 158, 54, a, ha, sub=sa); s.line(c, 93, c, 117, "ln", True)
        s.card(x, 122, 158, 54, b, hb, sub=sb)
    s.rect(6, 192, 328, 60, "card acc"); s.text(170, 217, "nobody changed a file,", "lbl on-acc"); s.text(170, 239, "so the repair is gone", "lbl on-acc")
    return s.svg()


ONCE = figure("A value with -e lives for one run only",
              "Two runs one after the other, and the time limit in the file of web1 after each run.",
              once(True), once(False),
              "Two runs of `site.yml` on the practice servers, the first one with `-e mail_timeout=30`.")
