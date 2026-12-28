"""The figure of lesson d71. Only one part has a figure, because the film shows the dots, the band and the counts already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 7 | On a Monday, the alarm can ring only from 7:00 to 22:00 | chart | the reader compares 24 usual numbers with 24 limits; the film shows only one hour of the night |

The numbers are the last table of redo/brief/runs/d71/extra.log (Monday 28 September, usual number and lower limit).
"""
from fig2 import Svg, figure

USUAL = [1, 1.5, 1, 1, 0.5, 3, 4.5, 13, 20.5, 20, 24, 22, 15.5, 16, 17, 16.5, 18.5, 13.5, 16.5, 15.5, 18, 13.5, 5, 4]
LIMIT = [-5, -4.5, -5, -5, -5.5, -3, -1.5, 7, 13, 14, 15, 10, 8, 4, 11, 6, 12.5, 6, 7.5, 9.5, 4.5, 7.5, -1, -2]
ALT = ("24 bars, one for each hour of a Monday. The height is the usual number of orders: about 1 in the night, 24 at ten in the morning. "
       "From 7:00 to 22:00, the lower part of each bar is marked: with so few orders, the alarm rings. In the other nine hours, no bar has such a part.")


def day(wide):
    W, H, left, step, bw = (700, 270, 44, 27, 19) if wide else (340, 262, 32, 12.6, 9)
    base, k = H - 58, (H - 100) / 24
    s = Svg(W, H, ALT)
    for v in (0, 10, 20):
        s.line(left - 4, base - v * k, W - 6, base - v * k, "axis")
        s.text(left - 9, base - v * k + 4, str(v), "cap sm mute", "end")
    for h, (u, l) in enumerate(zip(USUAL, LIMIT)):
        x = left + h * step
        s.rect(x, base - u * k, bw, u * k, "bar " + ("sky" if l > 0 else "stone"), rx=2)
        if l > 0:
            s.rect(x, base - l * k, bw, l * k, "bar peach", rx=2)
    for h in (0, 6, 12, 18):
        s.text(left + h * step + bw / 2 + (4 if not wide and h == 0 else 0), base + 18, f"{h:02}", "cap sm mute")
    w = 166 if wide else 92
    s.card(left + 2, 66 if wide else 78, w, 30, "No alarm at night" if wide else "Night", "acc")
    y = H - 14
    if wide:
        for x, hue, t in ((44, "peach", "so few orders: the alarm rings"), (290, "sky", "up to the usual number"), (500, "stone", "no alarm possible")):
            s.rect(x, y - 11, 13, 13, "bar " + hue, rx=2); s.text(x + 19, y, t, "cap sm", "start")
    else:
        for x, hue, t in ((14, "peach", "alarm"), (92, "sky", "usual number"), (212, "stone", "no alarm")):
            s.rect(x, y - 11, 13, 13, "bar " + hue, rx=2); s.text(x + 18, y, t, "cap sm", "start")
    return s.svg()


DAY = figure("On a Monday, the alarm can ring only from 7:00 to 22:00",
             "Orders in each hour of a Monday. The top of a bar is the usual number of the eight weeks before.",
             day(True), day(False),
             "python3 normal.py --show for each hour of 28 September, with no list of holidays.")
