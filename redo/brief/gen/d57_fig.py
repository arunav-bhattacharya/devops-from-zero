"""The figure of lesson d57. Only one part has a figure, because the film shows the other waterfalls already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 5 | The wait and the write are two different things | chart (bars on one line of time) | the reader compares numbers: 8,603 ms of wait against 1.1 ms of write. The film shows one bar for both |

The numbers: redo/brief/runs/d57/page.log, the part "the own span".
"""
from fig2 import Svg, figure

TOTAL = 8671.4
ROWS = [("The full order", "8,671 ms", 0, 8671.4, "sky"), ("Price, seat, payment", "61 ms", 3.3, 60.6, "mint"),
        ("Wait for a connection", "8,603 ms", 64.0, 8603.3, "acc"), ("SET: the write", "1.1 ms", 8668.4, 1.1, "lilac")]
ALT = ("Four bars on one line of time of 8.7 seconds. The full order: 8,671 milliseconds. The calls to price, seat and payment at the start: 61 milliseconds. "
       "The wait for a connection: 8,603 milliseconds. The write to the store at the end: 1.1 milliseconds.")


def fall(wide):
    w, h = (700, 212) if wide else (340, 292)
    s = Svg(w, h, ALT); x0, full = (200, 400) if wide else (10, 316); y = 14
    for name, ms, a, d, hue in ROWS:
        x, b = x0 + a / TOTAL * full, max(4, d / TOTAL * full); x = min(x, x0 + full - b)
        if wide:
            s.text(8, y + 19, name, "lbl", "start"); s.rect(x, y, b, 28, "card " + hue, 3); s.text(692, y + 19, ms, "cap", "end"); y += 40
        else:
            s.text(10, y + 6, name, "lbl", "start"); s.text(328, y + 6, ms, "cap", "end"); s.rect(x, y + 14, b, 26, "card " + hue, 3); y += 62
    s.line(x0, y, x0 + full, y, "axis"); s.text(x0, y + 18, "0 s", "cap sm mute", "start"); s.text(x0 + full, y + 18, "8.7 s", "cap sm mute", "end")
    return s.svg()


FALL = figure("The wait and the write are two different things", "One slow order. The ticket service has its own span for the wait.", fall(True), fall(False),
              "Measured in the lab with the code of the task at the end of this page.")
