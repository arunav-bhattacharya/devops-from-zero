"""The figure of lesson d49. Only one part has a figure, because the film shows the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 6 | Three questions give each alarm its place | flow | one alarm goes through questions, and each answer is a way to one of four places |
"""
from fig2 import Svg, figure

ALT = ("An alarm meets the question: must a person act? If yes, the next question is: can it wait until the morning? No leads to a page, yes leads to a ticket. "
       "If no person must act, the question is: does it help to find a cause? Yes leads to the dashboard, no leads to delete.")


def places(wide):
    if wide:
        s = Svg(700, 256, ALT)
        s.card(10, 102, 178, 52, "Must a person act?", "sky", "cap")
        for y, up, word, q, a, b in ((32, 1, "yes", "Can it wait for the day?", ("no", "Page", "acc", "wakes a person"), ("yes", "Ticket", "mint", "work for the day")),
                                     (172, 0, "no", "Does it help to find a cause?", ("yes", "Dashboard", "lilac", "when you want"), ("no", "Delete", "stone", "nobody needs it"))):
            m = y + 26
            s.line(99, 98 if up else 158, 99, m, "ln"); s.line(99, m, 216, m, "ln", True)
            s.text(156, m - 7, word, "cap sm mute")
            s.card(222, y, 250, 52, q, "sky", "cap")
            for k, (w, name, hue, sub) in enumerate((a, b)):
                cy = m - 29 + k * 58
                s.line(476, m, 506, m, "ln") if not k else None
                s.line(506, m, 506, cy, "ln"); s.line(506, cy, 536, cy, "ln", True)
                s.text(521, cy - 6 if not k else cy + 16, w, "cap sm mute")
                s.card(542, cy - 23, 148, 46, name, hue, "lbl", sub=sub)
        return s.svg()
    s = Svg(340, 420, ALT)
    s.card(70, 6, 200, 44, "Must a person act?", "sky", "cap sm")
    for x, word, q1, q2, a, b in ((6, "yes", "Can it wait", "for the day?", ("no", "Page", "acc", "wakes a person"), ("yes", "Ticket", "mint", "for the day")),
                                  (174, "no", "Does it help", "to find a cause?", ("yes", "Dashboard", "lilac", "when you want"), ("no", "Delete", "stone", "nobody needs it"))):
        c = x + 80
        s.line(c, 54, c, 96, "ln", True); s.text(c + 9, 80, word, "cap sm mute", "start")
        s.rect(x, 102, 160, 56, "card sky"); s.text(c, 126, q1, "cap sm"); s.text(c, 145, q2, "cap sm")
        y = 158
        # the first answer goes down; the second one goes down at the side of the first card
        s.line(x + 60, y + 4, x + 60, y + 52, "ln", True); s.text(x + 52, y + 32, a[0], "cap sm mute", "end")
        s.card(x, y + 58, 132, 60, a[1], a[2], "lbl", sub=a[3])
        s.line(x + 146, y + 4, x + 146, y + 176, "ln", True); s.text(x + 138, y + 150, b[0], "cap sm mute", "end")
        s.card(x + 12, y + 182, 148, 60, b[1], b[2], "lbl", sub=b[3])
    return s.svg()


PLACES = figure("Three questions give each alarm its place",
                "Start with one alarm of your list. Each answer leads to the next question or to a place.",
                places(True), places(False),
                "The rule of the team in this lesson. It follows the questions in the chapter on monitoring of the SRE book.")
