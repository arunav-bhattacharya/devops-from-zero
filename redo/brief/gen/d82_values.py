"""The real outputs of lesson d82, from redo/brief/runs/d82. d82.py puts V into the page, d82_story.py and d82_stage.py take VOICE. A value of a run that is not there is OPEN."""
import math, pathlib, re
R = pathlib.Path(__file__).resolve().parents[1] / "runs/d82"
log = lambda f: (R / f).read_text() if (R / f).exists() else ""
FILM, MORE, BOX, GRACE, LOW, AGAIN = log("film.log"), log("more.log"), log("boxes.log"), log("grace.log"), log("low.log"), log("again.log")
OPEN = "(open)"


def part(text, name):
    a = text.index("## " + name + "\n"); b = text.find("\n## ", a + 3); return text[a:b if b > 0 else None]


def out(text, cmd, nth=0):
    a = -1
    for _ in range(nth + 1): a = text.index("$ " + cmd, a + 1)
    ls = text[a:].split("\n"); k = next((i for i, l in enumerate(ls[1:], 1) if re.match(r"\$ |\[|## |--- |$", l)), len(ls)); return [l.rstrip() for l in ls[:k]]


ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "x x twenty thirty forty fifty sixty seventy eighty ninety".split()
def say(n): return ONES[n] if n < 20 else TENS[n // 10] + ("-" + ONES[n % 10] if n % 10 else "") if n < 100 else ONES[n // 100] + " hundred" + (" " + say(n % 100) if n % 100 else "")
def maybe(f):
    try: return f()
    except (ValueError, IndexError, StopIteration, TypeError, AttributeError): return OPEN


def pods(ls): return "\n".join([ls[0], f"{'NAME':<27}READY   STATUS"] + [f"{c[0]:<27}{c[1]:<8}{c[2]}" for c in (l.split() for l in ls[2:])])
def crowd(p, t=None): return "\n".join(re.sub(r"^ ?( *\d+ s) +(ready: +\d+) +", r"\1  \2  ", l) for l in out(part(t or FILM, p), "python3 crowd.py 12") if re.match(r"\$|  ? ?\d+ s   ready", l))
def last(p, t=None): return int(re.findall(r"^ *(\d+) s +ready: 12", part(t or FILM, p), re.M)[-1])
def cloud(p): x = part(FILM, p); return x[x.index("--- cloud.log\n") + 14:].split("\n---")[0].split("\n")
def new(p, before):
    """The lines of the stand-in that came in this part."""
    old = cloud(before); return "\n".join(l for l in cloud(p) if l not in old)
runs = lambda name: [last(f"{name}, run {i}", t) for t in (MORE, AGAIN) for i in (1, 2, 3)]
idle = maybe(lambda: re.search(r"recipes-worker +([\d.]+)%", part(FILM, "full on paper"))[1])
NO, WITH = maybe(lambda: runs("no reserve") + [last("a machine comes")]), maybe(lambda: runs("with a reserve") + [last("the crowd again")])
rng = lambda x: OPEN if x == OPEN else f"{min(x)} to {max(x)}" if min(x) < max(x) else str(x[0])
pdb = lambda p: maybe(lambda: (lambda c: f"$ kubectl get pdb\nNAME       ...   ALLOWED DISRUPTIONS\nbookshop   ...   {c[3]}")(out(part(FILM, p), "kubectl get pdb")[2].split()))
def grace(g): return [float(x) for x in re.findall(r"\[([\d.]+) s\]", part(GRACE, f"grace period {g}"))]
def gracetext():
    a, b = grace(0), grace(1); slow = sorted(x for x in a if x > 15)
    return f"We tried it with {say(len(a))} crowds. In {say(len(slow))} of them, the twelve copies were not ready after {int(slow[0] // 10 * 10)} seconds. In an earlier run, one copy stayed `Pending` for more than five minutes, although its place was free. We do not know the reason.\n\nWith one second, all {say(len(b))} crowds were ready after {math.ceil(max(b))} seconds or less. The documentation asks for zero or a small number, so test yours."
V = {
    "GRACETEXT": maybe(gracetext),
    "ALLOC": maybe(lambda: "$ kubectl describe node recipes-worker\n...\nAllocated resources:\n  ...\n  Resource   Requests\n  --------   --------\n  cpu        " + re.search(r"^  cpu +(1100m \(100%\))", FILM, re.M)[1] + "   ..."),
    "STATS": f"$ docker stats --no-stream recipes-worker\n...  NAME             CPU %   ...\n...  recipes-worker   {idle}%   ...",
    "IDLE": maybe(lambda: str(round(float(idle)))),
    "IDLE3": maybe(lambda: "{}, {} and {}".format(*[round(float(x)) for x in re.findall(r"recipes-worker +([\d.]+)%", part(FILM, "full on paper"))])),
    "PENDING": maybe(lambda: re.sub(r" +(READY|0/1) +", "  ...  ", pods(out(FILM, "kubectl get pods --field-selector"))).replace("NAME  ...", "NAME" + " " * 22 + "...")),
    "EVENT": "... 0/3 nodes are available:\n1 node(s) had untolerated taint(s),\n2 Insufficient cpu. ...",
    "CROWD1": maybe(lambda: crowd("a machine comes")),
    "LOG1": maybe(lambda: "\n".join(cloud("a machine comes"))),
    "CROWD2": maybe(lambda: crowd("the crowd again")),
    "RESERVE": maybe(lambda: pods(out(FILM, "kubectl get pods -l app=reserve"))),
    "LOGRES": maybe(lambda: new("the reserve", "the crowd goes")),
    "LOG2": maybe(lambda: new("the crowd again", "the reserve")),
    "EVENING": maybe(lambda: new("the evening ends", "the crowd again")),
    "NIGHT": maybe(lambda: next(l for l in cloud("the night, with a rule for eight") if "budget" in l).replace("machines, but", "machines,\n          but")),
    "GOES": maybe(lambda: new("one may be away", "the night, with a rule for eight")),
    "PDB8": pdb("the night, with a rule for eight"), "PDB1": pdb("one may be away"),
    "MOST": maybe(lambda: re.search(r"\S+  (\d+ Pods wait for a place\. But 3 .*)", MORE)[1]),
    "NORANGE": rng(NO), "WITHRANGE": rng(WITH),
}
W1, W2 = maybe(lambda: last("a machine comes")), maybe(lambda: last("the crowd again"))
v = lambda x: OPEN if x == OPEN else say(round(float(x)))
NIGHTPODS = maybe(lambda: re.findall(r"^bookshop-\S+ 1/1 Running (recipes-\S+)$", part(FILM, "the night, with a rule for eight").split("$ kubectl get pdb")[0], re.M))
VOICE = {"NW": say(NIGHTPODS.count("recipes-worker")), "NW2": say(NIGHTPODS.count("recipes-worker2")), "IDLEV": v(idle), "W1V": v(W1), "W2V": v(W2), "W1N": str(W1), "W2N": str(W2), "PODNAME": maybe(lambda: re.search(r"^(bookshop-\S+) +0/1 +Pending", FILM, re.M)[1])}
FIG = {"no": max(NO) if NO != OPEN else 80, "with": max(WITH) if WITH != OPEN else 5}
if __name__ == "__main__":
    for k, x in {**V, **VOICE}.items(): print(f"[{k}] {x}")
