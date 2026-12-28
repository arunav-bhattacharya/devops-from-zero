"""boxes.py: writes boxes.cmds from the page, so that the test runs exactly the commands of the boxes. Then: session.py boxes.cmds"""
import json, pathlib
H = pathlib.Path(__file__).resolve().parent
L = json.loads((H.parents[2] / "content/lessons/d14.json").read_text())
(H / "boxes.cmds").write_text("\n".join(f"## box {i}: {s['try']['title']}\n{s['try']['code']['src']}\n" for i, s in enumerate(L["sections"], 1)))
