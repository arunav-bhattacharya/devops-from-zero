"""numbers.py: takes the numbers of the film and the page out of the logs of this folder, and writes numbers.json. Run it after film.sh and again.sh."""
import json, pathlib, re
R = pathlib.Path(__file__).resolve().parent; F, B, K = ((R / f).read_text() for f in ("film.log", "boxes.log", "task.log"))
U = [(R / f"update-{n}.log").read_text() for n in (1, 2, 3)]; LK = (R / "locks.log").read_text(); PR = (R / "pairs.log").read_text()
W = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty".split()


def out(log, cmd, n=0):      # the output of a command, the n-th time that it stands in a log
    m = list(re.finditer(r"(?:^|\n)(?:\$ |[A-C]\| wheelaway=# |\[terminal \d\] \$ )" + re.escape(cmd) + r"\n(.*?)(?=\n(?:\$ |[A-C]\||\[terminal|\n?##)|\Z)", log, re.S))
    return re.sub(r"\n\[[\d.]+ s\]", "", m[n][1]).strip("\n").replace("[exit 1]", "").rstrip()


ms = lambda s: float(re.findall(r"Time: ([\d.]+) ms", s)[0])
slow = lambda s: max(map(float, re.findall(r"slowest ([\d.]+) s", s)))
X = lambda q: re.search(r"wheelaway=# " + re.escape(q) + r"\n\[no answer yet\].*?\nA\| [^\n]*\nTime: ([\d.]+) ms", F, re.S)[1]
f1 = lambda x: f"{x:.1f}"; N = {}
N["ADD"] = f1(ms(out(F, "ALTER TABLE booking ADD COLUMN test text;", 1))); N["ADDW"] = W[round(float(N["ADD"]))] + " milliseconds"
s = float(X("ALTER TABLE booking ADD COLUMN test uuid DEFAULT gen_random_uuid();")); N["SLOWMS"] = f"{s:.3f}"; N["SLOWT"] = f1(s / 1000)
N["SLOWW"] = W[round(s / 1000)]; N["LOOKW"] = "more than " + W[int(slow(out(F, "python3 look.py 25", 0)))]
r = slow(out(F, "python3 look.py 25", 1)); N["REPW"] = f1(r); N["REPWORD"] = W[int(r)]; N["LIMIT"] = f1(slow(out(F, "python3 look.py 10")))
N["ADD2"] = f1(ms(out(F, "ALTER TABLE booking ADD COLUMN key_code text;", 2))); N["DROP"] = f1(ms(out(F, "ALTER TABLE booking DROP COLUMN code;")))
N["BATCHES"] = re.search(r"in (\d+) batches", F)[1]; assert N["BATCHES"] == "201"; N["BATCHWORD"] = "two hundred and one"
big, wait, bt, bw, rd = [], [], [], [], []
for u in U:
    big.append(float(re.search(r"change\n.*?A\| UPDATE \d+ .*?\nTime: ([\d.]+) ms", u, re.S)[1]) / 1000); wait.append(slow(out(u, "python3 look.py 30 change", 0))); rd.append(slow(out(u, "python3 look.py 30", 0)))
    bt.append(int(re.search(r"batches, (\d+) s", u)[1])); bw.append(slow(out(u, "python3 look.py 30 change", 1)))
rng = lambda v, d=1: f"{min(v):.{d}f} to {max(v):.{d}f} s"
m = 0; assert big[0] == sorted(big)[1] or wait[0] == sorted(wait)[1]      # the film shows run 1: update-1.log
N["UPDW"] = f1(big[m]); N["UPDWORD"] = W[round(big[m])]; N["UPDLOOKN"] = f1(wait[m]); N["UPDLOOK"] = "about " + W[round(wait[m])]; N["BATLOOKN"] = f1(bw[m]); N["RUN"] = str(m + 1)
N["UPDATES"] = "\n".join(f"| {i + 1} | {big[i]:.0f} s | {wait[i]:.1f} s | {bw[i]:.1f} s |" for i in range(3))
print("big", big, "wait", wait, "batches", bt, bw, "readers beside the big one", rd)
assert bw[m] < .5; N["BATLOOK"] = "less than half a second"
T = lambda name: [float(x) for x in re.search(r"(?m)^" + re.escape(name) + r"\s+([\d./]+) ms", LK)[1].split("/")]
def t(name):
    v = T(name); u, d, v = ("ms", 0, v) if max(v) < 1000 else ("s", 1, [x / 1000 for x in v]); a, b = f"{min(v):.{d}f}", f"{max(v):.{d}f}"
    return "less than 1 ms" if u == "ms" and max(v) < 1 else f"about {b} {u}" if a == b else f"{b} {u} at most" if a == "0" else f"{a} to {b} {u}"
