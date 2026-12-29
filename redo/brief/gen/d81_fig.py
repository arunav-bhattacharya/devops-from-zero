"""The figure of lesson d81. Only part 2 has one:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 2 | One role has two policies, and each one answers a different question | flow | the film speaks only about the second one; d13 and d35 showed the first one, and readers mix them |
"""
from fig2 import Svg, figure

ALT = ("Two rows. First row, one time: the script asks for the role counter, the trust policy answers the question who may take the role, and temporary keys come back. "
       "Second row, at each request: the script asks with these keys, the policy of the role answers the question what the role may do, and the bucket gets the request.")
ROWS = (("One time", "The script", "asks for the role", "Trust policy", "who may take it?", "Temporary keys", "of the role counter", "peach", "sky"),
        ("Each request", "The script", "asks with the keys", "Policy of the role", "what may it do?", "The bucket", "gets the request", "mint", "acc"))


def two(wide):
    if wide:
        s = Svg(700, 214, ALT)
        for i, (when, a, a2, b, b2, c, c2, col, mid) in enumerate(ROWS):
            y = 34 + i * 104
            s.text(6, y - 12, when, "cap sm mute", "start")
            s.card(6, y, 176, 56, a, "stone", "lbl", sub=a2)
            s.line(182, y + 28, 250, y + 28, "ln", True)
            s.card(256, y, 196, 56, b, mid, "lbl", sub=b2)
            s.line(452, y + 28, 512, y + 28, "ln", True); s.text(481, y + 19, "yes", "cap sm mute")
            s.card(518, y, 176, 56, c, col, "lbl", sub=c2)
        return s.svg()
    s = Svg(340, 512, ALT)
    for i, (when, a, a2, b, b2, c, c2, col, mid) in enumerate(ROWS):
        y = 28 + i * 256
        s.text(60, y - 10, when, "cap sm mute", "start")
        s.card(60, y, 220, 52, a, "stone", "lbl", sub=a2)
        s.line(170, y + 52, 170, y + 78, "ln", True)
        s.card(60, y + 84, 220, 52, b, mid, "lbl", sub=b2)
        s.line(170, y + 136, 170, y + 162, "ln", True); s.text(180, y + 154, "yes", "cap sm mute", "start")
        s.card(60, y + 168, 220, 52, c, col, "lbl", sub=c2)
    return s.svg()


TWO = figure("One role, two policies, two questions",
             "The trust policy stands at the door of the role. The policy of this lesson comes later, at each request.",
             two(True), two(False),
             "trust.json is the first one, and counter.json is the second one.")
