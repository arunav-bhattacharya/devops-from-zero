"""boxes.py: writes each box of the page (content/lessons/d19.json) in its order to standard output, as a list of commands for run.py."""
import json, pathlib
L = json.loads((pathlib.Path(__file__).resolve().parents[3] / "content/lessons/d19.json").read_text())
for i, s in enumerate(L["sections"], 1): print(f"## box {i}: {s['try']['title']}\n{s['try']['code']['src']}")
