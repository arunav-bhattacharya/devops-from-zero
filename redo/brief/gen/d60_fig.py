"""The figure of lesson d60. Only one part has a figure, because the film shows the other pictures already:

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 5 | Two small proxies add little time to a call | bars | the reader compares numbers (question 1) |

The numbers: redo/brief/runs/d60/numbers.json, key "fig", from time-mac1.log.
"""
import json, pathlib
from fig2 import bars, figure

N = json.loads((pathlib.Path(__file__).resolve().parents[1] / "runs/d60/numbers.json").read_text())["fig"]
ROWS = [(a, v, f"{v:.2f}", c) for (a, v), c in zip(N["rows"], ("stone",) * 3 + ("peach",) * 3)]
COST = figure(N["title"], N["sub"], bars(ROWS, N["max"], N["alt"], 1), bars(ROWS, N["max"], N["alt"], 1, wide=False), N["note"])
