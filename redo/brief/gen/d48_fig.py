"""The figure of lesson d48. The other parts have a table, or the film and the diagram show their picture already.

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 8 | Only two of the six changes took money from the customers, and each time production had something that the test did not have | anatomy (a grid) | the film shows each change alone, never all of them side by side |

The digests and the results: brief/runs/d48/film.log."""
from fig2 import Svg, figure
from d48_values import V

A, B, N = V["A4"], V["B4"], V["N4"]
ROWS = [("Monday: build and test", "Monday", (A, "lilac", "18"), None),
        ("Thursday: the tag 1.4.2", "Thursday, tag", (A, "lilac", "18"), (B, "acc", "20")),
        ("The digest of the test", "Tested digest", (A, "lilac", "18"), (A, "lilac", "18")),
        ("1.4.3 goes into the test", "1.4.3 in test", (N, "mint", "18"), (A, "lilac", "18")),
        ("Promotion with no setting", "No setting", (N, "mint", "18"), (N, "mint", "20", "no setting")),
        ("The way back", "Way back", (N, "mint", "18"), (A, "lilac", "18")),
        ("Number and setting", "With setting", (N, "mint", "18"), (N, "mint", "18"))]
LABEL = "Seven rows, one for each change. In each row the image in test and in production, by the first four characters of its digest, and the price that Henry pays with his voucher."


def draw(wide):
    W, x0, w, gap = (700, 215, 230, 12) if wide else (340, 122, 100, 8)
    s = Svg(W, 34 + 40 * len(ROWS), LABEL)
    for k, h in enumerate(("Test", "Production")): s.text(x0 + w / 2 + k * (w + gap), 18, h, "lbl")
    for i, (long, small, *cells) in enumerate(ROWS):
        y = 30 + i * 40
        s.text(8, y + 21, long if wide else small, "cap" if wide else "cap sm", "start")
        for k, c in enumerate(cells):
            x = x0 + k * (w + gap)
            if c: s.card(x, y, w, 32, (f"{c[0]}: {c[2]}, {c[3]}" if len(c) > 3 else f"{c[0]}: {c[2]} euros") if wide else f"{c[0]}: {c[2]}", c[1], "lbl" if wide else "lbl sm")
            else: s.text(x + w / 2, y + 21, "older version" if wide else "older", "cap sm mute")
    return s.svg()


F8 = figure("Production was wrong two times, for two different reasons", "Each row is one change. A card shows the first four characters of the digest, and the price of the book with a voucher.", draw(True), draw(False),
            "From one run of the lab. On Thursday the content was different. At the promotion with no setting, the content was equal and the setting was missing.") if "?" not in A + B + N else None
