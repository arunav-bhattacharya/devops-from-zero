"""The figure of lesson d72. Only one part has a figure, because the film and the diagram show the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 5 | The middle does not show the slowest answer | chart | 180 real times on one scale: three groups, the middle and the end of each |
"""
import json, pathlib, statistics
from fig2 import Svg, figure
REC = pathlib.Path(__file__).resolve().parents[3] / "labs/shoehouse/recorded"
ROWS = [("old.txt", "old", "sky"), ("new.txt", "new", "peach"), ("warm-short.txt", "warm-short", "mint")]
T = {k: sorted(r["last"] for r in json.loads((REC / f"{k}.json").read_text())["results"]) for _, k, _ in ROWS}
ALT = "The times of 180 answers, 60 for each instruction, on one line from 0 to 20 seconds. " + " ".join(
    f"{n}: middle {statistics.median(T[k]):.1f} seconds, slowest {T[k][-1]:.1f} seconds." for n, k, _ in ROWS)


def dots(wide):
    w, left, right = (700, 16, 684) if wide else (340, 16, 324)
    row, top, high = 92, 8, 56
    s = Svg(w, top + 3 * row + 26, ALT); step = (right - left) / 20
    for i, (name, k, hue) in enumerate(ROWS):
        y = top + i * row; m = statistics.median(T[k]); base = y + 24 + high
        s.text(left, y + 14, name if wide else k, "code", "start")
        s.text(right, y + 14, f"middle {m:.1f} s, slowest {T[k][-1]:.1f} s", "cap sm", "end")
        s.line(left, base, right, base, "axis")
        count = [sum(int(t) == q for t in T[k]) for q in range(20)]
        for q, c in enumerate(count):
            if c:
                h = max(4, high * c / 60)
                s.rect(left + q * step + 1.5, base - h, step - 3, h, "bar " + ("acc" if (k, q) == ("new", 19) else hue), 2)
    y = top + 3 * row + 14
    for t in (0, 5, 10, 15, 20):
        s.text(min(max(left + t * step, left + 12), right - 18), y, f"{t} s", "cap sm mute")
    return s.svg()


SPREAD = figure("The middle does not show the slowest answer",
                "60 answers for each instruction. Each column is one second, and its height is the number of answers that needed this time.",
                dots(True), dots(False),
                "Our recorded runs, 28 December 2026: qwen3.5:2b-q4_K_M, MacBook with Apple M2 Max. Other programs ran at the same time.")
