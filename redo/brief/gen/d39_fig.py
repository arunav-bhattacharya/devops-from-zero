"""The figures of lesson d39. The other parts have a table, or the film and the diagram show their picture already.

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 5 | Each pause is about two times as long, and it ends at five minutes | chart | seven measured numbers to compare |
| 7 | The helpers start before the app, and one of them stays | line of time | the order, and the time that each container runs |

The numbers of the chart come from brief/runs/d39/watch1.txt and watch2.txt (the time between Error and the next Running)."""
import pathlib, re
from fig2 import Svg, figure

RUNS = pathlib.Path(__file__).resolve().parents[1] / "runs/d39"


def pauses(name):
    out, stop = [], None
    for l in (RUNS / name).read_text().splitlines():
        m = re.match(r"\s*([\d.]+) s\s+reader\s+\d/1\s+(\w+)\s+(\d+)", l)
        if not m: continue
        if m[2] == "Error": stop = float(m[1])
        if m[2] == "Running" and stop is not None and int(m[3]) > 0: out.append(float(m[1]) - stop); stop = None
    return out


def chart(wide):
    v = [round(x) for x in pauses("watch2.txt")]
    assert len(v) == 7, v
    W, left, right, h = (700, 20, 680, 190) if wide else (340, 6, 334, 180)
    top, n = 34, 7
    base, st = top + h, (right - left) / n
    bw = st * .66
    s = Svg(W, base + 48, "Seven pauses, in seconds: " + ", ".join(map(str, v)) + ". Each one is about two times as long as the one before.")
    s.line(left, base, right, base, "axis")
    for i, x in enumerate(v):
        X, hh = left + i * st + (st - bw) / 2, max(3, h * x / 304)
        s.rect(X, base - hh, bw, hh, "bar acc" if i == 6 else "bar peach", rx=2)
        s.text(X + bw / 2, base - hh - 8, f"{x} s" if x else "at once" if wide else "0 s", "cap sm num")
        s.text(X + bw / 2, base + 18, str(i + 1), "cap sm num")
    s.text((left + right) / 2, base + 38, "Number of the new start", "cap sm mute")
    return s.svg()


F5 = figure("Each pause is about two times as long", "The height is the pause between a stop of the app and its next start. The last one is the maximum, five minutes.",
            chart(True), chart(False),
            "Measured on the test Mac, one Pod for 11 minutes. The settings behind it are 10, 20, 40, 80, 160 and 300 s. The kubelet looks only now and then, so the real pauses are some seconds longer.")


def helpers(wide):
    W, left, right = (700, 118, 676) if wide else (340, 82, 318)
    row, top, sec = 46, 34, (right - left) / 10
    s = Svg(W, top + 3 * row + 34, "A line of time in seconds. The init container get-book runs from 0 to 3. The sidecar visits starts at 4 and stays. The reader starts at 5 and stays.")
    c = "lbl" if wide else "lbl sm"
    for t in range(0, 11, 2):
        x = left + t * sec
        s.line(x, top - 6, x, top + 3 * row, "axis")
        s.text(x, top + 3 * row + 20, f"{t} s" if wide or t else "0", "cap sm mute num")
    for i, (name, a, b, hue, text) in enumerate((("get-book", 0, 3, "peach", "writes" if not wide else "writes the page"), ("visits", 4, 10, "lilac", "stays" if not wide else "reads the visits, and stays"), ("reader", 5, 10, "acc", "the app"))):
        y = top + i * row
        s.text(4 if not wide else 14, y + 25, name, c, "start")
        s.card(left + a * sec, y + 4, (b - a) * sec, 34, text, hue, "cap" if wide else "cap sm")
    return s.svg()


F7 = figure("One helper ends, and one helper stays", "Each bar is one container of the same Pod. It begins when the container starts. Only the bar of the init container has an end.",
            helpers(True), helpers(False),
            "Start times from one run on the test Mac, in full seconds. The init container has a wait of 3 s in its command, so that you can see it.")
