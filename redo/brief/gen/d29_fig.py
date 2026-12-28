"""The figure of lesson d29. Only one part has a figure, because the film shows the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 5 | The same fault stops at three different places | compare | the same way three times: it stops at the customer, at the test, or at the compiler |
"""
from fig2 import Svg, figure

ALT = ("The same way three times: compile, test, customer. With no test and version 2.0.35 in the build file, the fault comes to the customer. "
       "With a test, it stops at the test. With 3.0.5 in the build file, it stops at the compiler.")
STOPS = ["Compile", "Test", "Customer"]
CASES = [("No invoice test", "2.0.35 in the file", 2), ("An invoice test", "2.0.35 in the file", 1), ("No invoice test", "3.0.5 in the file", 0)]


def state(i, stop):
    if i < stop:
        return "mint", "goes on"
    if i == stop:
        return ("acc" if i == 2 else "peach"), ("error page" if i == 2 else "stops here")
    return "stone", "sees nothing"


def way(wide):
    if wide:
        s = Svg(700, 236, ALT)
        for r, (what, file, stop) in enumerate(CASES):
            y = 6 + r * 78
            s.card(6, y, 176, 56, what, "sky", sub=file)
            for i, t in enumerate(STOPS):
                x = 214 + i * 168
                hue, sub = state(i, stop)
                if i <= stop:
                    s.line(x - 27, y + 28, x - 5, y + 28, "ln", True)
                s.card(x, y, 136, 56, t, hue, sub=sub)
        return s.svg()
    s = Svg(340, 336, ALT)
    for r, (what, file, stop) in enumerate(CASES):
        x = 4 + r * 113
        s.card(x, 6, 106, 60, ["No test", "A test", "No test"][r], "sky", "cap sm", sub=["2.0.35", "2.0.35", "3.0.5"][r])
        for i, t in enumerate(STOPS):
            y = 92 + i * 82
            hue, sub = state(i, stop)
            if i <= stop:
                s.line(x + 53, y - 21, x + 53, y - 5, "ln", True)
            s.card(x, y, 106, 56, t, hue, "cap sm", sub=sub)
    return s.svg()


STOP = figure("The same fault stops at three different places",
              "One call to a function that is gone. A green place lets it go on.",
              way(True), way(False),
              "Three runs in the folder `labs/cloudbird-invoices`, Gradle 9.8.2 with Java 21.")
