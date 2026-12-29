"""The figure of lesson d28. Only one part has a figure, because the film shows the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 5 | A comment stops the chain after one task | compare | the same chain two times: in one case the arrow stops, in the other case it goes on |
"""
from fig2 import Svg, figure

ALT = ("Two changes in Fare.java. With a new comment, compileJava runs and makes the same Fare.class, so jar, compileTestJava and test are skipped. "
       "With a new price, Fare.class is different, so the other three tasks run too.")
CASES = [("A new comment", "same class file", False), ("A new price", "new class file", True)]
NEXT = ["jar", "compileTestJava", "test"]


def chain(wide):
    if wide:
        s = Svg(700, 252, ALT)
        for i, (what, out, runs) in enumerate(CASES):
            y = 6 + i * 126
            s.card(6, y + 32, 136, 50, what, "peach", sub="in Fare.java")
            s.line(147, y + 57, 171, y + 57, "ln", True)
            s.card(176, y + 32, 136, 50, "compileJava", "mint", sub="runs")
            s.line(317, y + 57, 341, y + 57, "ln", True)
            s.card(346, y + 32, 146, 50, "Fare.class", "lilac" if runs else "acc", sub=out)
            for k, t in enumerate(NEXT):
                yy = y + k * 40
                if runs:
                    s.line(497, y + 57, 521, yy + 17, "ln", True)
                s.card(526, yy, 170, 34, t + (" runs" if runs else ""), "mint" if runs else "stone", "cap sm")
            if not runs:
                s.line(497, y + 57, 512, y + 57)
                s.line(512, y + 45, 512, y + 69)
        return s.svg()
    s = Svg(340, 404, ALT)
    for i, (what, out, runs) in enumerate(CASES):
        x = 4 + i * 170
        s.card(x, 6, 162, 48, what, "peach", "cap sm", sub="in Fare.java")
        s.line(x + 81, 58, x + 81, 78, "ln", True)
        s.card(x, 82, 162, 48, "compileJava", "mint", "cap sm", sub="runs")
        s.line(x + 81, 134, x + 81, 154, "ln", True)
        s.card(x, 158, 162, 48, "Fare.class", "lilac" if runs else "acc", "cap sm", sub=out)
        if runs:
            s.line(x + 81, 210, x + 81, 240, "ln", True)
        else:
            s.line(x + 81, 210, x + 81, 222)
            s.line(x + 69, 222, x + 93, 222)
        for k, t in enumerate(NEXT):
            s.card(x, 246 + k * 52, 162, 46, t, "mint" if runs else "stone", "cap sm", sub="runs" if runs else "up to date")
    return s.svg()


CHAIN = figure("A comment stops the chain after one task",
               "Two changes in the same file. A green task runs, and a gray task is up to date.",
               chain(True), chain(False),
               "The folder `labs/cloudbird`, Gradle 9.8.2 with Java 21. The comment is at the end of a line that exists already.")
