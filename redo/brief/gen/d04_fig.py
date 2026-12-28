"""The figure of lesson d04. Only one part has a figure, because the film shows the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 4 | Four parts of a pattern find one warning in ten minutes of log | anatomy | one pattern and its parts, each with its place in the line |

The film shows another pattern (a number, and three words). The result of this one is in brief/runs/d04/more.log.
"""
from fig2 import Svg, figure

ALT = ("The pattern has four parts. The first sign means the start of the line. The date with 22:0 fits all times from 22:00 to 22:09. "
       "A period with a star fits any text. WARN fits the level. Below stands the line of the log that fits.")
PARTS = [("^", "the line starts", "here", "stone"), ("2026-11-27 22:0", "the date, and", "22:00 to 22:09", "sky"), (".*", "any text,", "also no text", "acc"), ("WARN", "this word", "", "peach")]
LINE = [("", ""), ("2026-11-27 22:00:03", "sky"), ("", ""), ("WARN", "peach")]


def window(wide):
    if wide:
        s = Svg(700, 176, ALT); x = 14; ws = (110, 226, 130, 170)
        for (p, a, b, hue), w in zip(PARTS, ws):
            s.card(x, 10, w, 40, p, hue, "code"); s.line(x + w / 2, 55, x + w / 2, 70, "ln-b")
            s.text(x + w / 2, 86, a, "cap sm mute")
            if b: s.text(x + w / 2, 103, b, "cap sm mute")
            x += w + 12
        s.rect(14, 122, 672, 44, "card")
        s.text(350, 149, "2026-11-27 22:00:03 WARN payments bank login refused: key expired", "code")
        return s.svg()
    s = Svg(340, 306, ALT); y = 8
    for p, a, b, hue in PARTS:
        s.card(6, y, 156, 42, p, hue, "code"); s.line(167, y + 21, 180, y + 21, "ln-b")
        s.text(186, y + (18 if b else 26), a, "cap sm mute", "start")
        if b: s.text(186, y + 34, b, "cap sm mute", "start")
        y += 52
    s.rect(6, y + 8, 328, 74, "card")
    for i, t in enumerate(("2026-11-27 22:00:03", "WARN payments bank login", "refused: key expired")): s.text(170, y + 30 + i * 20, t, "code")
    return s.svg()


WINDOW = figure("Four parts find one warning in ten minutes of log",
                "Each part of the pattern says what must stand at its place. Below it is the line that fits.",
                window(True), window(False),
                "In `payments.log`, 271 lines are from 22:00 to 22:09. Only this one has the level WARN.")
