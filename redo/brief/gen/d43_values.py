"""The real outputs of lesson d43, copied from redo/brief/runs/d43 (film.log, checks.log, chain.log, scale.log, nodes.log). d43.py puts them into the page."""
import pathlib
R = pathlib.Path(__file__).resolve().parents[1] / "runs/d43"
log = lambda f: (R / f).read_text()
FILM = log("film.log")


def out(text, cmd, start=0):
    """The output of a command after a place in the log, without the lines of the crowd."""
    a = text.index("$ " + cmd, start); b = text.index("[exit", a)
    return "\n".join(l for l in text[a:b].split("\n") if " books " not in l).strip()


GET = "kubectl get pods -l app=bookshop"
at = FILM.index("## Sam measures"); top1 = out(FILM, "kubectl top pods", at); top2 = out(FILM, "kubectl top pods", FILM.index(top1.split("\n")[-1], at))
def cut(t, keep=(0, 1, 2)):
    """Short names and only these columns, so that the value at the end stays in sight on a phone."""
    out = []
    for l in t.split("\n"):
        if l.startswith("$"): out.append(l); continue
        c = l.split(); c[0] = c[0] if c[0] == "NAME" else "bookshop-...-" + c[0][-5:]; w = {1: 11 if keep[-1] == 2 else 8}
        out.append((c[0].ljust(21) + "".join(c[k].ljust(w.get(k, 0)) for k in keep[1:])).rstrip())
    return "\n".join(out)
hpa = [l for l in FILM[FILM.index("$ kubectl get hpa -w"):].split("\n")[:7]]
def squeeze(l):
    """Only four of the seven columns, so that a line fits the page."""
    if l.startswith("$"): return l
    c = l.replace("cpu: ", "cpu:").split(); return f"{c[0]:<10} {c[2].replace('cpu:', 'cpu: '):<14} {c[5]:<10} {c[6]}"
kill = FILM.index("## the check that kills, run 3"); lost = FILM.index("## the autoscaler")
counts = []
for i in (1, 2, 3):
    p = FILM[FILM.index(f"## the check that kills, run {i}"):]; p = p[:p.index("[exit")]
    good = sum(int(l.split()[2]) for l in p.split("\n") if " books " in l); bad = sum(int(l.split()[4]) for l in p.split("\n") if " books " in l)
    counts.append((good, bad, [l.split()[3] for l in p.split("\n") if l.startswith("bookshop-")]))
assert min(int(x) for c in counts for x in c[2]) >= 2

V = {
    "PENDING": "$ kubectl get pods -l app=bookshop\nNAME                 READY   STATUS\nbookshop-...-7674k   1/1     Running\nbookshop-...-prd27   1/1     Running\nbookshop-...-sp2b9   1/1     Running\nbookshop-...-65xkj   0/1     Pending\n$ kubectl describe pod bookshop-6ccf5b558c-65xkj | grep FailedScheduling\n  ... 2 Insufficient memory. ...",
    "TIGHT": "| Run | Good pages | White pages | Restarts of the three copies |\n|---|---|---|---|\n" + "\n".join(f"| {i} | {g:,} | {b:,} | {', '.join(r)} |" for i, (g, b, r) in enumerate(counts, 1)) + "\n\nThree copies with no limit for the processor give about 745 good pages in 5 seconds. For 90 seconds, this is about 13,000, by calculation.",
    "EVENT": "$ kubectl get events --field-selector reason=Killing | grep liveness\n22s  ... failed liveness probe, ...\n2s   ... failed liveness probe, ...\n12s  ... failed liveness probe, ...",
    "LASTSTATE": "`Completed`, 0, for this shop",
    "TOP": "# 45 customers, a normal evening\n" + cut(top1) + "\n# 150 customers, the sale\n" + cut(top2),
    "PODM": "bookshop-69d854cff5-792vm", "PEAKBYTES": "284975104", "PEAKMI": "272",
    "HPA": "\n".join(squeeze(l) for l in hpa),
    "HPATEXT": "The first number of the metrics server came after about 30 seconds. Then the use went over the target, and 3 became 4 and then 6. The use stays over 50 % after this, because six is the upper border. The columns `REFERENCE`, `MINPODS` and `MAXPODS` are left out here.",
    "SECS": "37 to 79 seconds", "DOWN": "About 5 minutes",
    "OLDHPA": "all three copies were dead after 15 seconds. `TARGETS` showed `<unknown>`, because dead copies have no use to measure, and the number stayed at 3.",
    "PDBTEXT": "We put all three copies on one server and emptied it, with `kubectl drain`:\n\n| | Ready copies while the server gets empty |\n|---|---|\n| No budget | 3, then 0, then 3 on the other server |\n| Budget of 2 | 3 and 2 in turns, and never less than 2 |\n\nWith the budget, the command waits and tries again every 5 seconds, until a new copy is ready on the other server.",
    "MEMEVENTS": "low 0\nhigh 0\nmax 0\noom 0\noom_kill 0\noom_group_kill 0",
}
assert V["PEAKBYTES"] in FILM and V["MEMEVENTS"] in FILM and round(int(V["PEAKBYTES"]) / 2**20) == 272
three = out(FILM, GET, kill)
WORKED = [
    {"say": "The shop is slow, white pages come, and all three copies have new starts. It looks like the memory again. But Sam does not guess: he reads the last stop of one copy. The names are shorter here, and some columns are left out.",
     "code": cut(three, (0, 1, 3)) + "\n$ kubectl describe pod bookshop-59fb884ddb-qch9k | grep -A 2 'Last State'\n    Last State:     Terminated\n      Reason:       Completed\n      Exit Code:    0", "lang": "text"},
    {"say": "`Completed` and 0: the app ended by itself, after a stop signal. So it was not Linux. Who sent the signal? The events know it. Only the end of each line stands here.",
     "code": "$ kubectl describe pod bookshop-59fb884ddb-qch9k | grep -E 'Liveness probe|Killing'\n  (x3)  ... connection refused\n  (x5)  ... deadline exceeded\n  (x3)  ... failed liveness probe, ...", "lang": "text"},
    {"say": "`connection refused` means: the container was just starting, and nobody listened yet. `deadline exceeded` means: the answer came too late. The check waits only one second. Why is the answer late? The same output has the line `cpu: 60m` at `Limits`. That is 6 % of one processor, for a crowd."},
    {"say": "So there are two repairs, and the shop needs both. The processor limit goes away, and the check gets three seconds and a startup check before it. This is `bookshop-health.yaml`.",
     "code": "$ kubectl delete deployment bookshop\ndeployment.apps \"bookshop\" deleted from default namespace\n$ kubectl apply -f bookshop-health.yaml\ndeployment.apps/bookshop created", "lang": "text"},
    {"say": "He sends the same crowd again. All pages come, and `RESTARTS` stays at 0. The first command alone, `get pods`, did not show the difference between the two faults. The events did."}]
if __name__ == "__main__":
    for k, v in V.items(): print("==", k); print(v)
    print(three)
