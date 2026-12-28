#!/usr/bin/env python3
"""folders.py: looks through the pages of all lessons for names that a reader makes two times: a folder in ~ (mkdir, cp -R, git clone, git init), a repository (gh repo create), a kind cluster, a container or a port on the laptop.
A name in two lessons is a fault if the second lesson starts fresh, and right if it goes on with the work of the first one. So this is a list to judge, not a gate."""
import collections, json, pathlib, re
T = pathlib.Path(__file__).resolve().parents[2]; order = [l["id"] for t in json.loads((T / "redo/content/course.json").read_text())["tracks"] for l in t["lessons"]]; F = {k: collections.defaultdict(list) for k in ("folder", "repository", "cluster", "port")}
def src(o):
    if isinstance(o, dict):
        if isinstance(o.get("src"), str): yield o["src"]
        for k, v in o.items():
            if k != "stage": yield from src(v)
    elif isinstance(o, list):
        for v in o: yield from src(v)
    elif isinstance(o, str): yield from re.findall(r"```(?:bash|sh|text)[^\n]*\n(.*?)```", o, re.S)
for i in order:
    p = T / f"redo/content/lessons/{i}.json"
    if not p.exists(): continue
    L = json.loads(p.read_text()); S = "\n".join(src(L)) + "\n" + ((L.get("lab") or {}).get("run") or "")
    def add(k, x):
        if i not in F[k][x]: F[k][x].append(i)
    for m in re.finditer(r"(?:mkdir(?: -p)?|git init(?: -\S+(?: \w+)?)*) ((?:~|\$HOME)/[\w./-]+)|cp -[Rr]\S* \S+(?: \S+)* ((?:~|\$HOME)/[\w./-]+)|git clone (?:-\S+ )*\S+ ((?:~|\$HOME)?/?[\w./-]+)", S): add("folder", next(x for x in m.groups() if x).replace("$HOME", "~").rstrip("/."))
    for m in re.finditer(r"gh repo create ([\w./-]+)", S): add("repository", m[1])
    for m in re.finditer(r"kind create cluster(?: --\S+(?: \S+)?)*? --name[ =]([\w-]+)", S): add("cluster", m[1])
    for m in re.finditer(r"-p (?:127\.0\.0\.1:)?(\d{4,5}):\d+", S): add("port", m[1])
for k, d in F.items():
    print(f"\n{k}, in more than one lesson:")
    for x, L in sorted(d.items(), key=lambda q: order.index(q[1][0])):
        if len(L) > 1: print(f"  {x}: {' '.join(L)}")
