"""The figure of lesson d25. Only one part has a figure, because the film and the diagram show the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 2 | The new order makes the first answer quick, not the full run | chart, bars on one line of time | the reader compares the first answer and the end of three orders |

The numbers are the example of the film: image 14, tests 10, style 1. The sums are done here, so they cannot differ from the bars.
"""
from fig2 import Svg, figure

IMAGE, TESTS, STYLE = 14, 10, 1
OLD = [("image", 0, IMAGE, "stone"), ("tests", IMAGE, TESTS, "sky"), ("style", IMAGE + TESTS, STYLE, "acc")]
TURN = [("style", 0, STYLE, "mint"), ("tests", STYLE, TESTS, "sky"), ("image", STYLE + TESTS, IMAGE, "stone")]
SPLIT = [("style", 0, STYLE, "mint"), ("tests", 0, TESTS, "sky"), ("image", max(STYLE, TESTS), IMAGE, "stone")]
FULL = max(a + n for _, a, n, _ in SPLIT)
assert (FULL, IMAGE + TESTS + STYLE) == (24, 25)
ROWS = [("One job, the image first", OLD, 25, 25), ("One job, the style first", TURN, 1, 25), ("Three jobs, the image waits", SPLIT, 1, FULL)]
ALT = ("Three lines of time in minutes. One job with the image first: the style check answers at 25. One job with the style check first: it answers at 1, and "
       "the end is at 25. Three jobs: the style check answers at 1, the tests start at the same time, and the end is at 24.")


def chart(wide):
    W = 700 if wide else 340
    left, span, row = (12, 676, 98) if wide else (8, 322, 116)
    s = Svg(W, row * 3 + 6, ALT); k = span / 25
    for i, (name, parts, first, end) in enumerate(ROWS):
        y = i * row
        s.text(left, y + 18, name, "lbl", "start")
        says = f"first answer: {first} min, all done: {end} min"
        s.text(W - left if wide else left, y + 18 if wide else y + 36, says, "cap sm mute", "end" if wide else "start")
        y += 28 if wide else 46
        for what, a, n, hue in parts:
            low = 28 if parts is SPLIT and what == "tests" else 0
            s.rect(left + a * k, y + low, n * k - 2, 24, "bar " + hue, rx=3)
            if what != "style":
                s.text(left + a * k + (n * k - 2) / 2, y + low + 17, f"{what} {n}", "cap sm")
    return s.svg()


TIMEFIG = figure("The new order makes the first answer quick, not the full run",
                 "Three ways to do the same checks. The small bar is the style check, which needs one minute.",
                 chart(True), chart(False),
                 "Example numbers of the Bookshop, in minutes: image 14, tests 10, style 1. The start of a machine is not in them.")
