"""The lesson diagram of d78, "Update a cluster that is in use": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d78_stage.py      writes redo/content/stage/d78.stage.json (only the object `stage`)

The map, the same places in each step:
  left           Nina with her laptop
  middle         the API server
  right          the rule of the order app (outer), and a dial: the lost orders (inner)
                 In the last step, the new machine worker3 stands at the place of the rule
  below          the machines worker and worker2 with the copies of the order app

A copy: orange = it works, green = new, grey = not ready, red or empty = gone. The hotel of the film is not in the diagram.
Nodes, places and links are as in d43_stage.py.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d78.stage.json"
BASE = ["post", "pl", "pc", "pd", "p1", "p2", "nina", "rule", "gauge", "n1", "n2"]
LINK = ["nina", "rule", "n1", "n2"]

THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "API server", "opts": {"on": "api"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pc": {"kind": "LinkPoint", "at": [-2, 0], "phone": [-2, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "nina": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Nina", "opts": person("Nina", hold="laptop")},
    "gauge": {"kind": "Gauge", "at": [-4, 8], "phone": [-10, 7], "name": "Lost orders", "tag": "over", "opts": {"scale": 1.25, "value": 0.03}},
    "rule": {"kind": "Form", "at": [2, 13], "phone": [0, 10], "name": "The file", "opts": {"scale": 1.35, "rows": [{}, {}]}},
    "n3": {"kind": "ClusterNode", "at": [2, 11], "phone": [0, 10], "name": "worker3"},
    "n1": {"kind": "ClusterNode", "at": [1, -11], "phone": [1, -10], "name": "worker"},
    "n2": {"kind": "ClusterNode", "at": [11, -1], "phone": [10, -1], "name": "worker2"},
}
LINKS = {"nina": ["nina", "pl", "both"], "rule": ["pd", "rule", "both"], "n1": ["p1", "n1", "both"], "n2": ["p2", "n2", "both"], "n3": ["pd", "n3", "both"]}
SLOTS = {
    "nina": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "rule": {"wide": [210, 32], "phone": [140, 32]},
    "gauge": {"wide": [-48, -87], "phone": [98, -124]},
    "n1": {"wide": [-140, 180], "phone": [-126, 175]},
    "n2": {"wide": [140, 180], "phone": [126, 175]},
}
SEND = [("nina", "mine"), ("rule", "mine", 900)]


def node(pods="", off=False):
    """one letter for each copy: o (it works), n (new), w (not ready), x (gone)"""
    return {"pods": [{"o": "on", "n": "new", "w": "plan", "x": "lost"}[c] for c in pods], "kubelet": not off, "off": off}


def rows(*r): return {"rows": [({"label": x} if x else {}) for x in r]}


def lost(v): return {"value": v}


def beat(say, voice=None, mark=(), move=(), notes=(), **state):
    b = {"say": say}
    if voice: b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes]); b["set"] = state
    return b


def step(title, beats, call, more=(), hide=(), **state):
    out, links = [], [x for x in LINK if x not in hide] + [m for m in more if m in LINKS]
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in links}; b["links"].update({i: "hide" for i in LINKS if i not in links})
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": [x for x in BASE if x not in hide] + list(more), "set": state, "links": {}, "beats": out, "callout": list(call)}


NONE, SPREAD, ONE, TWO, OLD = rows("", ""), rows("spread the copies", ""), rows("1 must stay", ""), rows("2 must stay", ""), rows("policy/v1beta1", "")
STEPS = [
    step("One update stops both copies", [
        beat("The order app has two copies, and both stand on the machine worker.", None,
             ["n1"], [], [("n1", "two copies", "sand"), ("n2", "none", "sand")]),
        beat("At noon, the team must update this machine, and an update stops all its programs.", None,
             ["nina", "n1"], [("nina", "req"), ("n1", "msg", 900)], [("nina", "update worker", "violet"), ("n1", "both must leave", "sand")]),
        beat("So both copies end at the same moment, and new ones start on worker2.", "So both copies end at the same moment, and new ones start on worker two.",
             ["n1", "n2"], [("n1", "kill"), ("n2", "msg", 900)], [("n1", "both gone", "danger"), ("n2", "not ready yet", "sand")], n1=node("xx"), n2=node("ww")),
        beat("Until one of them is ready, each order is lost.", None,
             ["gauge"], [], [("gauge", "6 minutes closed", "danger")], gauge=lost(.95)),
    ], ("warn", "The trap", "Two copies on one machine go together."), n1=node("oo"), n2=node(), rule=NONE),

    step("Close the machine, then empty it", [
        beat("Cordon closes worker2: the scheduler sends no new copy there.", "Cordon closes worker two, the scheduler sends no new copy there.",
             ["nina", "n2"], [("nina", "req"), ("n2", "msg", 900)], [("nina", "kubectl cordon", "violet"), ("n2", "closed", "sand")]),
        beat("Drain sends one request for each Pod: may this one leave?", None,
             ["nina", "post"], [("nina", "req")], [("nina", "kubectl drain", "violet"), ("post", "eviction: yes", "mint")]),
        beat("The copy on worker2 ends, and a new one starts on worker.", "The copy on worker two ends, and a new one starts on worker.",
             ["n1", "n2"], [("n2", "kill"), ("n1", "msg", 900)], [("n2", "empty", "mint"), ("n1", "a new Pod", "mint")], n1=node("on"), n2=node()),
        beat("After the update, worker2 is open again, but no copy comes back.", "After the update, worker two is open again, but no copy comes back.",
             ["n1", "n2"], [("nina", "req"), ("n2", "msg", 900)], [("nina", "kubectl uncordon", "violet"), ("post", "no Pod to place", "sand"), ("n1", "both copies", "danger"), ("n2", "open and empty", "sand")], n1=node("oo")),
    ], ("insight", "Key idea", "The scheduler chooses a machine only when a Pod starts."), n1=node("o"), n2=node("o"), rule=NONE),

    step("A spread rule separates the copies", [
        beat("With no rule, drain empties worker, and both copies leave at once.", None,
             ["n1", "n2"], [("n1", "kill"), ("n2", "msg", 900)], [("n1", "both gone", "danger"), ("n2", "not ready yet", "sand")], n1=node("xx"), n2=node("ww")),
        beat("The counter of Nina shows the lost orders.", None,
             ["gauge"], [], [("gauge", "@NOONLOSTN@ of 300 lost", "danger"), ("n1", "empty", "sand"), ("n2", "ready again", "sand")], gauge=lost(.5), n1=node(), n2=node("nn")),
        beat("She writes a rule into the Deployment: spread the copies over the machines.", None,
             ["nina", "rule"], SEND, [("nina", "orders-spread.yaml", "violet"), ("n2", "both copies", "sand")], rule=SPREAD, n2=node("oo")),
        beat("Two new copies start, and now each machine has one.", None,
             ["n1", "n2"], [("n1", "msg"), ("n2", "msg")], [("n1", "one copy", "mint"), ("n2", "one copy", "mint"), ("gauge", "none lost now", "mint")], n1=node("n"), n2=node("n"), gauge=lost(.03)),
    ], ("warn", "The trap", "The rule counts only at the start of a copy."), n1=node("oo"), n2=node(), rule=NONE),

    step("One copy must stay ready", [
        beat("Both copies stand on worker2 again, but now a budget says: one must stay.", "Both copies stand on worker two again, but now a budget says, one must stay.",
             ["rule", "n2"], [("rule", "back", 0, "back")], [("rule", "2 - 1 = 1 may go", "sand")]),
        beat("Drain asks two times, and it gets one yes and one no.", None,
             ["nina", "post"], [("nina", "req"), ("nina", "req", 500), ("n2", "kill", 1000)], [("nina", "kubectl drain", "violet"), ("post", "1 yes, 1 no", "mint"), ("rule", "1 - 1 = 0 may go", "sand")], n2=node("ox"), n1=node("w")),
        beat("It waits five seconds and asks again, until the new copy is ready.", None,
             ["n1"], [("nina", "req")], [("n1", "ready", "mint"), ("post", "now yes", "mint"), ("rule", "2 - 1 = 1 may go", "sand")], n1=node("n"), n2=node("o")),
        beat("Then the second copy leaves, and no order is lost.", None,
             ["n2", "gauge"], [("n2", "kill"), ("n1", "msg", 900)], [("n2", "empty", "mint"), ("gauge", "0 of 300 lost", "mint")], n1=node("on"), n2=node()),
    ], ("insight", "Key idea", "The budget lets one copy go only when another one is ready."), n1=node(), n2=node("oo"), rule=ONE),

    step("A wrong rule lets drain wait with no end", [
        beat("With two copies, somebody writes that two must stay.", None,
             ["rule"], SEND, [("rule", "2 - 2 = 0 may go", "danger")]),
        beat("Each request gets a no, so drain never ends by itself.", None,
             ["nina", "post"], [("nina", "req"), ("nina", "back", 900, "back")], [("post", "no, and no again", "danger")]),
        beat("With a time limit of 60 seconds, it stops with an error.", "With a time limit of sixty seconds, it stops with an error.",
             ["nina"], [], [("nina", "--timeout=60s", "violet")]),
        beat("But a machine that dies asks nobody, so no rule can save its copy.", None,
             ["n2"], [("n2", "kill")], [("n2", "no power", "danger"), ("n1", "one copy lives", "mint"), ("post", "nobody asked", "sand"), ("rule", "1 must stay", "sand"), ("nina", "nothing to do", "sand")], n2=node("x", off=True), rule=ONE),
    ], ("tip", "Do this", "Have one copy more than the number that must stay."), n1=node("o"), n2=node("o"), rule=TWO),

    step("The control plane goes first", [
        beat("The control plane has version 1.37, and the machines still have 1.36.", "The control plane has version one point thirty-seven, and the machines still have one point thirty-six.",
             ["n1", "n2"], [], [("post", "1.37", "mint"), ("n1", "1.36", "sand"), ("n2", "1.36", "sand")]),
        beat("The kubelet on each machine asks it: which Pods are mine?", "The cube let on each machine asks it, which pods are mine?",
             ["n1", "n2"], [("n1", "back", 0, "back"), ("n2", "back", 0, "back")], []),
        beat("A new control plane knows the old questions, so it can answer.", None,
             ["post"], [("n1", "msg"), ("n2", "msg")], [("post", "I know this question", "mint")]),
        beat("A newer machine can ask a question that nobody here knows.", None,
             ["n1"], [("n1", "back", 0, "back")], [("n1", "1.38: not allowed", "danger"), ("post", "I do not know this", "danger")]),
    ], ("insight", "Key idea", "A machine may be three minor versions older, but never newer."), n1=node("o"), n2=node("o"), rule=ONE),

    step("An old form of a file gets a no", [
        beat("The first line of each file names the version of its form.", None,
             ["rule"], [], [("rule", "apiVersion", "sand")]),
        beat("An old project still has the form policy/v1beta1.", "An old project still has the form policy, v one beta one.",
             ["nina", "rule"], [("nina", "mine")], [("nina", "receipts-rule.yaml", "violet")]),
        beat("The API server does not know this form any more, so it refuses the file.", None,
             ["post"], [("nina", "mine"), ("nina", "back", 900, "back")], [("post", "no matches for kind", "danger")]),
        beat("Nina finds it before the update with a dry run, and writes policy/v1.", "Nina finds it before the update with a dry run, and writes policy, v one.",
             ["nina", "rule"], SEND, [("nina", "--dry-run=server", "violet"), ("post", "good, nothing stored", "mint")], rule=rows("policy/v1", "")),
    ], ("tip", "Do this", "Check all files on a test cluster with the new version."), n1=node("o"), n2=node("o"), rule=OLD),

    step("The new machine takes over, and the shop is open", [
        beat("Nina opens the new machine worker3, and then she drains worker.", "Nina opens the new machine worker three, and then she drains worker.",
             ["nina", "n3"], [("nina", "req"), ("n3", "msg", 900)], [("nina", "drain worker", "violet"), ("post", "1 must stay", "sand")]),
        beat("The copy on worker ends, and a new one starts on worker3.", "The copy on worker ends, and a new one starts on worker three.",
             ["n1", "n3"], [("n1", "kill"), ("n3", "msg", 900)], [("n1", "empty", "mint")], n1=node(), n3=node("n")),
        beat("The copy on worker2 takes all orders in this time.", "The copy on worker two takes all orders in this time.",
             ["n2", "gauge"], [], [("n2", "still ready", "mint"), ("gauge", "0 of 450 lost", "mint")]),
        beat("Now worker can go, and worker2 has its turn on a later day.", "Now worker can go, and worker two has its turn on a later day.",
             ["n1"], [], [("n1", "switched off", "sand"), ("n2", "next", "sand")], n1=node(off=True), n3=node("o")),
    ], ("next", "Your turn", "Which of your apps has all its copies on one machine?"), more=["n3"], hide=["rule"], n1=node("o"), n2=node("o"), n3=node()),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Nina is at the left with her laptop. The API server is in the middle, and the file with the rule is at the right. "
           "Behind it, a dial shows the lost orders. Below are two machines with the two copies of the order app. In the last step, a new machine stands at the right.",
    "legend": [["a command", "req"], ["the file", "mine"], ["an order of the cluster", "msg"], ["an answer or a question", "back"], ["a copy goes", "kill"]],
    "view": {"wide": [-275, -136, 550, 344], "phone": [-207, -170, 414, 376]},
    "slots": SLOTS, "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": a[2] if len(a) > 2 else "end", "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    from d78_values import VOICE
    t = json.dumps(STAGE, ensure_ascii=False, indent=1)
    for k, v in VOICE.items(): t = t.replace(f"@{k}@", v)
    OUT.write_text(t + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if any(not 6 <= w <= 16 for w in n) else "")
