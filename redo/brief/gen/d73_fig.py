"""The figure of lesson d73.

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 2 | The average keeps the good minute under its line | bars, two charts on one clock | the reader needs all minutes from 18:00 to 18:24 on one scale; the film shows only seven lines of the terminal |

The numbers come from labs/first-thirty/payments-1.csv (redo/brief/runs/d73/evenings.log).
"""
import csv, pathlib
from fig2 import Svg, figure
LAB = pathlib.Path(__file__).resolve().parents[3] / "labs/first-thirty"


def count(name):
    """minute -> (failed payments, share of the last five minutes)"""
    bad, n = {}, {}
    for r in csv.DictReader(open(LAB / name)):
        m = r["time"][:5]; n[m] = n.get(m, 0) + 1; bad[m] = bad.get(m, 0) + (r["result"] == "failed")
    ms = sorted(n); out = {}
    for i, m in enumerate(ms):
        five = ms[max(0, i - 4):i + 1]; out[m] = (bad[m], n[m], 100 * sum(bad[x] for x in five) / sum(n[x] for x in five))
    return out


def chart(wide):
    C = count("payments-1.csv"); ms = [m for m in sorted(C) if "18:00" <= m <= "18:24"]
    W, left, H = (700, 52, 92) if wide else (340, 38, 84); step = (W - left - 10) / len(ms)
    low = min(v[2] for m, v in C.items() if m >= "18:07" and m <= "18:24")
    say = f"Two charts on the same clock, from 18:00 to 18:24. The upper one counts each minute alone: all payments fail from 18:02, and at 18:18 one bar is almost gone. The lower one counts five minutes together: after 18:07 it never falls below {low:.0f} percent."
    s = Svg(W, 2 * H + 116, say)
    for k, (title, f) in enumerate([("Each minute alone", lambda v: 100 * v[0] / v[1]), ("Five minutes together (the graph)", lambda v: v[2])]):
        y0 = 26 + k * (H + 40) + H
        s.text(left, y0 - H - 8, title, "lbl", "start")
        s.text(left - 6, y0 - H + 10, "100 %" if wide else "100", "cap sm mute", "end"); s.text(left - 6, y0, "0", "cap sm mute", "end")
        s.line(left, y0, W - 10, y0, "axis")
        for i, m in enumerate(ms):
            h = H * f(C[m]) / 100; x = left + i * step + 1
            if k == 0 and h < H - .5: s.rect(x, y0 - H, step - 2, H - h, "bar mint", rx=2)
            if h > 0.5: s.rect(x, y0 - h, step - 2, h, "bar acc" if k == 1 and m == "18:18" else "bar peach" if k == 0 else "bar lilac", rx=2)
    y0 = 26 + 2 * H + 40
    for i, m in enumerate(ms):
        if m in (("18:00", "18:06", "18:12", "18:18", "18:24") if wide else ("18:02", "18:10", "18:18")): s.text(min(left + (i + .5) * step, W - 24), y0 + 18, m, "cap sm mute")
    share = f"{C['18:18'][2]:.0f}"
    s.text(left, y0 + 40, f"Above, 18:18 is green: paid. Below, the marked bar is 18:18: {share} percent." if wide else f"Marked: 18:18, {share} % failed", "cap" if wide else "cap sm", "start")
    return s.svg()


def make():
    return figure("One good minute is almost gone in the average",
                  "The share of failed payments on Monday, 18:00 to 18:24. The upper chart counts each minute alone, the lower one five minutes together.",
                  chart(True), chart(False), "A run of the practice shop with ten payments in each minute.")
