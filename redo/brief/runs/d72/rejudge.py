"""rejudge.py NAME: judges the saved answers (NAME-old.json ...) with cases.json and cases-repaired.json"""
import json, pathlib, sys
H = pathlib.Path(__file__).resolve().parent; L = H.parents[3] / "labs/shoehouse"; sys.path.insert(0, str(L)); import measure
C = [json.loads((L / f).read_text()) for f in ("cases.json", "cases-repaired.json")]
for f in ("old", "new", "warm-short"):
    p = H / f"{sys.argv[1]}-{f}.json"
    if not p.exists(): continue
    r = json.loads(p.read_text())["results"]
    for k in range(3):
        rr = r[20 * k:20 * k + 20]; a, b = ([measure.judge(x, y["answer"]) for x, y in zip(c, rr)] for c in C)
        print(f, "run", k + 1, "first list", 20 - sum(map(bool, a)), "repaired", 20 - sum(map(bool, b)), "| wrong now:", [(i + 1, z) for i, z in enumerate(b) if z], "| changed:", [i + 1 for i in range(20) if bool(a[i]) != bool(b[i])])
