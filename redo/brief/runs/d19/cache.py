"""cache.py list | remove ID ... | mine SINCE: the build cache of this lesson. `list` shows the records of its commands with time, size and "shared".
`remove` deletes only the IDs that you give, one by one, and only if they are not shared. Nothing else is touched.
`mine` removes the records that were made after SINCE (UTC, "2026-12-28 06:09:00") and have the command and the size of a step of this lab, so
the next run is slow where it must be slow."""
import re, subprocess, sys
OWN = re.compile(r"COPY \. \.|COPY requirements\.txt|WORKDIR /app|pip install (--no-cache-dir )?-r requirements\.txt|cache mount|d19")
def records():
    for b in subprocess.run(["docker", "buildx", "du", "--verbose"], capture_output=True, text=True).stdout.split("\n\n"):
        g = dict(re.findall(r"^([\w ]+?):\s*(.*)$", b, re.M))
        if g.get("ID"): yield g
R = {g["ID"].rstrip("*"): g for g in records()}
if sys.argv[1] == "list":
    for i, g in sorted(R.items(), key=lambda x: x[1].get("Created at", "")):
        if OWN.search(g.get("Description", "")): print(i, g.get("Created at", "")[:19], g.get("Size"), "shared" if g.get("Shared") == "true" else "-", g["Description"][:120])
else:
    ids = sys.argv[2:]
    if sys.argv[1] == "mine":
        def step(g):
            d, z = g.get("Description", ""), g.get("Size", "")
            return ("pip install -r requirements.txt" in d and re.match(r"(6[89]|8[23])[.\d]*MB", z)) or (d.endswith("COPY . .") and re.match(r"34\.\d+MB|2\.\d+kB", z)) or (d.endswith("COPY requirements.txt .") and z in ("47B", "61B"))
        ids = [i for i, g in sorted(R.items(), key=lambda x: x[1].get("Created at", ""), reverse=True) if g.get("Created at", "")[:19] >= sys.argv[2] and step(g)]
    for i in ids:
        if i in R and R[i].get("Shared") != "true": print(i, subprocess.run(["docker", "builder", "prune", "-f", "--filter", f"id={i}"], capture_output=True, text=True).stdout.strip().split("\n")[-1])
        else: print(i, "not removed")
