"""The lesson diagram of d82, "Machines that come and go": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d82_stage.py      writes redo/content/stage/d82.stage.json (only the object `stage`)

The map, the same places in each step:
  left           Sam with his laptop
  middle         the control plane with the scheduler
  behind         the node autoscaler (a robot), and a dial: how long the crowd waits
  below, right   three machines. Each box on a machine is up to two copies, so a full machine has two boxes, and one with three copies too (the night of the run: three and one)

A box: orange = the shop works, green = new, pale = waits or starts, purple = placeholders. The bus company of the film is not in the diagram.
Nodes, places and links are as in d78_stage.py.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d82.stage.json"
BASE = ["post", "pl", "pc", "pd", "p1", "p2", "sam", "auto", "gauge", "n1", "n2", "n3"]
LINK = ["sam", "n1", "n2", "n3"]

THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "Scheduler", "opts": {"on": "api"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pc": {"kind": "LinkPoint", "at": [-2, 0], "phone": [-2, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "sam": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Sam", "opts": person("Sam", hold="laptop")},
    "gauge": {"kind": "Gauge", "at": [-4, 8], "phone": [-10, 7], "name": "Wait", "tag": "over", "opts": {"scale": 1.25, "value": 0.03}},
    "n3": {"kind": "ClusterNode", "at": [2, 11], "phone": [0, 10], "name": "worker3"},
    "n1": {"kind": "ClusterNode", "at": [1, -11], "phone": [1, -10], "name": "worker"},
    "n2": {"kind": "ClusterNode", "at": [11, -1], "phone": [10, -1], "name": "worker2"},
}
del THINGS["pc"]; BASE = [b for b in BASE if b not in ("pc", "auto")]
LINKS = {"sam": ["sam", "pl", "both"], "n1": ["p1", "n1", "both"], "n2": ["p2", "n2", "both"], "n3": ["pd", "n3", "both"]}
SLOTS = {
    "sam": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "n3": {"wide": [210, 32], "phone": [140, 39]},
    "gauge": {"wide": [-48, -87], "phone": [98, -124]},
    "n1": {"wide": [-140, 180], "phone": [-126, 175]},
    "n2": {"wide": [140, 180], "phone": [126, 175]},
}


def node(pods="", off=False):
    """one letter for each box of two copies: o (it works), n (new), w (waits), r (placeholders), x (gone)"""
    return {"pods": [{"o": "on", "n": "new", "w": "plan", "x": "lost", "r": "purple"}[c] for c in pods], "kubelet": not off, "off": off}


def wait(v): return {"value": v}


def beat(say, voice=None, mark=(), move=(), notes=(), **state):
    b = {"say": say}
    if voice: b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes]); b["set"] = state
    return b


def step(title, beats, call, **state):
    out = []
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in LINK}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": list(BASE), "set": state, "links": {}, "beats": out, "callout": list(call)}


FULL, OFF = node("oo"), node(off=True)
STEPS = [
    step("A machine is full, and it has nothing to do", [
        beat("Each box here is up to two copies of the shop. So worker has four copies.", None,
             ["n1"], [], [("n1", "4 copies", "sand"), ("n2", "4 copies", "sand"), ("n3", "switched off", "sand")]),
        beat("Each copy asks for 250 parts, and the machine has 1000 for copies.", "Each copy asks for two hundred fifty parts, and the machine has one thousand for copies.",
             ["n1"], [], [("n1", "4 x 250 = 1000", "sand")]),
        beat("So worker is full, although it uses about @IDLEN@ percent of one processor.", "So worker is full, although it uses about @IDLEV@ percent of one processor.",
             ["n1"], [], [("n1", "full, but almost idle", "danger"), ("n2", "full too", "danger")]),
        beat("The scheduler counts only the requests, because a crowd can come at any moment.", None,
             ["post"], [("n1", "back", 0, "back"), ("n2", "back", 0, "back")], [("post", "free: 0 and 0", "sand")]),
    ], ("insight", "Key idea", "A request is a promise, not a measurement."), n1=FULL, n2=FULL, n3=OFF),

    step("Four new copies find no place", [
        beat("The crowd comes, and Sam asks for twelve copies in place of eight.", None,
             ["sam", "post"], [("sam", "req")], [("sam", "12 copies, please", "violet"), ("n3", "switched off", "sand")]),
        beat("The scheduler looks at both machines, but no place is free.", None,
             ["n1", "n2"], [("n1", "back", 0, "back"), ("n2", "back", 0, "back")], [("n1", "full", "danger"), ("n2", "full", "danger")]),
        beat("So four copies wait, and Kubernetes calls this state Pending.", None,
             ["post"], [], [("post", "4 copies: Pending", "danger"), ("gauge", "the crowd waits", "danger")], gauge=wait(.5)),
        beat("Even more copies do not help, because a machine is missing.", None,
             ["n3"], [], [("n3", "needed now", "sand"), ("sam", "Insufficient cpu", "violet")]),
    ], ("warn", "The trap", "A copy starts in seconds. A machine needs minutes."), n1=FULL, n2=FULL, n3=OFF),

    step("A new machine comes for the copies that wait", [
        beat("The node autoscaler sees four copies that wait, and it orders one machine.", None,
             ["post", "n3"], [("n3", "msg")], [("post", "4 wait: order 1", "violet"), ("n3", "ordered", "sand")]),
        beat("On this laptop, a script plays the autoscaler and the cloud.", None,
             ["sam"], [], [("sam", "cloud.py: a stand-in", "violet")]),
        beat("After one minute, worker3 is on and reports that it is ready.", "After one minute, worker three is on and reports that it is ready.",
             ["n3"], [("n3", "back", 0, "back")], [("n3", "ready, 4 places", "mint")], n3=node()),
        beat("The four copies start there, but the crowd waited @W1N@ seconds.", "The four copies start there, but the crowd waited @W1V@ seconds.",
             ["n3", "gauge"], [("n3", "msg")], [("n3", "4 new copies", "mint"), ("gauge", "@W1N@ seconds", "danger"), ("post", "nobody waits", "mint")], n3=node("nn"), gauge=wait(.85)),
    ], ("insight", "Key idea", "The autoscaler sees Pods that wait, not the crowd."), n1=FULL, n2=FULL, n3=OFF, gauge=wait(.5)),

    step("The start of the machine is the longest piece", [
        beat("In a real cloud, the autoscaler sees the copies after ten seconds at most.", None,
             ["post"], [], [("post", "10 seconds at most", "mint"), ("gauge", "a short piece", "mint")], gauge=wait(.08)),
        beat("Then a real computer must start and join the cluster.", None,
             ["n3"], [("n3", "msg")], [("n3", "3 to 4 minutes", "danger"), ("gauge", "the long piece", "danger")], gauge=wait(.8)),
        beat("It has no image yet, so it loads the app over the network.", None,
             ["n3"], [], [("n3", "2,000 MB: 20 s", "sand")], n3=node("ww")),
        beat("A small image makes this piece short, but the machine still needs its minutes.", None,
             ["n3", "gauge"], [], [("n3", "150 MB: 1.5 s", "mint"), ("gauge", "still minutes", "danger")], n3=node("nn")),
    ], ("tip", "Do this", "Measure how long a new machine needs in your cloud."), n1=FULL, n2=FULL, n3=OFF),

    step("Placeholders keep a machine ready", [
        beat("An empty machine does not stay, because the autoscaler takes it away.", None,
             ["n3"], [], [("n3", "nobody needs it", "danger")]),
        beat("So Sam starts four Pods that sleep, and each one asks for one place.", None,
             ["sam"], [("sam", "mine")], [("sam", "reserve.yaml", "violet"), ("post", "4 placeholders wait", "sand"), ("n3", "switched off", "sand")], n3=OFF),
        beat("They wait too, so the autoscaler orders a machine for them.", None,
             ["n3"], [("n3", "msg")], [("n3", "4 placeholders", "mint"), ("post", "nobody waits", "mint")], n3=node("rr")),
        beat("Their priority is minus ten, and the shop has zero, so the shop is stronger.", None,
             ["n1", "n3"], [], [("n3", "priority -10", "sand"), ("n1", "priority 0", "sand"), ("n2", "priority 0", "sand")]),
    ], ("insight", "Key idea", "A free place must look like work, or the machine goes."), n1=FULL, n2=FULL, n3=node()),

    step("The placeholders give their places away", [
        beat("The same crowd comes, and four new copies of the shop need a place.", None,
             ["sam", "post"], [("sam", "req")], [("sam", "12 copies, please", "violet"), ("post", "4 copies wait", "sand"), ("n3", "4 placeholders", "sand")]),
        beat("The scheduler stops the four placeholders, because they are weaker.", None,
             ["n3"], [("n3", "kill")], [("n3", "they must leave", "sand")], n3=node("xx")),
        beat("The shop gets their places, and after @W2N@ seconds, all copies are ready.", "The shop gets their places, and after @W2V@ seconds, all copies are ready.",
             ["n3", "gauge"], [("n3", "msg")], [("n3", "4 new copies", "mint"), ("gauge", "@W2N@ seconds", "mint")], n3=node("nn"), gauge=wait(.12)),
        beat("Now the placeholders wait, and this orders the next machine.", None,
             ["post"], [], [("post", "only the reserve waits", "mint")]),
    ], ("tip", "Do this", "Reserve = copies each minute x minutes of a machine."), n1=FULL, n2=FULL, n3=node("rr")),

    step("A budget with a fixed number keeps a machine on", [
        beat("In the evening, the crowd goes, and the empty machine worker3 is switched off.", "In the evening, the crowd goes, and the empty machine worker three is switched off.",
             ["n3"], [("n3", "kill")], [("n3", "not needed", "sand"), ("n1", "4 copies", "sand"), ("n2", "4 copies", "sand")], n3=OFF),
        beat("At night, four copies are enough: three on worker and one on worker2.", "At night, four copies are enough: three on worker and one on worker two.",
             ["n2"], [("n2", "kill")], [("n1", "3 copies, 1 place free", "sand"), ("n2", "1 copy", "sand"), ("post", "worker2 can go", "sand"), ("n3", "switched off", "sand")], n2=node("o")),
        beat("But a budget says that eight copies must stay, and only four run.", None,
             ["post"], [("n2", "back", 0, "back")], [("post", "4 - 8: nobody may leave", "danger")]),
        beat("With at most one copy away, worker2 gets empty and goes.", "With at most one copy away, worker two gets empty and goes.",
             ["sam", "n2"], [("sam", "mine"), ("n2", "kill", 900)], [("sam", "maxUnavailable: 1", "violet"), ("post", "one may leave", "mint"), ("n2", "switched off", "mint"), ("n1", "full: 4 copies", "mint")],
             n1=node("on"), n2=OFF),
    ], ("warn", "The trap", "A machine that nobody needs costs the same money."), n1=FULL, n2=FULL, n3=node()),

    step("Choose by the load of one week", [
        beat("With the same load every day, a fixed number of machines is simpler.", None,
             ["n1", "n2"], [], [("n1", "always on", "sand"), ("n2", "always on", "sand"), ("n3", "not needed", "sand")]),
        beat("For a crowd at a known hour, order the copies before it.", None,
             ["sam", "n3"], [("sam", "req"), ("n3", "msg", 900)], [("sam", "half an hour before", "violet"), ("n3", "ready at eight", "mint")], n3=node("nn")),
        beat("For a crowd that nobody knows, keep a small reserve.", None,
             ["n3"], [], [("n3", "4 placeholders", "mint"), ("sam", "every day", "violet")], n3=node("rr")),
        beat("And set an alarm for a copy that waits more than five minutes.", None,
             ["post"], [], [("post", "Pending: alarm", "sand")]),
    ], ("next", "Your turn", "Look for the word Pending in your cluster."), n1=FULL, n2=FULL, n3=OFF),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Sam is at the left with his laptop, and the scheduler is in the middle. A dial shows how long the crowd waits. "
           "Two machines with copies of the shop stand below, and a third machine, on or off, stands at the right. Each box on a machine is up to two copies.",
    "legend": [["a wish", "req"], ["a file", "mine"], ["an order of the cluster", "msg"], ["an answer", "back"], ["Pods go", "kill"]],
    "view": {"wide": [-275, -136, 550, 344], "phone": [-207, -170, 414, 376]},
    "slots": SLOTS, "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": a[2] if len(a) > 2 else "end", "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    from d82_values import VOICE, V
    t = json.dumps(STAGE, ensure_ascii=False, indent=1)
    for k, v in {**VOICE, "IDLEN": V["IDLE"]}.items(): t = t.replace(f"@{k}@", v)
    OUT.write_text(t + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if any(not 6 <= w <= 16 for w in n) else "")
