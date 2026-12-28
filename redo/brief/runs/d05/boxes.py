"""boxes.py: write each box of the page (content/lessons/d05.json) as boxes.cmds, one command after the other. boxes.sh runs them."""
import json, pathlib, re
H = pathlib.Path(__file__).resolve().parent
L = json.loads((H.parents[2] / "content/lessons/d05.json").read_text())
print("\n\n".join(c for s in L["sections"] if "try" in s for c in s["try"]["code"]["src"].split("\n")))
