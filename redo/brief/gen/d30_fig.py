"""The figure of lesson d30. Only one part has a figure, because the film shows the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 2 | The same load, two different ends | chart, a line over the number of passes | numbers to compare (question 1): two measured lines and one limit |

The numbers: redo/brief/runs/d30/memory.log, the third pair of lines.
"""
import pathlib
import re
from fig2 import Svg, figure

LOG = pathlib.Path(__file__).resolve().parents[1] / "runs/d30/memory.log"
LINES = [l for l in LOG.read_text().split("\n") if re.match(r"-X\S+: 0=", l)]
OLD, NEW = [[(int(a), int(b)) for a, b in re.findall(r"(\d+)=(\d+)", l)] for l in LINES[4:6]]
assert "stopped before 112" in LINES[4] and "MaxRAMPercentage=75" in LINES[5]
ALT = ("Two lines: the memory of the container after each group of eight boarding passes. With a heap of up to 1 GB, the line climbs to 507 MB after 104 passes, "
       "and the container stops at the limit of 512 MB. With 75 percent, the line stays below 450 MB for all 160 passes.")


def chart(wide):
    w, h, l, r, t, b = (700, 330, 62, 676, 40, 282) if wide else (340, 330, 44, 328, 40, 282)
    s = Svg(w, h, ALT)
    X = lambda v: l + (r - l) * v / 160
    Y = lambda v: b - (b - t) * v / 560
    for v in (0, 200, 400):
        s.line(l, Y(v), r, Y(v), "axis")
        s.text(l - 8, Y(v) + 4, str(v), "cap sm", "end")
    for v in (0, 40, 80, 120, 160):
        s.text(X(v) - (8 if v == 160 else 0), b + 20, str(v), "cap sm")
    s.text((l + r) / 2, b + 40, "boarding passes", "cap sm")
    s.line(l, Y(512), r, Y(512), "ln-r")
    s.text(l + 4, Y(512) - 8, "limit: 512 MB", "cap sm", "start")
    for data, cls in ((NEW, "ln go"), (OLD, "ln")):
        for (a, m), (c, n) in zip(data, data[1:]):
            s.line(X(a), Y(m), X(c), Y(n), cls)
    a, m = OLD[-1]
    s.rect(X(a) - 6, Y(m) - 6, 12, 12, "card acc", 6)
    if wide:
        s.text(X(104) + 14, Y(480), "up to 1 GB: exit code 137", "cap", "start")
        s.text(X(104) + 14, Y(345), "75 percent: lives on", "cap", "start")
    else:
        s.text(X(104) + 9, Y(478), "1 GB: 137", "cap sm", "start")
        s.text(X(94), Y(340), "75%: lives on", "cap sm", "start")
    return s.svg()


MEMORY = figure("The same load, two different ends",
                "The memory of the container in MB, after each group of eight boarding passes.",
                chart(True), chart(False),
                "One pair of runs in a container of 512 MB with Java 21. In two other pairs, the old image was still alive after 160 passes in such groups. With `load.sh`, it stopped in all runs but one.")
