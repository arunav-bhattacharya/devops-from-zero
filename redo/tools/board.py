#!/usr/bin/env python3
"""board.py [ID=words|scenes|check ...]: writes docs/stories/BOARD.md, the state of each lesson, from the files in git. ID=words marks what is in work now, ID= takes the mark away; the marks stay in docs/status/now.json.
Words: the script, the page and the notes are committed. Scenes: scenes0.js is committed. Check: the notes have the part "## Check"."""
import json, pathlib, re, subprocess, sys
T = pathlib.Path(__file__).resolve().parents[2]; G = set(subprocess.run(["git", "ls-files"], cwd=T, capture_output=True, text=True).stdout.split("\n")); W = {}
K = T / "docs/status/now.json"; J = json.loads(K.read_text()); W = J.setdefault("work", {})
for a in sys.argv[1:]:      # the list of the work now stays in now.json: d43=words adds one, d43= takes it out
    i, w = a.split("=")
    if w: W[i] = w
    else: W.pop(i, None)
K.write_text(json.dumps(J, indent=1, ensure_ascii=False) + "\n")
C = json.loads((T / "redo/content/course.json").read_text()); rows, n = [], [0, 0, 0]
for t in C["tracks"]:
    rows.append(f"| **{t['title']}** | | | | |")
    for l in t["lessons"]:
        i = l["id"]; N = T / f"docs/stories/notes/{i}.md"; s = N.read_text() if N.exists() else ""
        if i == "d38": rows.append(f"| d38 {l['title']} | approved | approved | done | film and voice are made |"); continue
        a = f"redo/content/lessons/{i}.json" in G and f"docs/stories/notes/{i}.md" in G; b = f"videos/story/{i}/scenes0.js" in G; c = "\n## Check" in s and W.get(i) != "check"; n = [n[0] + a, n[1] + b, n[2] + c]
        r = re.search(r"\n## To run\n(.*?)(?=\n## |\Z)", s, re.S); r = r[1].strip() if r else ""; k = len(re.findall(r"^(?:[-*]|\d+\.|\|) ", r, re.M)); run = "" if not a or re.match(r"[-*]?\s*nothing\b", r, re.I) else f"{max(k, 1)} to run later (notes)"
        st = lambda ok, key: "ready" if ok else "in work" if W.get(i) == key else ""
        rows.append(f"| {i} {l['title']} | {st(a, 'words')} | {st(b, 'scenes')} | {st(c, 'check')} | {run} |")
(T / "docs/stories/BOARD.md").write_text(f"""# The board: state of each lesson

Words = script of the film, page, diagram, notes. Scenes = the pictures of the film. Check = a fresh checker looked at all of it. Voice and film come later, on the word of the owner. This file is made by `redo/tools/board.py`.

**Ready of {sum(len(t["lessons"]) for t in C["tracks"]) - 1}: words {n[0]}, scenes {n[1]}, check {n[2]}.** Orders for the open ones: `ORDERS.md`. Questions for the owner: `ASK.md`. The recipe: `MAKE.md`.

| Lesson | Words | Scenes | Check | Open |
|---|---|---|---|---|
""" + "\n".join(rows) + "\n"); print("words", n[0], "scenes", n[1], "check", n[2])
