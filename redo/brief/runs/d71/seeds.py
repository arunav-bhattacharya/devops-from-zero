"""The same faults with 200 other sets of chance numbers: how often do the rules find the fault, and how many false alarms come?
Run from the project folder: python3 redo/brief/runs/d71/seeds.py > redo/brief/runs/d71/seeds.log"""
import pathlib, re, shutil, statistics as st, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
LAB = pathlib.Path("labs/normal-or-not")
H = "--holidays holidays.txt"
RULES = ["--limit 1", "--limit 5", "", "--twice", f"--twice {H}", H] + [f"--twice {H} --spreads {n}" for n in (1, 2, 4)] + [f"--twice {H} --smallest {n}" for n in (0, 1)]


def one(seed):
    out = {}
    with tempfile.TemporaryDirectory() as t:
        shutil.copy(LAB / "normal.py", t)
        subprocess.run([sys.executable, LAB / "make_orders.py", "--seed", str(seed), "--to", t], check=True)
        for r in RULES:
            o = subprocess.run([sys.executable, "normal.py", *r.split()], cwd=t, capture_output=True, text=True, check=True).stdout
            out[r] = [int(x) for x in re.findall(r"false: (\d+), found: (\d+)", o)[0]]
        o = subprocess.run([sys.executable, "normal.py", "slow.csv", "--twice"], cwd=t, capture_output=True, text=True, check=True).stdout
        out["slow.csv --twice"] = [int(re.findall(r"alarms: (\d+)", o)[0]), 0]
        first = subprocess.run([sys.executable, "normal.py", "--twice", *H.split()], cwd=t, capture_output=True, text=True).stdout
        m = re.search(r"2026-09-28 Mon (\d\d):00", first)
        out["first"] = [int(m[1]) + 1 if m else 0, 0]
    return out


with ThreadPoolExecutor(10) as p: R = list(p.map(one, range(1, 201)))
print("200 seeds, 1 to 200. Four weeks, 8 bad hours (5 in the day, 3 in the night). smallest / average / largest")
for r in RULES + ["slow.csv --twice"]:
    f, g = zip(*[x[r] for x in R])
    print(f"{r or '(no option)':50} false {min(f)} / {st.mean(f):.1f} / {max(f)}   found {min(g)} / {st.mean(g):.1f} / {max(g)}")
c = [x["first"][0] for x in R]
print("with --twice and the holidays, the first alarm of the Monday rings at this hour (0: never):", {k: c.count(k) for k in sorted(set(c))})
f = [x[f"--twice {H}"][0] for x in R]
print("with --twice and the holidays, so many files gave this number of false alarms:", {k: f.count(k) for k in sorted(set(f))})