ROWS = [("Rename a column", "rename a column", "E"), ("Add a column that can be empty", "add a column, no default", "E"), ("Add a column with a fixed default", "add a column, fixed default", "E"), ("Remove a column", "drop a column", "E"),
        ("`DROP NOT NULL`", "DROP NOT NULL", "E"), ("`SET NOT NULL`, it reads all rows", "SET NOT NULL", "E"), ("Add a column with a random default", "add a column, gen_random_uuid()", "E"), ("Change text to integer", "change text to integer", "E"),
        ("`CREATE INDEX`", "CREATE INDEX", "S"), ("`VALIDATE CONSTRAINT`", "VALIDATE CONSTRAINT", "V")]
L = {"E": ("`ACCESS EXCLUSIVE`", "Readers and writers"), "S": ("`SHARE`", "Writers"), "V": ("`SHARE UPDATE EXCLUSIVE`", "No reader, no writer")}
MODE = {"E": "AccessExclusiveLock", "S": "ShareLock", "V": "ShareUpdateExclusiveLock"}
for _, n, k in ROWS: assert MODE[k] in re.search(r"(?m)^" + re.escape(n) + r"\s.*", LK)[0], n
N["LOCKS"] = "| Change | Lock | Who waits | Time |\n|---|---|---|---|\n" + "\n".join(f"| {a} | {L[k][0]} | {L[k][1]} | {t(n)} |" for a, n, k in ROWS)
N["SETNN"] = f"{max(T('SET NOT NULL')):.0f}"; N["DROPT"] = N["DROP"]
P = {(a, b): c for a, b, c in re.findall(r"saved by version (\d), read by version (\d): (\w+)", PR)}
def pair(a, b): no = [f"saved by {x}, read by {y}: `{P[x, y]}`" for x, y in ((a, b), (b, a)) if P[x, y] != "7230"]; return "Yes" if not no else "No: " + "; ".join(no)
N["PAIRS"] = "| Together | Does each version find the code? |\n|---|---|\n" + "\n".join(f"| {a} and {b} | {pair(a, b)} |" for a, b in ("12", "23", "34", "13", "24", "14"))
N["TABLE1"] = out(B, 'docker compose exec db psql -c "SELECT * FROM booking"'); N["LOOKBAD"] = out(B, "python3 look.py", 0)
N["TIMEOUT"] = out(B, """docker compose exec db psql -c "SET lock_timeout = '2s'" -c "ALTER TABLE booking DROP COLUMN test\"""", 0)
N["ADDED"] = re.sub(r"\n+Time.*", "", out(F, "SELECT * FROM booking ORDER BY number LIMIT 3;")); N["ROW4"] = re.sub(r"\n+Time.*", "", out(F, "SELECT * FROM booking WHERE number = 4;"))
N["ZERO"] = out(B, 'docker compose exec db psql -c "SELECT count(*) FROM booking WHERE key_code IS DISTINCT FROM code"', 1); N["NOTNULL"] = out(B, "curl -d 6618 localhost:8002/code/5", 0).replace("violates not-null constraint", "violates ...")
c = K[K.index("key_code_there"):]; N["CONSTRAINT"] = c[c.index("Timing is on."):c.index("\n$ ")]
(R / "numbers.json").write_text(json.dumps(N, indent=1) + "\n"); print(json.dumps(N, indent=1))
