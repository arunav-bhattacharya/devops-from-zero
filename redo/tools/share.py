#!/usr/bin/env python3
"""share.py LESSON PARTS-FILE NAME "words": moves a file of one film (videos/story/LESSON/parts-x.js) to the shared files (videos/story/NAME.js), loads it in each film (cv.json) and names it in docs/stories/MAKE.md.
  python3 redo/tools/share.py d40 parts-deployment.js deployment "d40 to d44: a Deployment with its ReplicaSets and Pods"
After it, look if the finished films still build: redo/tools/m2.sh <id> cv check"""
import json, os, pathlib, re, sys
T = pathlib.Path(__file__).resolve().parents[2]; F = T / "videos/story"
if len(sys.argv) != 5: sys.exit(__doc__)
i, part, name, words = sys.argv[1:]; a, b = F / i / part, F / f"{name}.js"
if not a.exists() or b.exists(): sys.exit(f"{a.name} is not there, or {b.name} is there already")
def put(p, s): q = p.with_name(p.name + ".new"); q.write_text(s); os.replace(q, p)      # in one step, because helpers read these files
s = (F / "cv.json").read_text(); L = json.loads(s)["shared"]; new = ", ".join(json.dumps(x) for x in [*L, f"{name}.js"])
s2 = re.sub(r'("shared": \[)[^\]]*\]', lambda m: m[1] + new + "]", s); json.loads(s2)
m = (T / "docs/stories/MAKE.md").read_text(); k = ", `cast.js`. Their head comments"
if m.count(k) != 1: sys.exit("MAKE.md: the list of the shared files is not where it was")
os.replace(a, b); put(F / "cv.json", s2); put(T / "docs/stories/MAKE.md", m.replace(k, f", `{name}.js` ({words})" + k)); print("shared:", b.name)
