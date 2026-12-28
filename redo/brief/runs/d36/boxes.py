#!/usr/bin/env python3
"""boxes.py: writes boxes.cmds, each box of the page and the lab, in their order, with the lines that a reader types into a file (the new task of box 7, the repair in the lab)."""
import json, pathlib
H = pathlib.Path(__file__).resolve().parent; L = json.loads((H.parents[2] / "content/lessons/d36.json").read_text()); out = []
for i, s in enumerate(L["sections"], 1):
    c = s["try"]["code"]["src"].split("\n")
    if i == 1: c = c[1:]                       # run.sh has done ./setup.sh
    if i == 4: c = [c[0], c[0], c[1], c[2], c[2], c[3]]
    if i == 7: c = [c[0], "python3 " + "../task.py", *c[1:]]
    out += [f"## box {i}: {s['try']['title']}", *c]
out += ["## the lab", *L["lab"]["run"].split("\n"), "ansible-playbook broken.yml", "sed -i.bak 's/name: payment$/name: payments/' broken.yml", "ansible-playbook broken.yml", "./pay.sh 3",
        "ansible web3 -b -m ansible.builtin.service -a 'name=payments state=restarted'", "./pay.sh 3",
        "## the drill", "python3 ../drill.py", "ansible-playbook drill.yml", 
        "## serial: 1, and a task that fails: the other servers keep their state", "sed 's/^  hosts: web$/  hosts: web\\n  serial: 1/; s/name: payments$/name: payment/' payments.yml > serial.yml", "ansible-playbook serial.yml"]
(H / "boxes.cmds").write_text("\n".join(out) + "\n")
W = pathlib.Path(__import__("sys").argv[1])
(W / "task.py").write_text('''p="payments.yml"; s=open(p).read(); b=s.index("    - name: The service runs")
open(p,"w").write(s[:b]+"    - name: The old certificate is gone\\n      ansible.builtin.file:\\n        path: /etc/parcelpost/old-bank-ca.crt\\n        state: absent\\n\\n"+s[b:])''')
(W / "drill.py").write_text("open('drill.yml','w').write(" + repr(L["drill"]["answer"]["src"]) + "+'\\n')")
