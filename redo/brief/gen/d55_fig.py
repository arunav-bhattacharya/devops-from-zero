"""The figure of lesson d55. Only one part has a figure, because the film and the diagram show the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 7 | A line is safe only on the disk of the store | flow | one line goes through four places, and each place has its own way to lose it |
"""
from fig2 import Svg, figure

ALT = ("One line goes through four places. The shop: a line that it did not write is lost. Docker: it holds lines in memory, and they are lost when the container goes away. "
       "Fluent Bit: it holds lines in memory, and they are lost when it starts again. Elasticsearch: the line is on the disk and stays.")
ROWS = [("Shop", "writes the line", "the program", "stops first", "sky"), ("Docker", "has it in memory", "the container", "goes away", "stone"),
        ("Fluent Bit", "has it in memory", "Fluent Bit", "starts again", "mint"), ("Elasticsearch", "has it on its disk", "somebody", "deletes the index", "acc")]


def places(wide):
    if wide:
        s = Svg(700, 214, ALT); w, gap, x = 154, 24, 6
        s.text(8, 14, "The way of the line", "cap sm mute", "start")
        for i, (a, b, c, d, hue) in enumerate(ROWS):
            s.card(x, 24, w, 58, a, hue, sub=b)
            if i < 3: s.line(x + w + 4, 53, x + w + gap - 4, 53, "ln", True)
            s.line(x + w / 2, 88, x + w / 2, 128, "ln-b", True)
            s.rect(x, 134, w, 56, "card peach"); s.text(x + w / 2, 157, c, "cap sm"); s.text(x + w / 2, 176, d, "cap sm")
            x += w + gap
        s.text(8, 110, "Lost when", "cap sm mute", "start")
        return s.svg()
    s = Svg(340, 356, ALT); y = 20
    s.text(8, 12, "The way of the line", "cap sm mute", "start"); s.text(212, 12, "Lost when", "cap sm mute", "start")
    for i, (a, b, c, d, hue) in enumerate(ROWS):
        s.card(6, y, 158, 58, a, hue, "lbl", sub=b)
        s.line(169, y + 29, 194, y + 29, "ln-b", True)
        s.rect(200, y, 134, 58, "card peach"); s.text(267, y + 25, c, "cap sm"); s.text(267, y + 44, d, "cap sm")
        if i < 3: s.line(85, y + 63, 85, y + 79, "ln", True)
        y += 84
    return s.svg()


PLACES = figure("A line is safe only on the disk of the store",
                "One line on its way from the shop to the disk of the store, and what makes it go away at each place.",
                places(True), places(False),
                "We tried the cases of Docker and of Fluent Bit in the lab, and the lines were lost. Fluent Bit can also write its lines to a disk.")
