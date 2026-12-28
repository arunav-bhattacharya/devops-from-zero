"""The figure of lesson d24. Only one part has a figure, because the film and the diagram show the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 2 | Three commands bring a file to the runner | flow | one file goes through places, and a file that misses one command stops there |
"""
from fig2 import Svg, figure

ALT = ("The way of a file in five places: your folder, the next commit, the repository on your laptop, GitHub, the runner. git add, git commit, git push "
       "and actions/checkout bring it from one place to the next one. The file discount.py stops in the first place, because git add did not take it.")
PLACE = ["Your folder", "Next commit", "Your repository", "GitHub", "Runner"]
WAY = ["git add", "git commit", "git push", "checkout"]


def way(wide):
    if wide:
        s = Svg(700, 196, ALT)
        w = [102, 102, 134, 78, 78]; gap = 45; x = 13
        for i, (p, k) in enumerate(zip(PLACE, w)):
            s.card(x, 44, k, 44, p, "mint" if i == 4 else "stone" if i == 3 else "sky", "cap")
            if i < 4:
                s.line(x + k + 5, 66, x + k + gap - 5, 66, "ln", True)
                s.text(x + k + gap / 2, 26, WAY[i], "cap sm mute")
            x += k + gap
        s.line(64, 94, 64, 128, "ln-b")
        s.card(13, 134, 102, 44, "discount.py", "acc", "cap", sub="stops here")
        s.line(648, 94, 648, 128, "ln-b")
        s.card(597, 134, 102, 44, "app.py", "peach", "cap", sub="is there")
        return s.svg()
    s = Svg(340, 396, ALT); y = 8
    for i, p in enumerate(PLACE):
        s.card(8, y, 150, 44, p, "mint" if i == 4 else "stone" if i == 3 else "sky", "cap")
        if i < 4:
            s.line(83, y + 49, 83, y + 79, "ln", True)
            s.text(94, y + 68, WAY[i], "cap sm mute", "start")
        y += 84
    s.line(163, 30, 196, 30, "ln-b"); s.card(202, 8, 130, 44, "discount.py", "acc", "cap", sub="stops here")
    s.line(163, 366, 196, 366, "ln-b"); s.card(202, 344, 130, 44, "app.py", "peach", "cap", sub="is there")
    return s.svg()


WAYFIG = figure("Four steps stand between your folder and the runner",
                "Each arrow is one command or action. A file that misses one of them stops there, and no error comes.",
                way(True), way(False),
                "The commands of Victor. We ran each one on the test Mac, with a second repository in the place of GitHub.")
