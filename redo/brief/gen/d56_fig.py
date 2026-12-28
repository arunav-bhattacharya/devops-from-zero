"""The figure of lesson d56. Only one part has a figure, because the film and the diagram show the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 5 | A quiet Pod loses nothing, a loud Pod loses most of its lines | bars (chart) | three runs with two Pods: the reader compares numbers |
"""
from fig2 import Svg, figure

ROWS = [("Quiet Pod, store closed", 300, 300, "mint"), ("Loud Pod, store open", 48205, 60000, "stone"), ("Loud Pod, store closed", 15066, 60000, "acc")]
ALT = "The share of the lines that came into the store after it was closed for about 75 seconds. " + " ".join(f"{a}: {b:,} of {c:,}." for a, b, c, _ in ROWS)


def bars(wide):
    s = Svg(700, 144, ALT) if wide else Svg(340, 196, ALT)
    y = 16
    for i, (name, got, all_, hue) in enumerate(ROWS):
        share, text = got / all_, f"{got:,} of {all_:,}"
        if wide:
            x, w = 236, 300
            s.text(48, y + 19, name, "cap sm", "start"); s.rect(x, y, w, 28, "card ghost"); s.rect(x, y, max(w * share, 6), 28, "card " + hue)
            s.text(x + w + 12, y + 19, text, "cap sm", "start"); y += 42
        else:
            x, w = 8, 322
            s.text(x, y, name, "cap sm", "start"); s.text(x + w, y, text, "cap sm", "end"); s.rect(x, y + 9, w, 24, "card ghost"); s.rect(x, y + 9, max(w * share, 6), 24, "card " + hue); y += 62
    return s.svg()


LOST = figure("With a closed store, a quiet Pod loses nothing, and a loud Pod loses most of its lines",
              "The lines that came into the store. Closed means: for the 75 seconds in which the Pods wrote.",
              bars(True), bars(False),
              "The middle one of three runs. Loud Pod: 46,779 to 55,648 lines with an open store, and 8,456 to 18,966 with a closed one.")
