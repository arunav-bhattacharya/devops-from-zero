#!/usr/bin/env python3
"""boxes.py: writes boxes.cmds, each box of the page, the lab and the drill, in their order, with the edits of the reader (EDIT, LOCK: see run.sh)."""
import json, pathlib
H = pathlib.Path(__file__).resolve().parent; L = json.loads((H.parents[2] / "content/lessons/d37.json").read_text()); out = []
wait = lambda c: ["sleep 5; " + x if x == "./inbox.sh" else x for x in c]
for i, s in enumerate(L["sections"], 1):
    c = wait(s["try"]["code"]["src"].split("\n"))
    if i == 1: c = c[1:]                                       # run.sh has done ./setup.sh
    if i == 4: c = ["EDIT port-on", *c, "EDIT port-off"]
    if i == 5: c = ["EDIT repair", *c]
    if i == 6: c = ["LOCK", c[2], "EDIT mode", "EDIT diff", *c[3:], "sleep 5; ./inbox.sh"]      # copy.sh installs ansible-lint
    out += [f"## box {i}: {s['try']['title']}", *c]
run = L["lab"]["run"].split("\n")
out += ["## the lab", "EDIT group-10", *run, "EDIT play-15", *run, "EDIT play-off", *run, "grep -rn mail_timeout ."]
out += ["## the drill: the answer is the finished task of the role", "head -8 roles/mail/tasks/main.yml", "## step 22", "./setup.sh down"]
(H / "boxes.cmds").write_text("\n".join(out) + "\n")
