#!/usr/bin/env python3
"""gencheck.py [LESSON ...]: does each generator (redo/brief/gen/<id>*.py) still make exactly the files that are in the repository? It works in a copy of the last commit, so it changes nothing here.
A generator that makes something else is a trap: the next helper runs it, and the repairs that were made directly in the files are gone."""
import glob, json, pathlib, re, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
T = pathlib.Path(__file__).resolve().parents[2]
sh = lambda c, d=T: subprocess.run(c, shell=True, cwd=d, capture_output=True, text=True)
ids = sys.argv[1:] or sorted({re.match(r"d\d+", p.name)[0] for p in (T / "redo/brief/gen").glob("d[0-9]*.py")})
with tempfile.TemporaryDirectory(prefix="dfz-gen-") as t:
    sh(f"git archive HEAD redo labs docs/stories videos/story | tar -x -C {t}"); sh("git init -q . && git add -A && git -c user.name=x -c user.email=x@x commit -qm x", t)
    bad = 0
    for i in ids:      # one after the other: each lesson has its own files, but they share the folder
        for g in sorted(glob.glob(f"{t}/redo/brief/gen/{i}*.py")):
            name = pathlib.Path(g).name
            if re.search(r"_(fig|values|common|lib)\.py$", name): continue      # parts that another generator loads
            r = sh(f"python3 redo/brief/gen/{name}", t)
            d = sh("git diff --stat | sed '$d'; git ls-files -o --exclude-standard | grep -v __pycache__", t).stdout.strip()
            same = lambda f: f.endswith(".json") and json.loads(sh(f"git show HEAD:{f}", t).stdout) == json.loads(pathlib.Path(t, f).read_text())      # only the order inside is different
            if d and all(same(f) for f in sh("git diff --name-only; git ls-files -o --exclude-standard | grep -v __pycache__", t).stdout.split()): d = ""
            if r.returncode or d: bad += 1; print(f"{i} {name}: " + (f"stops: {r.stderr.strip().splitlines()[-1][:120]}" if r.returncode else re.sub(r"\s*\n\s*", "; ", d)[:260]))
            sh("git checkout -q . && git clean -fdq", t)
print(f"{len(ids)} lessons, {bad} generators do not fit their files" if bad else f"{len(ids)} lessons: all generators fit their files")
