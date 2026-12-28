"""The figure of lesson d61. Only one part has a figure, because the film and the diagram show the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 5 | An event joins an old problem only in its first ninety minutes | line of time | a thing that changes over time, with three events on one scale |
"""
from fig2 import Svg, figure

ALT = ("A line of time from 0 to 120 minutes. A band from 0 to 90 minutes: the problem takes new events. The database fails at minute 0 and the payments at minute 1, "
       "and both are in problem 1. A new event of the shop at minute 100 comes after the band, and it opens problem 2.")


def line(wide):
    s = Svg(700 if wide else 340, 190 if wide else 200, ALT)
    x0, x1 = (30, 670) if wide else (22, 322)
    X = lambda m: x0 + (x1 - x0) * m / 120
    s.rect(X(0), 62, X(90) - X(0), 46, "card sky")
    s.text((X(0) + X(90)) / 2, 90, "problem 1 takes new events" if wide else "open for new events", "lbl")
    s.card(X(94), 62, X(120) - X(94), 46, "problem 2" if wide else "no. 2", "acc", "lbl")
    s.line(x0, 128, x1, 128, "axis")
    for m in (0, 30, 60, 90, 120):
        s.line(X(m), 124, X(m), 132, "axis")
        s.text(X(m), 148, str(m), "cap sm")
    s.text(350 if wide else 170, 172, "minutes after the first event", "cap sm mute")
    s.text(x0 - 8, 22, "database, then payments" if wide else "database, payments", "cap", "start")
    s.text(X(100), 22, "a new event" if wide else "new event", "cap")
    for m in (0, 1.6) if wide else (0, 3):
        s.line(X(m) + 3, 30, X(m) + 3, 58, "ln", True)
    s.line(X(100), 30, X(100), 58, "ln", True)
    return s.svg()


TIME = figure("After ninety minutes, a new event opens a new problem",
              "Three events of one evening on a line of time, in minutes after the first one.",
              line(True), line(False),
              "The limit of 90 minutes comes from the documentation of Dynatrace. The three events are an example.")
