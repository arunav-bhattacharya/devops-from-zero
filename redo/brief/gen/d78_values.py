"""The real outputs of lesson d78, from redo/brief/runs/d78 (film.log, more.log, boxes.log). d78.py puts V into the page, d78_story.py and d78_stage.py take VOICE."""
import pathlib, re
R = pathlib.Path(__file__).resolve().parents[1] / "runs/d78"
log = lambda f: (R / f).read_text() if (R / f).exists() else ""
FILM, MORE, BOX = log("film.log"), log("more.log") + "\n" + log("more2.log"), log("boxes.log")


def part(text, name):
    """The text below the line "## name", until the next "## "."""
    a = text.index("## " + name + "\n"); b = text.find("\n## ", a + 3); return text[a:b if b > 0 else None]


def out(text, cmd, nth=0):
    """A command and its output, until the next command."""
    a = -1
    for _ in range(nth + 1): a = text.index("$ " + cmd, a + 1)
    ls = text[a:].split("\n"); k = next((i for i, l in enumerate(ls[1:], 1) if re.match(r"\$ |\[|## |orders: |[.X]+$|$", l)), len(ls)); return [l.rstrip() for l in ls[:k]]


def pods(ls):
    """The list of kubectl get pods -o wide with the columns that count: name, ready, status, machine."""
    o = ["$ kubectl get pods -o wide", f"{'NAME':<26}READY   STATUS    ...   NODE"]
    for l in (x for x in ls[2:] if " tabletop-" in x): c = l.split(); o.append(f"{c[0]:<26}{c[1]:<8}{c[2]:<10}...   {next(x for x in c if x.startswith('tabletop-'))}")
    return "\n".join(o)


def nodes(ls):
    o = ["$ kubectl get nodes", f"{'NAME':<25}{'STATUS':<27}...   VERSION"]
    for l in ls[2:]: c = l.split(); o.append(f"{c[0]:<25}{c[1]:<27}...   {c[-1]}")
    return "\n".join(o)


# short forms for the page: on a phone, about 36 letters of a table are in sight
def slim(ls): return "\n".join(["$ kubectl get pods -o wide", "NAME       READY  NODE"] + [f"...{c[0][-6:]}  {c[1]:<7}{next(x for x in c if x.startswith('tabletop-'))}" for c in (l.split() for l in ls[2:] if " tabletop-" in l)])
def versions(ls): return "\n".join(["$ kubectl get nodes", f"{'NAME':<23}...  VERSION"] + [f"{c[0]:<23}...  {c[-1]}" for c in (l.split() for l in ls[2:])])
def closed(ls): return "\n".join(["$ kubectl get nodes", f"{'NAME':<18}STATUS", "..."] + [f"{c[0]:<18}{c[1]}" for c in (l.split() for l in ls[2:]) if "control" not in c[0]])
def pdb(ls): return "\n".join([ls[0], "NAME     ...   ALLOWED DISRUPTIONS"] + [f"{c[0]:<9}...   {c[3]}" for c in (l.split() for l in ls[2:])])


def count(t):
    m = re.search(r"orders: (\d+) +lost: (\d+) +seconds with a lost order: (\d+)", t); return tuple(map(int, m.groups()))


