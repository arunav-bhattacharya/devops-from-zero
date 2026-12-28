"""The lesson diagram of d39, "Your first Pod": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d39_stage.py      writes redo/content/stage/d39.stage.json (only the object `stage`)

The map, the same places in each step:
  left           Sam with his laptop, where the file and the commands come from
  middle         the API server, the one door of the cluster
  right          the stored Pod: a form with the two halves spec and status (outer), and the clock of the pauses (inner, only in step 5)
  below          the node with its kubelet (left), and the log of the reader (right)

A container on the node: orange = it runs, grey = it has stopped, green = new. In step 7, the three containers belong to one Pod. The tent of the film is
not in the diagram. The numbers come from redo/brief/runs/d39. Places: see d38_stage.py.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d39.stage.json"
POST = ["post", "pl", "pc", "pd", "p1", "p2"]
BASE = POST + ["sam", "pod", "node", "log"]
LINK = ["sam", "pod", "node", "log"]

THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "API server", "opts": {"on": "api"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pc": {"kind": "LinkPoint", "at": [-2, 0], "phone": [-3, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "sam": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Sam", "opts": person("Sam", hold="laptop")},
    "clock": {"kind": "Stopwatch", "at": [-2, 10], "phone": [-10, 7], "name": "Pause", "tag": "over", "opts": {"value": 0.2}},
    "pod": {"kind": "Form", "at": [2, 13], "phone": [0, 10], "name": "Stored Pod", "opts": {"scale": 1.35, "rows": [{}, {}]}},
    "node": {"kind": "ClusterNode", "at": [1, -11], "phone": [1, -10], "name": "Node"},
    "log": {"kind": "Ledger", "at": [11, -1], "phone": [10, -1], "name": "Log of the reader", "opts": {"scale": 1.2}},
}
LINKS = {"sam": ["sam", "pl", "both"], "pod": ["pd", "pod", "both"], "node": ["p1", "node", "both"], "log": ["log", "p2"]}
SLOTS = {
    "sam": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "pod": {"wide": [210, 32], "phone": [140, 39]},
    "node": {"wide": [-140, 180], "phone": [-126, 175]},
    "log": {"wide": [140, 172], "phone": [126, 170]},
}
SEND, STORE, START, REPORT, READ = ("sam", "mine"), ("pod", "mine", 900), ("node", "msg", 1600), ("node", "back", 0, "back"), ("log", "back", 900)


def node(pods="", off=False):
    """one letter for each container: o (it runs), n (new), x (stopped), p (not started), v (a helper), g (the other Pod)"""
    return {"pods": [{"o": "on", "n": "new", "p": "plan", "x": "stopped", "v": "purple", "g": "blue"}[c] for c in pods], "kubelet": True, "off": off}


def rows(a, b=None, ma=None, mb=None):
    r = [{"label": a, **({"mark": ma} if ma else {})}, {**({"label": b} if b else {}), **({"mark": mb} if mb else {})}]
    return {"rows": r}


def beat(say, voice=None, mark=(), move=(), notes=(), dim=(), **sets):
    b = {"say": say}
    if voice:
        b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes], dim=list(dim))
    b["set"] = sets
    return b


def step(title, beats, rule, more=(), hide=(), **sets):
    out, links = [], [i for i in LINK if i not in hide]
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": [t for t in BASE if t not in hide] + list(more), "set": sets, "links": {i: "hide" for i in hide}, "beats": out, "callout": list(rule)}


STEPS = [
    step("A Pod on your own cluster", [
        beat("Sam asks for one Pod with the reader app.", None,
             ["sam"], [SEND, START], [("sam", "kubectl apply", "mint")]),
        beat("The Pod is a thin box: it has one name, one address, and one container.", None,
             ["node"], [], [("node", "Pod reader, 10.244.0.2", "violet")], node=node("o")),
        beat("Sam looks one time after the start, and the list says Running.", None,
             ["sam"], [REPORT, ("sam", "back", 900)], [("sam", "Running", "mint")]),
        beat("After five seconds the app stops, and Sam does not see it.", None,
             ["node"], [], [("node", "stopped", "danger")], node=node("x")),
    ], ("warn", "The trap", "One look directly after the start proves nothing."), hide=["log"], node=node(), pod=rows("spec")),

    step("The file of a Pod", [
        beat("Sam sends a file with four parts: the rules, the kind, the name, and the spec.", None,
             ["sam"], [SEND], [("sam", "reader.yaml", "violet")]),
        beat("The API server stores it. The spec says what Sam wants.", "The A P I server stores it. The spec says what Sam wants.",
             ["pod"], [STORE], [("pod", "Sam wrote the spec", "violet")], pod=rows("spec")),
        beat("The kubelet starts the container, and it reports what it sees.", "The cube-let starts the container, and it reports what it sees.",
             ["node"], [("node", "msg"), ("node", "back", 1500, "back")], [("node", "the container runs", "mint")], node=node("n")),
        beat("This report is the status, the second half of the stored Pod.", None,
             ["pod"], [("pod", "back")], [("pod", "spec and status", "mint")], pod=rows("spec", "status")),
    ], ("insight", "Key idea", "You write the spec. Kubernetes writes the status."), hide=["log"], node=node()),

    step("Labels and namespaces", [
        beat("The Pod has a label, a small sign with the text app: reader.", "The Pod has a label, a small sign with the text app, reader.",
             ["node"], [], [("node", "app: reader", "violet")]),
        beat("Sam asks for this label, and he gets only the Pods that have it.", None,
             ["sam"], [("sam", "req"), REPORT, ("sam", "back", 1500)], [("sam", "-l app=reader", "mint")]),
        beat("A second Pod with the same name stands in the namespace test.", None,
             ["node"], [("node", "msg")], [("node", "default and test", "sand")], node=node("og")),
        beat("A normal list shows only the namespace default, so the second Pod is not in it.", None,
             ["sam"], [("sam", "req"), ("sam", "back", 1200)], [("sam", "1 of 2 Pods in the list", "sand")]),
    ], ("tip", "Do this", "When a Pod is not in your list, look in all namespaces first."), hide=["log"], node=node("o"), pod=rows("label", "status")),

    step("What Kubernetes checks", [
        beat("Sam sends a file with a wrong field, and the API server refuses it.", "Sam sends a file with a wrong field, and the A P I server refuses it.",
             ["post"], [SEND, ("sam", "kill", 1300)], [("post", "unknown field: imgae", "danger")]),
        beat("Nothing is stored, and nothing starts.", None,
             ["pod"], [], [("pod", "empty", "sand")]),
        beat("Then he sends a file with a wrong setting name, and this file is stored.", None,
             ["pod"], [SEND, STORE], [("pod", "wrong, but stored", "danger"), ("post", "created", "sand")], pod=rows("fields", "setting", "ok", "bad")),
        beat("Only the app knows the correct name, so the fault shows itself in the app.", None,
             ["node"], [("node", "msg")], [("node", "the app stops after 5 s", "danger")], node=node("x")),
    ], ("warn", "The trap", "The answer “created” says nothing about the names of your settings."), hide=["log"], node=node()),

    step("The life of a Pod", [
        beat("The phase is called Pending until the containers of the Pod start. Then comes Running.", None,
             ["node"], [("node", "msg"), ("node", "back", 1400, "back")], [("pod", "Pending, then Running", "violet")], node=node("n")),
        beat("The app stops after five seconds, and the kubelet starts it again at once.", "The app stops after five seconds, and the cube-let starts it again at once.",
             ["node"], [], [("node", "restart 1: at once", "sand")], node=node("n")),
        beat("Then it waits longer and longer: 10, 20, 40, 80 seconds, and 300 at most.", "Then it waits longer and longer: ten, twenty, forty, eighty seconds, and three hundred at most.",
             ["clock"], [], [("node", "stopped, in a pause", "danger")], node=node("x"), clock={"value": 0.8}),
        beat("This pause has the name CrashLoopBackOff, and the phase stays Running.", "This pause has the name crash loop back off, and the phase stays Running.",
             ["pod"], [REPORT, ("pod", "back", 900)], [("pod", "CrashLoopBackOff", "danger")]),
    ], ("insight", "Key idea", "CrashLoopBackOff is a pause, not the fault."), more=["clock"], hide=["log"], node=node("p"), pod=rows("spec", "status")),

    step("Read, find, replace", [
        beat("The events say: the node is good, the image is there, and the container stops.", None,
             ["pod"], [("pod", "back", 0, "back"), ("sam", "back", 1000)], [("pod", "events: BackOff", "sand")]),
        beat("The log of the run before this one has the reason.", None,
             ["log"], [("log", "back"), ("sam", "back", 1200)], [("log", "LIBRARY_HOST is not set", "danger")]),
        beat("Sam corrects the name, but the API server does not change a Pod that exists.", "Sam corrects the name, but the A P I server does not change a Pod that exists.",
             ["post"], [SEND, ("sam", "kill", 1300)], [("post", "Forbidden", "danger")]),
        beat("So he replaces the Pod, and the new one runs with no restart.", None,
             ["node"], [SEND, STORE, START], [("node", "new Pod, 0 restarts", "mint"), ("post", "replaced", "mint"), ("pod", "correct name", "mint"), ("log", "ready on port 8000", "mint")], node=node("n")),
    ], ("tip", "Do this", "Read first the state, then the events, then the log of the run before."), node=node("x"), pod=rows("spec", "status")),

    step("Two helpers in one Pod", [
        beat("The init container runs first and writes the page into a shared folder.", None,
             ["node"], [("node", "msg")], [("node", "Init:0/2", "sand")], node=node("n")),
        beat("Then it stops, and the sidecar starts. The sidecar stays.", None,
             ["node"], [], [("node", "the helper visits runs", "violet")], node=node("xv")),
        beat("After it, the reader starts and shows the page from the folder.", None,
             ["node"], [REPORT], [("node", "2/2 Running", "mint")], node=node("xvo")),
        beat("The sidecar prints each visit, so Sam reads the visits in its log.", None,
             ["log"], [("log", "back"), ("sam", "back", 1200)], [("log", "visit /", "mint")]),
    ], ("insight", "Key idea", "All three containers belong to one Pod: one address, one node, one life."), node=node(), pod=rows("2 helpers", "1 app")),

    step("When a Pod alone is enough", [
        beat("Sam deletes the Pod, and nothing brings it back.", None,
             ["node"], [("sam", "req"), ("node", "kill", 900)], [("node", "empty", "danger")], node=node(), pod=rows("deleted", None, "bad")),
        beat("The kubelet repairs containers, but only in a Pod that is there.", "The cube-let repairs containers, but only in a Pod that is there.",
             ["node"], [], [("node", "nothing to repair", "sand")]),
        beat("For a test, this is fine: Sam sends the file again.", None,
             ["sam"], [SEND, START], [("node", "a test", "mint")], node=node("n"), pod=rows("spec", "status")),
        beat("An app for customers needs a Deployment, because its controller makes new Pods.", None,
             ["post"], [START], [("post", "a Deployment: 3 copies", "mint"), ("node", "3 Pods", "mint")], node=node("onn")),
    ], ("next", "The limit", "A Pod alone has no controller, so nobody replaces it."), hide=["log"], node=node("o"), pod=rows("spec", "status")),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Sam is at the left with his laptop. The API server is in the middle, and the stored Pod is at the right. "
           "Below are the node with the containers and the log of the reader.",
    "legend": [["a command", "req"], ["the file", "mine"], ["an order", "msg"], ["an answer", "back"], ["refused, deleted", "kill"]],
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
