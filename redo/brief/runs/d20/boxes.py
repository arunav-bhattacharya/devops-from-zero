"""boxes.py FOLDER: run each box of the page (content/lessons/d20.json) in its order, then the task (task.cmds). FOLDER is a copy of labs/nailbox."""
import json, pathlib, sys
from run import run
H = pathlib.Path(__file__).resolve().parent
for i, s in enumerate(json.loads((H.parents[2] / "content/lessons/d20.json").read_text())["sections"], 1):
    print(f"\n## box {i}: {s['try']['title']}", flush=True); run(s["try"]["code"]["src"], sys.argv[1])
print("\n## the task", flush=True); run((H / "task.cmds").read_text(), sys.argv[1])
