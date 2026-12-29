"""The figures of lesson d77. The numbers come from redo/brief/runs/d77/numbers.json (made by values.py from the logs).

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 4 | Polite guests hide the problem, and guests at a rate show it | bars | the reader compares waits of the same shop on one scale (question 1). The film shows only one of the two at a time |
| 7 | Less time with a line moves the wall | compare as two bars of one guest | the same thing in two versions (question 3) |

The other parts have no figure: the film and the diagram show the picture, or a table has the facts.
"""
import json, pathlib
from fig2 import Svg, bars, figure
N = json.loads((pathlib.Path(__file__).resolve().parents[1] / "runs/d77/numbers.json").read_text())

B = [("10 polite guests", float(N["POLP"]), N["POLP"] + " s", "mint"), ("33 in each second", float(N["P33S"]), N["P33S"] + " s", "stone")]
T = float(N["P33S"]); SAY = f"Two bars, p95 of the same shop. Ten polite guests: {N['POLP']} seconds. 33 new guests in each second: {N['P33S']} seconds."
F4 = figure("Polite guests hide the queue", "p95 of the same shop, in seconds. Both tests ran for 30 seconds. A shorter bar is better.",
            bars(B, T, SAY, 1, True), bars(B, T, SAY, 1, False), "Measured in the lab with version 1 of the shop.")


def one(wide):
    w, h = (700, 254) if wide else (340, 268)
    s = Svg(w, h, "The time of one guest, two times. Version 1: the guest keeps a line for all 0.2 seconds, also while the shop waits for the hall. Version 2: the guest has a line only for the two short writes.")
    x, full = (20, 660) if wide else (10, 320); a = 26 if wide else 20
    for y, name, keep in ((30, "Version 1: a line for the full time", True), (156 if wide else 154, "Version 2: a line for two short writes", False)):
        s.text(x, y, name, "lbl", "start")
        s.rect(x, y + 12, a, 32, "card sky", 3); s.card(x + a, y + 12, full - 2 * a, 32, "wait for the hall, 0.2 s", "stone", "cap"); s.rect(x + full - a, y + 12, a, 32, "card sky", 3)
        if keep: s.rect(x, y + 54, full, 14, "card acc", 3); s.text(x, y + 88, "it has a line", "cap", "start")
        else: s.rect(x, y + 54, a, 14, "card mint", 3); s.rect(x + full - a, y + 54, a, 14, "card mint", 3); s.text(x, y + 88, "it has a line", "cap", "start"); s.text(x + full, y + 88, "and here", "cap", "end")
    return s.svg()


F7 = figure("The wait for the hall needs no line", "One guest, from left to right. Below: when this guest has a line to the database.", one(True), one(False),
            "The two writes are drawn wider than they are: the full order needs 206 ms, and 200 of them are the wait.")
