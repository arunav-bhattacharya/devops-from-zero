"""temp.py: the old instruction with temperature 1 (the default of this model) and 0. The 20 cases, three times each, judged with the repaired cases."""
import json, pathlib, sys, urllib.request
L = pathlib.Path(__file__).resolve().parents[4] / "labs/shoehouse"; sys.path.insert(0, str(L)); import measure
from helper import MODEL, URL
C = json.loads((L / "cases-repaired.json").read_text()); S = "Rules of the shoe shop Shoehouse:\n" + (L / "rules.txt").read_text() + "\n" + (L / "old.txt").read_text()
def ask(q, t):
    b = {"model": MODEL, "stream": False, "think": False, "options": {"temperature": t, "num_predict": 800}, "messages": [{"role": "system", "content": S}, {"role": "user", "content": q}]}
    return json.load(urllib.request.urlopen(urllib.request.Request(URL + "/api/chat", json.dumps(b).encode())))["message"]["content"]
for t in (1, 0):
    runs = [[ask(c["question"], t) for c in C] for _ in range(3)]
    print("temperature", t, "right of 20:", [sum(not measure.judge(c, a) for c, a in zip(C, r)) for r in runs], "questions with the same answer three times:", sum(len({r[i] for r in runs}) == 1 for i in range(20)))
    for i, c in enumerate(C):
        if measure.judge(c, runs[0][i]): print("  wrong in run 1:", c["question"], "|", runs[0][i][:160])
