"""The measured values of d68, from redo/brief/runs/d68/film.log (and the ways of film-1.log, an earlier run). The names without _N and _D are words for the voice."""
import pathlib, re
RUNS = pathlib.Path(__file__).resolve().parents[1] / "runs/d68"
LOG, OLDLOG = ((RUNS / f).read_text() for f in ("film.log", "film-1.log"))
def part(name, log=LOG): return log.split("## " + name, 1)[1].split("\n## ")[0]
def out(text, cmd, n=1):
    """The command and its output, the n-th time in this part."""
    o = text.split("$ " + cmd + "\n")[n].split("\n$ ")[0].rstrip()
    return "$ " + cmd + "\n" + "\n".join(l for l in o.split("\n") if not l.startswith("[exit"))
N1 = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
N10 = "x x twenty thirty forty fifty sixty seventy eighty ninety".split()
def word(n): n = round(n); return N1[n] if n < 20 else N10[n // 10] + ("-" + N1[n % 10] if n % 10 else "") if n < 100 else N1[n // 100] + " hundred" + (" and " + word(n % 100) if n % 100 else "")
def about(s):
    """Seconds in the words of the voice: up to 90 as seconds, then in half minutes."""
    if s < 95: return f"{word(s)} seconds"
    h = round(s / 30); return (N1[h // 2] + (" and a half" if h % 2 else "") + " minutes") if h != 2 else "one minute"
def ways(log):
    t = "".join(part(p, log) for p in ("One change, first time", "One change, second and third time"))
    return [dict(green=float(a), argo=float(b), new=float(c), asked=int(d), failed=int(e)) for a, b, c, d, e in re.findall(r"([\d.]+) s  the pipeline is green.*?\n\s*([\d.]+) s  Argo CD has.*?\n\s*([\d.]+) s  the first visitor.*?\n.*?\((\d+) answers, (\d+) failed\)", t)]
W, W0 = ways(LOG), ways(OLDLOG); ALL = sorted(w["new"] for w in W + W0); A = sorted(W, key=lambda w: w["new"])[1]      # the film and the page show the middle one of the three changes
HAND, GIT = part("Game day, first try"), part("Game day, second try")
sec = lambda t, rx: float(re.search(r"([\d.]+) s  (?:[\d:]+ UTC  )?" + rx, t)[1])
FALL, OVER = GIT.split("the revert goes out")
fail0 = sec(FALL, "an order gets: 503"); ring = sec(FALL, r"phone: [\d:]+ RINGS") - fail0; back = sec(OVER, "an order gets: 201"); over = sec(OVER, r"phone: [\d:]+ OVER"); green = float(re.search(r"all green (\d+) s", OVER)[1])
hand = sec(HAND, r"redis: .*an order gets 201"); STOP = part("The parts touch each other")
ones = re.findall(r'^\["(\w{7})","([\d.]+)"\]', part("What shows the change"), re.M); vers = re.search(r"\n(\w{7}) A new greeting", part("One change, first time"))[1]; oldv = next(v for v, _ in ones if v != vers)
mem = sum(float(x) * (1024 if u == "GiB" else 1) for x, u in re.findall(r"^(?:final|bookshop-final)\S* ([\d.]+)(GiB|MiB) /", part("Protect"), re.M)) / 1024
lost = sum(w["failed"] for w in W); asked = sum(w["asked"] for w in W); FAILN = [l for l in out(FALL, "./check.sh").split("\n") if l.startswith("FAIL")]
backup = re.search(r"with (\d+) orders", part("Protect"))[1]; before, after = re.search(r"orders before: (\d+)", GIT)[1], re.search(r"orders after: (\d+)", GIT)[1]; allt = re.search(r"\n(\d+) s\nfinal", part("Protect"))[1]
assert len(W) == 3 and len(FAILN) == 1, (len(W), FAILN)
V = {"BACKUP": backup, "PIPE": about(A["green"]), "PIPE_N": round(A["green"]), "WAY": about(A["new"]), "WAY_N": round(A["new"]), "MIN": about(ALL[0]), "MAX": about(ALL[-1]), "RUNS": word(len(ALL)),
     "FAILED": f"{lost} of {asked} questions with no answer", "OLD": oldv, "NEW": vers, "HAND": about(hand), "HAND_N": f"{hand:.0f}", "RING": about(ring), "RING_CAP": about(ring).capitalize(), "BACK": about(back), "GREEN": about(green), "BEFORE": before, "AFTER": after,
     "MEM": f"{mem:.1f} GB", "ALLTIME": f"All fourteen checks needed {allt} seconds.", "WAYS": f"{ALL[0]:.0f} to {ALL[-1]:.0f} seconds", "HAND_D": f"{hand:.0f} seconds", "RING_D": f"{ring:.0f} seconds", "BACK_D": f"{back:.0f} seconds", "GREEN_D": f"{green:.0f} seconds", "WAYEX": round(A["new"]), "LOST": lost, "ASKED": asked}
line = re.search(r'^\{"version": "' + vers + r'", "event": "order paid".*$', part("What shows the change"), re.M)
T = {"WAY": next(m for m in re.findall(r"[ ]*[\d.]+ s  the pipeline is green[\s\S]*?ten answers.*", LOG) if f"{A['new']} s  the first" in m), "LINE": line[0] if line else "TODO", "FAULT": out(FALL, "./check.sh"),
     "RED": "\n".join(re.findall(r"^(?:FAILED|1 failed).*$", part("A test stops a bad change"), re.M)), "RING": re.search(r"RINGS (OrdersFail: .*)", FALL)[1], "STOP": out(STOP, "./check.sh run"), "REFUSED": out(STOP, "./why.sh")}
if __name__ == "__main__":
    for k, v in {**V, **T}.items(): print(k, "=", v)
    print([(w["green"], w["argo"], w["new"], w["asked"], w["failed"]) for w in W + W0])
