"""values.py: reads the logs of all.sh and writes numbers.json. The film, the page, the figures and the diagram take their numbers from there."""
import json, pathlib, re
R = pathlib.Path(__file__).resolve().parent; log = lambda n: (R / n).read_text() if (R / n).exists() else ""
film, nxt, more, box = (log("mac12/" + f + ".log") for f in ("film", "next", "more", "boxes"))
ONE = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(); TEN = "x x twenty thirty forty fifty sixty seventy eighty ninety".split()


def word(n):
    n = int(n)
    if n < 20: return ONE[n]
    if n < 100: return TEN[n // 10] + ("-" + ONE[n % 10] if n % 10 else "")
    if n < 1000: return ONE[n // 100] + " hundred" + (" " + word(n % 100) if n % 100 else "")
    return word(n // 1000) + " thousand" + (" " + word(n % 1000) if n % 1000 else "")


def parts(text): return {h.strip(): b for h, b in re.findall(r"^## (.*?)\n(.*?)(?=^## |\Z)", text, re.S | re.M)}
def sec(t): return float(t[:-2]) / 1000 if t.endswith("ms") else float(t[:-1])
def p95(b): return re.search(r"http_req_duration\.*: .*?p\(95\)=([\d.]+m?s)", b)[1]
def nice(t): return f"{round(float(t[:-2]))} ms" if t.endswith("ms") else f"{sec(t):.1f} s"
def cpu(b, n): return float(re.search(rf"^{n} ([\d.]+)%", b, re.M)[1])
def waits(b): return int(re.search(r"guests who wait (\d+)", b)[1])


F, X, M, B = parts(film), parts(nxt), parts(more), parts(box)
for k, v in parts(log("mac12/again.log")).items(): (X if k in X else M)[k] = v      # the runs of a quiet moment take the place of the first ones
runs = sorted((F[f"v1 crowd 33, run {n}"] for n in range(1, 6) if f"v1 crowd 33, run {n}" in F), key=lambda b: sec(p95(b))); A = runs[len(runs) // 2]
after = sorted((X[f"v2 crowd 33, run {n}"] for n in range(1, 6)), key=lambda b: sec(p95(b)))[2]
at = {int(k): (float(m), float(s)) for k, m, s in re.findall(r"at +(\d+) s: +\d+ guests, middle +([\d.]+) s, slowest +([\d.]+) s", A)}
P = F["polite 10"]; s33 = sec(p95(A)); w = waits(A); shop, db, hall = (cpu(A, n + "-1") for n in ("shop", "db", "hall")); k6 = float(re.search(r"^k6-run\S* ([\d.]+)%", A, re.M)[1])
end = float(re.search(r"http_req_duration\.*: .*?max=([\d.]+)s", A)[1]); mem = {n: re.search(rf"^{n}\S* [\d.]+% (\S+)", A, re.M)[1] for n in ("shop-1", "db-1", "hall-1", "k6-run")}
N = {
    "ONEW": word(round(float(re.search(r"http_req_duration\.*: avg=([\d.]+)ms", F["guest"])[1]))),
    "ONE": str(round(float(re.search(r"http_req_duration\.*: avg=([\d.]+)ms", F["guest"])[1]))), "POLN": re.search(r"out of (\d+)", P)[1], "POLR": str(round(float(re.search(r"http_reqs\.*: \d+ +([\d.]+)/s", P)[1]))), "POLRW": word(round(float(re.search(r"http_reqs\.*: \d+ +([\d.]+)/s", P)[1]))), "POLA": f"{sec(re.search(r'http_req_duration.*?avg=([0-9.]+m?s)', P)[1]):.2f}", "POLP": f"{sec(p95(P)):.2f}",
    "P1": nice(p95(F["v1 crowd 1"])), "P10": nice(p95(F["v1 crowd 10"])), "P15": nice(p95(F["v1 crowd 15"])),
    "P10RAW": p95(F["v1 crowd 10"]), "P33RAW": p95(A), "P33S": f"{s33:.1f}", "P33N": str(round(s33)), "P33W": word(round(s33)), "FACTOR": word(round(s33 / sec(p95(F["v1 crowd 10"])), -1)), "LOW33": f"{sec(p95(runs[0])):.1f}", "HIGH33": f"{sec(p95(runs[-1])):.1f}",
    "MIDN": str(round(at[15][0])), "MIDW": word(round(at[15][0])), "ENDN": str(round(end)), "ENDW": word(round(end)), "END": f"{end:.1f}", "SERIES": ", ".join(f"{k} s: {v[0]:.1f} s" for k, v in sorted(at.items()) if k <= 30),
    "CPUS": str(round(shop)), "CPUSW": word(round(shop)), "CPUD": str(round(db)), "CPUDW": word(round(db)), "CPUH": str(round(hall)), "CPUK": str(round(k6)), "WAITN": str(w), "WAITW": word(w), "LINE33": f"lines 4, free 0, guests who wait {w}",
    "STATS": "\n".join(f"{n:<8} {c:<7} {mem[m]}" for n, c, m in (("shop", f"{shop:.2f}%", "shop-1"), ("db", f"{db:.2f}%", "db-1"), ("hall", f"{hall:.2f}%", "hall-1"), ("k6", f"{k6:.2f}%", "k6-run"))),
    "CPU33B": f"{cpu(after, 'shop-1'):.0f}", "P33BMS": nice(p95(after)), "P33BRAW": p95(after), "P33BS": f"{sec(p95(after)):.1f}",
    "EXIT": re.search(r"exit (\d+)", A)[1], "EXITW": word(re.search(r"exit (\d+)", A)[1]),
}
if B: N["POL100"] = f"{sec(re.findall(r'http_req_duration.*?p.95.=([0-9.]+m?s)', B['Send polite guests'])[-1]):.1f}"
five = log("mac12/calm/five.log")
for n in (5, 8, 9): N[f"L{n}"] = nice(sorted(re.findall(rf"version 1, {n} lines, rate 33: exit \d+, p\(95\)=([\d.]+m?s)", five), key=sec)[1])
d = sorted(int(re.search(r"dropped_iterations\.*: (\d+)", M[f"v1, 50 guests in k6, crowd 33, run {n}"])[1]) for n in (1, 2, 3))[1]; N.update(DROP=str(d), DROPW=word(d))
b50 = next(M[f"v1, 50 guests in k6, crowd 33, run {n}"] for n in (1, 2, 3) if f": {d} " in M[f"v1, 50 guests in k6, crowd 33, run {n}"]); N["P50VU"] = p95(b50)
for r in (66, 400):
    try: b = sorted((X[f"v2 crowd {r}, run {n}"] for n in (1, 2, 3)), key=lambda b: sec(p95(b)))[1]
    except KeyError: continue
    N.update({f"P{r}": nice(p95(b)), f"P{r}RAW": p95(b), f"CPU{r}": f"{cpu(b, 'shop-1'):.0f}", f"CPUD{r}": f"{cpu(b, 'db-1'):.0f}"})
if __name__ == "__main__":
    (R / "numbers.json").write_text(json.dumps(N, indent=1, ensure_ascii=False) + "\n"); print(json.dumps(N, indent=1, ensure_ascii=False))
