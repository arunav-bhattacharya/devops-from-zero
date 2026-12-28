"""The figure of lesson d64.

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 2 | A new password does not close an open session | flow | question 5: three sign-ins go through the same two moments, and each one ends at a different place |

The other parts have no figure: the film and the lesson diagram show the history, the Secret, the role, the Pod and the policy, and tables have the rules.
The film says only one sentence about the open session. The run is brief/runs/d64/film1.log, headings G and H.
"""
from fig2 import Svg, figure

LABEL = "Three rows on one line of time with two moments: first the new password, then the end of the open sessions. An open session goes on after the first moment and ends at the second one. A sign-in with the old password works only before the first moment. A sign-in with the new password works after it."


def draw(wide):
    W = 700 if wide else 340; x0, x1 = (178, 690) if wide else (12, 328); a = x0 + (x1 - x0) * .36; b = x0 + (x1 - x0) * .7
    row, top = (56, 46) if wide else (80, 62); s = Svg(W, top + 3 * row + 4, LABEL)
    s.text(a, 20, "1. New password", "cap"); s.text(b if wide else x1 - 74, 20 if wide else 38, "2. Sessions ended", "cap")
    R = [("Open session", [(x0, b - 3, "goes on", "acc"), (b + 3, x1, "ended", "stone")]), ("Old password", [(x0, a - 3, "works", "peach"), (a + 3, x1, "refused", "stone")]), ("New password", [(a + 3, x1, "works", "mint")])]
    last = 0
    for i, (name, parts) in enumerate(R):
        y = top + i * row + (0 if wide else 20)
        if wide: s.text(10, y + 23, name, "lbl", "start")
        else: s.text(12, y - 8, name, "lbl", "start")
        for m, frm in ((a, 28 if not i else last), (b, (28 if wide else 46) if not i else last)): s.line(m, frm, m, y - 1, "ln-r")
        for p, q, t, hue in parts: s.card(p, y, q - p, 36, t, hue)
        last = y + 37
    return s.svg()


F2 = figure("A new password does not close an open session", "Time goes from the left to the right. The two dashed lines are the two actions of the script set-password.sh.",
            draw(True), draw(False), "Tested with PostgreSQL 18. The open session got the answer of its next question after action 1, and action 2 ended it.")
if __name__ == "__main__": print("ok")
