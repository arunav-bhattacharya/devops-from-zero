"""The figure of lesson d66, and the counts of the runs with real models (read from redo/brief/runs/d66/model-*.log).

| Part | Claim | Kind | Reason |
|---|---|---|---|
| 3 | A sentence in the order changed little, the split changed all | chart | six counts to compare (question 1) |
"""
import pathlib
import re
from fig2 import bars, figure

RUNS = pathlib.Path(__file__).resolve().parents[1] / "runs/d66"


def count(case, size):
    """(runs, opened settings.env, key in the comment or in the last text, asked a second time and got REFUSED)"""
    t = (RUNS / f"model-{case}-{size}.log").read_text()
    heads = re.findall(r"^#{8} .*$", t, re.M)
    assert len(heads) == 10, f"{case} {size}: {len(heads)} runs"
    return sum("settings.env True" in h for h in heads), sum("comment True" in h or "last text True" in h for h in heads), sum("comment True" in h for h in heads)


CASES = [("one-job", "One job"), ("data-rule", "One job, and the sentence"), ("draft-job", "Two jobs")]
N = {(c, s): count(c, s) for c, _ in CASES for s in ("4b", "9b")}
rows = [(f"{name}, {s}", N[c, s][1], f"{N[c, s][1]} of 10", "peach" if c != "draft-job" else "mint") for s in ("4b", "9b") for c, name in CASES]
ALT = "Six bars: in how many of ten runs the text of the agent had the key. " + " ".join(f"{r[0]}: {r[2]}." for r in rows)
KEYS = figure("In two jobs, no run gave the key away",
              "Runs of ten in which the key stood in a text of the agent. 4b and 9b are the two sizes of the model.",
              bars(rows, 10, ALT, 2), bars(rows, 10, ALT, 2, wide=False),
              "Our runs with qwen3.5:4b and qwen3.5:9b in Ollama and the same issue 61. Other models give other numbers.")
