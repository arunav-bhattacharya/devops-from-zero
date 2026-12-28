"""The figure of lesson d65. Only one part has a figure, because the film and the diagram show the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 1 | The number after the slash decides how many computers can come in | anatomy | one value and its parts: 32 bits, fixed or free |
"""
from fig2 import Svg, figure

ROWS = [("0.0.0.0/0", 0, "4,294,967,296"), ("10.0.0.0/16", 16, "65,536"), ("203.0.113.25/32", 32, "1")]
ALT = ("Three sources of a firewall rule, each as 32 small squares, one for each bit. A slash 0 fixes no bit, so 4,294,967,296 addresses fit. "
       "A slash 16 fixes 16 bits, so 65,536 addresses fit. A slash 32 fixes all bits, so 1 address fits.")


def bits(wide):
    s = Svg(700 if wide else 340, 176 if wide else 300, ALT)
    cell, gap, y = (10, 1.6, 34) if wide else (8, 1.5, 34)
    x0 = 160 if wide else 14
    s.text(x0 if wide else 14, 16, "32 bits: violet = fixed, grey = free" if wide else "32 bits: violet = fixed", "cap sm mute", "start")
    if wide:
        s.text(623, 16, "addresses that fit", "cap sm mute")
    for src, fixed, n in ROWS:
        yy = y if wide else y + 14
        s.text(14, y + 19 if wide else y + 4, src, "code", "start")
        for i in range(32):
            x = x0 + i * (cell + gap) + (i // 8) * (5 if wide else 2)
            s.rect(x, yy + (4 if wide else 0), cell, 22, "bar lilac" if i < fixed else "bar stone", 2)
        if wide:
            s.card(556, y - 2, 134, 34, n, "acc" if fixed == 32 else "")
        else:
            s.card(14, yy + 30, 134, 30, n, "acc" if fixed == 32 else "")
            s.text(156, yy + 49, "address" if fixed == 32 else "addresses", "cap sm mute", "start")
        y += 46 if wide else 88
    return s.svg()


SLASH = figure("The number after the slash decides how many can come in",
               "Three sources of a firewall rule. An address has 32 bits, and the number says how many of them are fixed.",
               bits(True), bits(False),
               "The number of addresses is 2 to the power of the free bits. We counted them with the module ipaddress of Python.")
