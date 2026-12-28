"""keep.py TAG: makes labs/night-assistant/evening from the logs of evening.sh. It moves each clock by the same time, so that the report starts at 20:00:03, and leaves out the first setup of the database."""
import pathlib, re, shutil, sys
H = pathlib.Path(__file__).parent; I = H / f"evening-{sys.argv[1]}"; O = H.parents[3] / "labs/night-assistant/evening"; O.mkdir(exist_ok=True)
sec = lambda t: sum(int(x) * k for x, k in zip(t.split(":"), (3600, 60, 1)))
move = 20 * 3600 + 3 - sec((I / "one-report.log").read_text()[:8])
def shift(line):
    return re.sub(r"\b\d\d:\d\d:\d\d\b", lambda m: "%02d:%02d:%02d" % ((s := sec(m[0]) + move) // 3600, s // 60 % 60, s % 60), line, count=1)
for n in [n for n in ("one", "two", "three") if (I / f"{n}-shop.log").exists()]:
    for s in ("shop", "report", "database"):
        L = [shift(x) for x in (I / f"{n}-{s}.log").read_text().splitlines()]
        if s == "database":
            L = L[[i for i, x in enumerate(L) if "ready to accept connections" in x][1 if n == "one" else 0]:]      # the second one: the setup is over
            L = [x for x in L if 'database "admin"' not in x]      # a wrong health check of our first version, repaired in compose.yaml
        (I / f"moved-{n}-{s}.log").write_text("\n".join(L) + "\n")
        if n == "one": (O / f"{s}.log").write_text("\n".join(L) + "\n")
shutil.copy(I / "one-connections.txt", O / "connections.txt")
print("moved by", move, "s;", *[f"{p.name} {len(p.read_text().splitlines())}" for p in sorted(O.iterdir())])
