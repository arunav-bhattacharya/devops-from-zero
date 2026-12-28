"""The figure of lesson d16. Only one part has a figure, because the film shows the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 5 | The time limit counts the silence, not the full time | compare, on a line of time | the same limit with two servers: one says nothing, one sends a small piece each 5 seconds |
"""
from fig2 import Svg, figure

ALT = ("Two lines of time with a limit of 10 seconds. The first server sends nothing, so the script stops after 10 seconds. "
       "The second server sends one piece each 5 seconds, so the limit never ends, and the full answer comes after 30 seconds.")


def limits(wide):
    W, x0, k, H = (700, 40, 20, 210) if wide else (340, 24, 9.6, 236)      # k: units for one second
    s = Svg(W, H, ALT); a, b = 70, (H - 50)
    s.text(x0 - 12, a - 42, "A silent server", "lbl", "start")
    s.text(x0 - 12, b - 42, "A slow server" if not wide else "A slow server, one piece each 5 seconds", "lbl", "start")
    s.line(x0, a, x0 + 30 * k, a, "axis"); s.line(x0, b, x0 + 30 * k, b, "axis")
    s.rect(x0, a - 13, 10 * k, 26, "card peach", 4)
    s.card(x0 + 10 * k + 8, a - 17, 116 if wide else 108, 34, "stop at 10 s", "acc", "lbl sm")
    for i in range(6):
        s.rect(x0 + (5 * i + 5) * k - 12, b - 12, 24, 24, "card mint", 4)
        s.text(x0 + (5 * i + 5) * k, b + 32, f"{5 * i + 5} s", "cap sm mute")
    return s.svg()


LIMITS = figure("The time limit counts the silence, not the full time",
                "The same limit of 10 seconds, with two servers. The orange bar is the silence, and each green box is one piece of the answer.",
                limits(True), limits(False),
                "Two runs on the test Mac. The slow server needed 30 seconds, and the script got no error.")