def signs(t): return re.search(r"^[.X]+$", t, re.M)[0]


ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "x x twenty thirty forty fifty sixty seventy eighty ninety".split()
def say(n): return ONES[n] if n < 20 else TENS[n // 10] + ("-" + ONES[n % 10] if n % 10 else "") if n < 100 else ONES[n // 100] + " hundred" + (" " + say(n % 100) if n % 100 else "")


def runs(name): return [part(MORE, f"{name}, run {i}") for i in (1, 2, 3)]


NOON, RULE, TRAP, OLD, JOB, DEAD = (part(FILM, n) for n in ("noon", "one must run", "the trap", "old files", "the full job", "a machine dies"))
noon, rule, job, dead = count(NOON), count(RULE), count(JOB), count(DEAD)
rsec = float(re.search(r"^\[([\d.]+) s\]", RULE, re.M)[1])
none3, rule3 = [count(t)[1] for t in runs("no rule")], [count(t)[1] for t in runs("one must run")]
leave3 = [int(x) for x in re.findall(r"lost: (\d+)", part(MORE, "the app leaves at once"))]
rsecs = [rsec] + [float(re.search(r"^\[([\d.]+) s\]", t, re.M)[1]) for t in runs("one must run")]
FIG = {"none": max(none3 + [noon[1]]), "leave": max(leave3), "rule": max(rule3 + [rule[1]])}

ERR = lambda l: re.sub(r'error when evicting pods/"(\w+)-\w+-(\w+)" .*?\(will retry after 5s\).*', r'error when evicting pods/"\1-...-\2" ... (will retry after 5s): ...', l)
def drain(ls):
    o = []
    for l in ls:
        l = re.sub(r"(Warning: ignoring DaemonSet-managed Pods:).*", r"\1 ...", ERR(l)); o.append(l)
    return o


# the dead machine: 10 s after the start of the counter, the machine goes off
ds = signs(DEAD) if not re.search(r"^[.X]+\n[.X]+$", DEAD, re.M) else "".join(re.findall(r"^[.X]+$", DEAD, re.M))
dlast = re.match(r"\.{10}[X.]*?X(?=\.{8})", ds).end() - 10      # the first block of lost orders; two single ones come later (see the notes)
dnew = next(float(m[1]) for m in re.finditer(r"\[([\d.]+) s\]\n([^\[]*)", DEAD) if m[2].count("true") == 3)
old = part(FILM, "old files"); spread = [l.split(":")[0] for l in []]
def good(f): b = MORE[MORE.rindex("file " + f + "\n"):].split("\n")[1:6]; return sum(len(set(l.split())) == 2 for l in b)
def maybe(f):
    """A value of a run that is not there yet becomes @@, and d78.py says so."""
    try: return f()
    except (ValueError, IndexError): return "@@"
trap = drain(out(TRAP, "kubectl drain")); last = next(l for l in trap if l.startswith("error: unable")); T0 = trap.index(next(l for l in trap if "There are pending pods" in l))
sl = (R.parents[3] / "labs/tabletop/orders-spread.yaml").read_text().split("\n"); s0 = next(i for i, l in enumerate(sl) if "topologySpread" in l)
at = lambda w: next(i for i, l in enumerate(sl) if w in l) - s0 + 1
V = {
    "AFTERNOON": slim(out(NOON, "kubectl get pods")),
    "CORDON": closed(out(part(FILM, "cordon"), "kubectl get nodes")),
    "HELPERS": "$ kubectl drain tabletop-worker2\nnode/tabletop-worker2 cordoned\nerror: unable to drain node \"tabletop-worker2\" due to error:\ncannot delete DaemonSet-managed Pods (use --ignore-daemonsets to ignore):\n" + re.search(r"to ignore\): (kube-system/kindnet-\w+, kube-system/kube-proxy-\w+)", FILM)[1] + " ...",
    "DRAIN": "\n".join(drain(out(part(FILM, "the last update"), "kubectl drain tabletop-worker2 --ignore"))),
    "NOON": f"$ python3 guests.py 60\n{signs(NOON)}\norders: 300   lost: {noon[1]}   ...",
    "NOONMIN": str(min(none3 + [noon[1]])), "NOONMAX": str(max(none3 + [noon[1]])), "NOONLOST": str(noon[1]), "NOONSEC": str(noon[2]),
    "SPREADLINES": f"{at('topologyKey')},{at('maxSkew')},{at('whenUns')}",
    "STRICT": maybe(lambda: "$ kubectl get pods -o wide\n" + "\n".join(f"{'NAME' if c[0] == 'NAME' else '...' + c[0][-6:]:<12}{c[1]:<8}{c[2]}" for c in (l.split() for l in out(part(MORE, "DoNotSchedule"), "kubectl get pods")[1:4]))),
    "SPREADA": maybe(lambda: str(good("orders-spread.yaml"))), "SPREADB": maybe(lambda: str(good("s2.yaml"))), "SPREADC": maybe(lambda: str(good("orders.yaml"))),
    "PDB": pdb(out(RULE, "kubectl get pdb")),
    "RULE": "\n".join(drain(out(RULE, "kubectl drain"))),
    "RULEMIN": str(round(min(rsecs))), "RULEMAX": str(round(max(rsecs))),
    "TRAP": pdb(out(TRAP, "kubectl get pdb")) + "\n" + "\n".join(trap[:6]) + "\n...\nerror: unable to drain node \"tabletop-worker\" due to error:\n[error when evicting pods/\"orders-...\": global timeout reached: 1m0s, ...",
    "DEADLOST": "about half", "DEADSEC": str(dlast), "DEADNEW": str(round(dnew)),
    "NODES": versions(out(JOB, "kubectl get nodes")),
    "OLDFILE": "$ kubectl apply -f old-project/receipts-rule.yaml\nerror: resource mapping not found for name: \"receipts\" ...\nno matches for kind \"PodDisruptionBudget\" in version \"policy/v1beta1\"\nensure CRDs are installed first",
    "DRYRUN": "$ kubectl apply --dry-run=server -f old-project/\ndeployment.apps/receipts created (server dry run)\nerror: ... no matches for kind \"PodDisruptionBudget\"\nin version \"policy/v1beta1\" ...",
    "WARNING": maybe(lambda: "\n".join(out(part(MORE, "old APIs in the counter of the API server"), "kubectl get endpoints")[:2]).replace("; use", ";\nuse") + "\n..."),
    "JOB": "\n".join(out(JOB, "kubectl uncordon tabletop-worker3") + drain(out(JOB, "kubectl drain")) + out(JOB, "kubectl delete node") ) + "\n" + slim(out(JOB, "kubectl get pods")),
    "JOBCOUNT": "\n".join(re.findall(r"^[.X]+$", JOB, re.M)) + f"\norders: {job[0]}   lost: {job[1]}   ...",
}
VOICE = {"NOONLOST": say(noon[1]), "NOONSEC": say(noon[2]), "RULESEC": say(round(rsec)), "LEAVE0": say(FIG["leave"]), "DEADSEC": say(dlast), "NOONLOSTN": str(noon[1])}


def box(name): a = BOX.index("## " + name); b = BOX.find("\n## ", a + 3); return BOX[a:b if b > 0 else None]
def cut(ls): return "\n".join(l if len(l) <= 80 else l[:76].rstrip() + " ..." for l in drain(ls))


MACHINE = lambda l: re.sub(r"\$\(.*\)", "tabletop-worker3", l)      # boxes.py looks up the machine of the app


def worked():
    w = box("the worked example"); d = drain(out(w, "kubectl drain"))
    return [
        {"say": "A colleague empties a machine. The command says the same thing again and again, and it ends after its time limit. Read which Pod it names: it belongs to the app `bills`.",
         "code": "\n".join([MACHINE(d[0])] + [l for l in d[1:] if "bills" in l][:4] + ["..."]), "lang": "text"},
        {"say": "Now look at all budgets. The one of the order app is fine. In the line `bills`, nobody may leave.",
         "code": pdb(out(w, "kubectl get pdb")), "lang": "text"},
        {"say": "Why zero? Two numbers decide: how many copies are ready, and how many must stay. The app has one copy, and it is ready. The rule says that one must stay. 1 minus 1 is 0, so this can never work.",
         "code": "\n".join([out(w, "kubectl get deployment bills")[0], "NAME    READY   ..."] + [f"{c[0]:<8}{c[1]:<8}..." for c in (l.split() for l in out(w, "kubectl get deployment bills")[2:])]), "lang": "text"},
        {"say": "The app must work all day, so the rule is right, and one copy is not enough. Add a second copy, and wait until it is ready. Now one may leave.",
         "code": "\n".join(out(w, "kubectl scale")) + "\n" + pdb(out(w, "kubectl get pdb bills")), "lang": "text"},
        {"say": "Empty the machine again. One copy leaves, and the other one stays ready. Nobody had to go around the rule.",
         "code": "\n".join([MACHINE(out(w, "kubectl drain", 1)[0]), "...", out(w, "kubectl drain", 1)[-1]]), "lang": "text"}]


WORKED = maybe(worked) if BOX else "@@"
if WORKED == "@@": WORKED = [{"say": "@@", "code": "@@", "lang": "text"}] * 2
