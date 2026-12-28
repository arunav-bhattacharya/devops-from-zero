"""The figure of lesson d08. Only one part has a figure, because the film and the diagram show the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 2 | Each letter of git status has a place of its own | anatomy | question 2: one line of text and its parts |
"""
from fig2 import Svg, figure

ALT = ("One line of git status in its short form: A, M, a space, cart.py. The first letter compares the staging area with the last commit. "
       "The second letter compares the working folder with the staging area. Then comes the name of the file.")


def letters(wide):
    if wide:
        s = Svg(700, 176, ALT)
        for x, w, t, hue in ((236, 48, "A", "lilac"), (288, 48, "M", "acc"), (356, 108, "cart.py", "stone")):
            s.card(x, 18, w, 46, t, hue, "code")
        s.line(260, 70, 160, 108, "ln-b"); s.line(312, 70, 368, 108, "ln-b"); s.line(410, 70, 590, 108, "ln-b")
        for x, a, b in ((150, "Staging area", "against the last commit"), (372, "Working folder", "against the staging area"), (590, "The file", "its path")):
            s.text(x, 128, a, "lbl"); s.text(x, 150, b, "cap sm mute")
        return s.svg()
    s = Svg(340, 236, ALT)
    for y, w, t, hue, a, b in ((10, 48, "A", "lilac", "Staging area", "against the last commit"), (86, 48, "M", "acc", "Working folder", "against the staging area"),
                               (162, 92, "cart.py", "stone", "The file", "its path")):
        s.card(30, y, w, 46, t, hue, "code"); s.line(w + 36, y + 23, 138, y + 23, "ln-b")
        s.text(148, y + 18, a, "lbl", "start"); s.text(148, y + 38, b, "cap sm mute", "start")
    return s.svg()


LETTERS = figure("Each letter of git status has a place of its own",
                 "The line AM cart.py: the cart is staged as a new file, and the working folder has one more change.",
                 letters(True), letters(False),
                 "The box of this part makes this line. The meaning of the letters is in the documentation of git status.")
