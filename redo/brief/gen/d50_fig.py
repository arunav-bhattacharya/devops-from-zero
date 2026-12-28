"""The figure of lesson d50. Only one part has a figure, because the film shows the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 6 | Three questions tell you if a value can be a label | flow | one value goes through questions, and each answer is a way to one of four places |
"""
from fig2 import Svg, figure

ALT = ("You have a value and want to make it a label. First question: can you write down all its values now? If yes: does a graph or an alarm need it? Yes leads to a label, "
       "no leads to: leave it out. If you cannot write down all values: can you put them into a few groups? Yes leads to a label for the group, no leads to a line in the log.")


def ways(wide):
    if wide:
        s = Svg(700, 256, ALT)
        s.rect(10, 98, 178, 60, "card sky"); s.text(99, 123, "Can you write down", "cap"); s.text(99, 143, "all values now?", "cap")
        for y, up, word, q, a, b in ((32, 1, "yes", "Does a graph need it?", ("yes", "Label", "acc", "path, status"), ("no", "Leave it out", "stone", "it costs memory")),
                                     (172, 0, "no", "Can you make a few groups?", ("yes", "Label: the group", "mint", "wrong path: other"), ("no", "Line in the log", "lilac", "customer 17"))):
            m = y + 26
            s.line(99, 94 if up else 162, 99, m, "ln"); s.line(99, m, 212, m, "ln", True)
            s.text(156, m - 7, word, "cap sm mute")
            s.card(218, y, 240, 52, q, "sky", "cap")
            for k, (w, name, hue, sub) in enumerate((a, b)):
                cy = m - 29 + k * 58
                if not k: s.line(462, m, 490, m, "ln")
                s.line(490, m, 490, cy, "ln"); s.line(490, cy, 522, cy, "ln", True)
                s.text(506, cy - 6 if not k else cy + 16, w, "cap sm mute")
                s.card(528, cy - 23, 164, 46, name, hue, "lbl", sub=sub)
        return s.svg()
    s = Svg(340, 420, ALT)
    s.rect(70, 4, 200, 52, "card sky"); s.text(170, 26, "Can you write down", "cap sm"); s.text(170, 45, "all values now?", "cap sm")
    for x, word, q1, q2, a, b in ((6, "yes", "Does a graph", "need it?", ("yes", "Label", "acc", "path, status"), ("no", "Leave it out", "stone", "costs memory")),
                                  (174, "no", "Can you make", "a few groups?", ("yes", "Label", "mint", "of the group"), ("no", "Log line", "lilac", "customer 17"))):
        c = x + 80
        s.line(c, 60, c, 98, "ln", True); s.text(c + 9, 84, word, "cap sm mute", "start")
        s.rect(x, 104, 160, 56, "card sky"); s.text(c, 128, q1, "cap sm"); s.text(c, 147, q2, "cap sm")
        y = 160
        s.line(x + 60, y + 4, x + 60, y + 52, "ln", True); s.text(x + 52, y + 32, a[0], "cap sm mute", "end")
        s.card(x, y + 58, 132, 60, a[1], a[2], "lbl", sub=a[3])
        s.line(x + 146, y + 4, x + 146, y + 176, "ln", True); s.text(x + 138, y + 150, b[0], "cap sm mute", "end")
        s.card(x + 12, y + 182, 148, 60, b[1], b[2], "lbl", sub=b[3])
    return s.svg()


WAYS = figure("Three questions tell you if a value can be a label",
              "Start with the value that you want to add. Each answer leads to the next question or to a place.",
              ways(True), ways(False),
              "It follows the rules for labels in the Prometheus documentation on names and on instrumentation.")
