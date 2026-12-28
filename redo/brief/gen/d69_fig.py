"""The figure of lesson d69. Only one part has a figure, because the film shows the lines of time, the frames and the counted words already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 6 | An alarm with no place gets a second chance | flow | the reader needs the order of the three questions to read the function find(); the film shows each rule alone |
"""
from fig2 import Svg, figure

ALT = ("One new alarm goes through questions. First: which groups had an alarm in the last 60 seconds? Only these stay. Then: does the text name a place? "
       "If yes: is one of the groups from the same place? If no: does one of the groups have a likeness of 0.6 or more? Yes joins the group, no starts a new group.")


def way(wide):
    if wide:
        s = Svg(700, 262, ALT)
        s.card(4, 104, 140, 54, "One new alarm", "peach", "lbl", sub="time and text")
        s.line(144, 131, 164, 131, "ln", True)
        s.card(170, 104, 188, 54, "Is its place known?", "acc", "lbl", sub="places.csv")
        for y, word, q, sub in ((20, "yes", "Same place?", "near in time"), (188, "no", "Likeness 0.6 or more?", "near in time")):
            m = y + 27
            s.line(268, 104 if y < 100 else 158, 268, m, "ln"); s.line(268, m, 368, m, "ln", True)
            s.text(320, m - 8, word, "cap sm mute")
            s.card(374, y, 196, 54, q, "sky", "lbl", sub=sub)
        s.card(584, 72, 108, 46, "Join it", "mint"); s.card(584, 144, 108, 46, "New group", "stone")
        s.line(570, 40, 638, 40, "ln"); s.line(638, 40, 638, 66, "ln", True); s.text(604, 32, "yes", "cap sm mute")
        s.line(570, 222, 638, 222, "ln"); s.line(638, 222, 638, 196, "ln", True); s.text(604, 240, "no", "cap sm mute")
        s.line(480, 74, 480, 167, "ln"); s.line(480, 167, 578, 167, "ln", True); s.text(496, 148, "no", "cap sm mute", "start")
        s.line(540, 188, 540, 95, "ln"); s.line(540, 95, 578, 95, "ln", True); s.text(530, 118, "yes", "cap sm mute", "end")
        return s.svg()
    s = Svg(340, 392, ALT)
    s.card(85, 6, 170, 50, "One new alarm", "peach", "lbl", sub="time and text")
    s.line(170, 56, 170, 78, "ln", True)
    s.card(70, 84, 200, 50, "Is its place known?", "acc", "lbl", sub="places.csv")
    for x, word, q, sub in ((6, "yes", "Same place?", "near in time"), (174, "no", "Likeness 0.6?", "near in time")):
        c = x + 80
        s.line(c, 134, c, 172, "ln", True); s.text(c + 9, 158, word, "cap sm mute", "start")
        s.card(x, 178, 160, 50, q, "sky", "lbl", sub=sub)
        s.line(x + 30, 228, x + 30, 254, "ln", True); s.text(x + 38, 246, "yes", "cap sm mute", "start")
        s.card(x, 260, 116, 42, "Join it", "mint")
        s.line(x + 138, 228, x + 138, 330, "ln", True); s.text(x + 130, 322, "no", "cap sm mute", "end")
        s.card(x + 40, 336, 120, 42, "New group", "stone")
    return s.svg()


WAY = figure("An alarm with no place gets a second chance",
             "The way of one alarm through the function find(). “Near in time” means: the last alarm of the group is less than 60 seconds old.",
             way(True), way(False),
             "The order of the questions in group.py with the option --by time,place,words.")
