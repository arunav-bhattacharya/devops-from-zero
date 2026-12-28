"""The figure of lesson d40. The other parts have a table, or the film and the diagram show their picture already.

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 7 | The check closes the gap | three lines of time on one scale | when, and for how long, a payment gets no answer |

The answers come from brief/runs/d40/three (run 1 of 3): a client in the cluster pays ten times each second. One box is half a second. A box
is empty when at least one payment of this half second got no good answer, or when it stands between two such boxes."""
import pathlib
from fig2 import Svg, figure

RUN = pathlib.Path(__file__).resolve().parents[1] / "runs/d40/three"
SECONDS = 14


def half_seconds(name):
    marks = [l.split(" ", 1) for l in (RUN / "marks.txt").read_text().splitlines()]
    t0 = next(float(t) for t, n in marks if n.strip() == name)
    seen = {}
    for l in (RUN / "client.txt").read_text().splitlines():
        if len(l.split()) != 2: continue
        t, code = l.split()
        k = int((float(t) - t0) * 2 // 1)
        if 0 <= k < 2 * SECONDS: seen[k] = seen.get(k, True) and code == "200"
    ok = [seen.get(k, True) for k in range(2 * SECONDS)]
    for k in range(1, len(ok) - 1): ok[k] = ok[k] and (ok[k - 1] or ok[k + 1])      # half a good second between two bad ones belongs to the gap
    return ok


ROWS = [("No check", "good version, no check, run 1"), ("With the check", "good version, with the check, run 1"), ("Recreate", "Recreate, run 1")]


def lines(wide):
    W, left, right, h, gap = (700, 130, 690, 34, 20) if wide else (340, 8, 332, 28, 34)
    top, st = (10, (right - left) / (2 * SECONDS)) if wide else (28, (right - left) / (2 * SECONDS))
    bottom = top + 3 * h + 2 * gap
    s = Svg(W, bottom + 34, "Three rollouts of a good version, second by second. With no check, some payments get no answer. With the check, all are good. With Recreate, there is a gap.")
    for i, (name, key) in enumerate(ROWS):
        y = top + i * (h + gap)
        if wide: s.text(6, y + h / 2 + 5, name, "lbl", "start")
        else: s.text(left, y - 8, name, "lbl", "start")
        if i == 1: s.rect(left, y, right - left, h, "bar acc", rx=3); assert all(half_seconds(key)), "a payment was lost"; continue
        ok, a = half_seconds(key), 0
        for k in range(1, len(ok) + 1):      # one bar for each time with the same answer
            if k == len(ok) or ok[k] != ok[a]:
                s.rect(left + a * st, y, (k - a) * st, h, "bar mint" if ok[a] else "ghost", rx=3); a = k
    for t in range(0, SECONDS + 1, 2):
        x = left + 2 * t * st
        s.line(x, bottom + 6, x, bottom + 11, "axis")
        s.text(min(max(x, 14), W - 20), bottom + 27, f"{t} s" if wide else str(t), "cap sm mute num")
    return s.svg()


def make():
    return figure("The check closes the gap", "Each line is one rollout of a good version. A full bar is a time with only good payments. A dashed box is a time in which some payments got no answer.",
                  lines(True), lines(False),
                  "Measured on the test Mac, one of three runs, ten payments each second. In all six rollouts with the check, 3 of 1,199 payments got no answer. The time begins when `kubectl apply` starts. The shop needs 3 seconds before it can answer.")


F7 = make() if (RUN / "client.txt").exists() else None
