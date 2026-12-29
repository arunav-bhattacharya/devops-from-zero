"""The lesson diagram of d40, "New versions with a Deployment": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d40_stage.py      writes redo/content/stage/d40.stage.json (only the object `stage`)

The map, the same places in each step:
  left           Sam with his laptop, where the file and the commands come from
  middle         the API server, the one door of the cluster
  right          the Deployment (outer): a form with one row for each ReplicaSet, "version: number of copies". The basket (inner), when the step speaks of it
  below          the nodes web-1 and web-2 with the copies of the shop

A copy: orange = version 1.1, violet = version 1.2 (as in the film), grey = a copy that is not ready. The bridge of the film is not in the diagram.
Nodes, places and links are as in d38_stage.py and d39_stage.py. The run behind it (one node): redo/brief/runs/d40.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d40.stage.json"
BASE = ["post", "pl", "pc", "pd", "p1", "p2", "sam", "dep", "n1", "n2"]
LINK = ["sam", "dep", "n1", "n2"]

THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "API server", "opts": {"on": "api"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pc": {"kind": "LinkPoint", "at": [-2, 0], "phone": [-2, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "sam": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Sam", "opts": person("Sam", hold="laptop")},
    "basket": {"kind": "Cylinder", "at": [-2, 10], "phone": [-10, 7], "name": "Basket", "tag": "over", "opts": {"rx": 24, "h": 24, "icon": "database"}},
    "dep": {"kind": "Form", "at": [2, 13], "phone": [0, 10], "name": "Deployment", "opts": {"scale": 1.35, "rows": [{}, {}]}},
    "n1": {"kind": "ClusterNode", "at": [1, -11], "phone": [1, -10], "name": "web-1"},
    "n2": {"kind": "ClusterNode", "at": [11, -1], "phone": [10, -1], "name": "web-2"},
}
LINKS = {"sam": ["sam", "pl", "both"], "dep": ["pd", "dep", "both"], "n1": ["p1", "n1", "both"], "n2": ["p2", "n2", "both"]}
SLOTS = {
    "sam": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "dep": {"wide": [210, 32], "phone": [140, 39]},
    "n1": {"wide": [-140, 180], "phone": [-126, 175]},
    "n2": {"wide": [140, 180], "phone": [126, 175]},
}
SEND, STORE = ("sam", "mine"), ("dep", "mine", 900)


def node(pods=""):
    """one letter for each copy: o (version 1.1), n (version 1.2), p (not ready), x (lost)"""
    return {"pods": [{"o": "on", "n": "purple", "p": "plan", "x": "lost"}[c] for c in pods], "kubelet": True}


def sets(old, new=None, mo=None, mn=None):
    r = [{"label": f"1.1: {old}", **({"mark": mo} if mo else {})}, {**({} if new is None else {"label": f"1.2: {new}"}), **({"mark": mn} if mn else {})}]
    return {"rows": r}


def beat(say, voice=None, mark=(), move=(), notes=(), **state):
    b = {"say": say}
    if voice: b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes]); b["set"] = state
    return b


def step(title, beats, rule, more=(), **state):
    out = []
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in LINK}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": BASE + list(more), "set": state, "links": {}, "beats": out, "callout": list(rule)}


STEPS = [
    step("Success, and nobody can pay", [
        beat("Sam sent version 1.2, and three new copies run on the two servers.", "Sam sent version one point two, and three new copies run on the two servers.",
             ["n1", "n2"], [SEND, ("n1", "msg", 1200), ("n2", "msg", 1200)], [("sam", "version 1.2", "violet")]),
        beat("He asks for a report, and the answer is success.", None,
             ["sam"], [("sam", "req"), ("sam", "back", 1200)], [("sam", "success", "mint")]),
        beat("But no copy finds the basket, so each payment ends with an error.", None,
             ["n1", "n2"], [], [("n1", "payment: error 500", "danger"), ("n2", "payment: error 500", "danger")]),
        beat("The report counts the copies, and it does not know what a payment is.", None,
             ["dep"], [], [("dep", "3 of 3 copies", "sand")]),
    ], ("warn", "The trap", "“Successfully rolled out” does not mean that your app can work."), more=["basket"], n1=node("nn"), n2=node("n"), dep=sets(0, 3)),

    step("The Deployment and its copies", [
        beat("Sam sends a file with the plan: three copies from one template.", None,
             ["sam"], [SEND, STORE], [("sam", "bookshop.yaml", "violet")]),
        beat("The Deployment makes a ReplicaSet, and this one has the number three.", "The Deployment makes a replica set, and this one has the number three.",
             ["dep"], [], [("dep", "1 ReplicaSet", "violet")], dep=sets(3)),
        beat("The kubelets start three copies, and all have the same settings.", "The cube-lets start three copies, and all have the same settings.",
             ["n1", "n2"], [("n1", "msg"), ("n2", "msg")], [("n1", "2 copies", "mint"), ("n2", "1 copy", "mint")], n1=node("oo"), n2=node("o")),
        beat("When one copy is lost, the ReplicaSet makes a new one.", "When one copy is lost, the replica set makes a new one.",
             ["n2"], [("n2", "back", 0, "back"), ("n2", "msg", 1400)], [("n2", "lost, and made again", "sand")], n2=node("xo")),
    ], ("insight", "Key idea", "One template, one ReplicaSet, and as many equal Pods as you want."), n1=node(), n2=node(), dep={"rows": [{}, {}]}),

    step("One copy after the other", [
        beat("Sam changes the template, so a second ReplicaSet comes, with the number one.", "Sam changes the template, so a second replica set comes, with the number one.",
             ["dep"], [SEND, STORE, ("n2", "msg", 1700)], [("dep", "1.1: 3, 1.2: 1", "violet"), ("n2", "4 copies in all", "sand")], dep=sets(3, 1), n2=node("on")),
        beat("The new copy is ready, and one old copy goes.", None,
             ["n1"], [("n2", "back", 0, "back"), ("n1", "kill", 1300)], [("n1", "1 old copy goes", "sand"), ("n2", "ready", "mint"), ("dep", "1.1: 2, 1.2: 1", "violet")], dep=sets(2, 1), n1=node("o")),
        beat("Then the same again, until all three copies are new.", None,
             ["n1", "n2"], [("n1", "msg"), ("n2", "kill", 900)], [("n1", "2 new copies", "mint"), ("n2", "1 new copy", "mint"), ("dep", "1.1: 0, 1.2: 3", "violet")], dep=sets(0, 3), n1=node("nn"), n2=node("n")),
        beat("The old ReplicaSet stays with the number zero, for the way back.", "The old replica set stays with the number zero, for the way back.",
             ["dep"], [], [("dep", "1.1 stays, with 0", "violet")]),
    ], ("insight", "Key idea", "Only a change in the template starts a rollout."), n1=node("oo"), n2=node("o"), dep=sets(3)),

    step("What ready means", [
        beat("The container of a new copy starts, and the kubelet reports: ready.", "The container of a new copy starts, and the cube-let reports, ready.",
             ["n2"], [("n2", "back", 0, "back")], [("n2", "ready after 0 seconds", "sand")]),
        beat("But the shop needs three seconds before it can answer.", None,
             ["n2"], [], [("n2", "no answer yet", "danger")]),
        beat("And it does not find its basket. Nobody asks for this.", None,
             ["basket"], [], [("n2", "no basket", "danger")]),
        beat("So a good old copy goes, because the plan counts only the word ready.", None,
             ["n1"], [("n1", "kill")], [("n1", "a good copy is gone", "danger")], n1=node("o"), dep=sets(2, 1)),
    ], ("warn", "The trap", "With no check, ready means only that the container started."), more=["basket"], n1=node("oo"), n2=node("on"), dep=sets(3, 1)),

    step("Go back", [
        beat("Customers wait, so Sam sends one command: undo.", None,
             ["sam"], [("sam", "req"), ("dep", "req", 900)], [("sam", "rollout undo", "violet")]),
        beat("The old ReplicaSet still has its template, so its number goes up again.", "The old replica set still has its template, so its number goes up again.",
             ["dep"], [("n1", "msg", 700), ("n2", "msg", 700)], [("dep", "1.1 comes back", "mint")], dep=sets(1, 3), n2=node("no")),
        beat("The bad copies go, and the payments are good again.", None,
             ["n1", "n2"], [("n1", "kill"), ("n2", "kill")], [("n1", "payment good", "mint"), ("n2", "payment good", "mint")], dep=sets(3, 0), n1=node("oo"), n2=node("o")),
        beat("In the history, version 1.1 now has the number 3 in place of 1.", "In the history, version one point one now has the number three in place of one.",
             ["dep"], [], [("dep", "revision 3", "violet")]),
    ], ("tip", "Do this", "Go back first, and look for the fault after that."), n1=node("nn"), n2=node("n"), dep=sets(0, 3)),

    step("The bad version again", [
        beat("Sam sends version 1.2 again, now with a check, and one new copy starts.", "Sam sends version one point two again, now with a check, and one new copy starts.",
             ["n2"], [SEND, STORE, ("n2", "msg", 1700)], [("n2", "a new copy, not ready", "sand")], dep=sets(3, 1), n2=node("op")),
        beat("The kubelet asks this copy, and the copy looks for its basket.", "The cube-let asks this copy, and the copy looks for its basket.",
             ["n2", "basket"], [], [("n2", "no basket: 503", "danger")]),
        beat("The copy is not ready, so the three old copies stay.", None,
             ["n1"], [("n2", "back", 0, "back")], [("n1", "payment good", "mint"), ("dep", "the rollout waits", "sand")]),
        beat("Sam corrects the name. Now the basket answers, and the copies change.", None,
             ["basket"], [SEND, STORE, ("n1", "msg", 1700), ("n2", "msg", 1700)], [("sam", "the correct name", "mint"), ("n1", "ready", "mint"), ("n2", "ready", "mint"), ("dep", "complete", "mint")],
             dep=sets(0, 3), n1=node("nn"), n2=node("n")),
    ], ("insight", "Key idea", "A copy that is not ready stops the rollout, and the old copies go on."), more=["basket"], n1=node("oo"), n2=node("o"), dep=sets(3, 0)),

    step("Two versions, or a gap", [
        beat("In a rolling update, old and new copies work side by side.", None,
             ["n2"], [("n2", "msg")], [("n2", "1.1 and 1.2 together", "sand")], n2=node("on"), dep=sets(3, 1)),
        beat("Both use the same data, so the two versions must understand it.", None,
             ["basket"], [], []),
        beat("Recreate is the other way: it stops all old copies first.", None,
             ["n1", "n2"], [("n1", "kill"), ("n2", "kill")], [("n1", "empty", "danger"), ("n2", "empty", "danger")], n1=node(), n2=node(), dep=sets(0, 0)),
        beat("Only then do the new copies start, and before that, nobody gets an answer.", None,
             ["n1", "n2"], [("n1", "msg"), ("n2", "msg")], [("n1", "a gap of some seconds", "sand"), ("n2", "a gap of some seconds", "sand")], n1=node("nn"), n2=node("n"), dep=sets(0, 3)),
    ], ("insight", "Key idea", "You choose: two versions for some seconds, or no version for some seconds."), more=["basket"], n1=node("oo"), n2=node("o"), dep=sets(3)),

    step("When you need it", [
        beat("A small tool can have one copy and a short break.", None,
             ["n1"], [], [("n1", "1 copy is enough", "sand")]),
        beat("An app for customers has two copies or more, and a check.", None,
             ["n1", "n2"], [("n1", "msg"), ("n2", "msg")], [("n1", "ready", "mint"), ("n2", "ready", "mint")], n1=node("oo"), n2=node("o"), dep=sets(3)),
        beat("After each new version, wait for the report, with a time limit.", None,
             ["sam"], [("sam", "req"), ("sam", "back", 1300)], [("sam", "timed out", "danger"), ("n2", "1 is not ready", "danger")], n2=node("op"), dep=sets(3, 1)),
        beat("Kubernetes only waits. You repair the version, or you go back.", None,
             ["sam"], [("sam", "req")], [("sam", "repair, or undo", "mint")]),
    ], ("next", "Your turn", "Open the file of one Deployment, and look for readinessProbe."), n1=node("o"), n2=node(), dep={"rows": [{"label": "1.1: 1"}, {}]}),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Sam is at the left with his laptop. The API server is in the middle, and the Deployment with its two "
           "ReplicaSets is at the right. Below are two servers with the copies of the shop. In some steps, the basket stands at the back.",
    "legend": [["a command", "req"], ["the file", "mine"], ["an order", "msg"], ["an answer", "back"], ["a copy goes", "kill"]],
    "view": {"wide": [-275, -136, 550, 344], "phone": [-207, -170, 414, 376]},
    "slots": SLOTS, "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": a[2] if len(a) > 2 else "end", "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    OUT.write_text(json.dumps(STAGE, ensure_ascii=False, indent=1) + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if any(not 6 <= w <= 16 for w in n) else "")
