"""The figure of lesson d42. The other parts have a table, or the film and the diagram show their picture already.

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 3 | The last start of the container decides, not the age of the Pod | flow | three copies go through time; the place of a start before or after the change gives the value |

The film shows the first two rows. The third one is new: a container that starts again in an old Pod (brief/runs/d42/more.log)."""
import pathlib, re
from fig2 import Svg, figure

LOG = (pathlib.Path(__file__).resolve().parents[1] / "runs/d42/more.log").read_text().split("## a container that starts again")[1].split("## the undo")[0]
VALUES = re.findall(r"^(\d)$", LOG, re.M)
assert VALUES == ["4", "6", "4", "4"] and re.search(r"1 \(13s ago\)", LOG), VALUES

LABEL = "Three copies on one line of time. The price changes from 4 to 6 in the middle. An old copy keeps 4. A new Pod starts with 6. An old Pod whose container starts again after the change also gets 6."


def draw(wide):
    W = 700 if wide else 340; x0, x1 = (170, 690) if wide else (12, 328); mid = (x0 + x1) / 2; restart = mid + (x1 - x0) * .2
    row, top = (62, 44) if wide else (84, 44); s = Svg(W, top + 3 * row + 6, LABEL)
    s.text(mid, 20, "The price changes: 4 to 6" if wide else "The change: 4 to 6", "cap")
    bars = []
    for i, (name, parts) in enumerate((("An old copy", [(x0, x1, "4", "peach")]), ("A new Pod", [(restart, x1, "6", "mint")]), ("The same Pod", [(x0, restart - 5, "4", "peach"), (restart, x1, "6", "acc")]))):
        y = top + i * row + (0 if wide else 24)
        if wide: s.text(10, y + 22, name, "lbl", "start")
        else: s.text(12, y - 8, name + (", container starts again" if i == 2 else ""), "lbl", "start")
        bars.append((y, parts))
    s.line(mid, 28, mid, bars[0][0] - 2 if wide else bars[0][0] - 22, "ln-r")
    for n, (y, parts) in enumerate(bars):
        for a, b, t, hue in parts: s.card(a, y, b - a, 36, t, hue)
        if n < 2: s.line(mid, y + 38 if n == 0 else y, mid, bars[n + 1][0] - (2 if wide else 26), "ln-r")
    if wide: s.text(10, bars[2][0] + 38, "container starts again", "cap sm mute", "start")
    return s.svg()


F3 = figure("The last start of the container decides", "Time goes from the left to the right. Each bar is one container, and the number is the price that this container has.",
            draw(True), draw(False), "Measured in a kind cluster on the test Mac. For the third row, we stopped the app in an old Pod. The Pod kept its name and its age, and its container started again.")
