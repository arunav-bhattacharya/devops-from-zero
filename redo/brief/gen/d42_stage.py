"""The lesson diagram of d42, "Settings: ConfigMap and Secret": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d42_stage.py      writes redo/content/stage/d42.stage.json (only the object `stage`)

The map, the same places in each step:
  left           Sam with his laptop
  middle         the API server
  right          the ConfigMap (outer): a form with the name of the list and the delivery price. The Secret (inner) as a safe, when the step speaks of it
  below          the servers web-1 and web-2 with the copies of the shop

A copy: orange = the old price (4 euros), green = the new price, grey = a copy that waits, red = gone. The restaurant of the film is not in the diagram.
Nodes, places and links are as in d41_stage.py. The run behind it has one node: redo/brief/runs/d42.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d42.stage.json"
BASE = ["post", "pl", "pc", "pd", "p1", "p2", "sam", "conf", "n1", "n2"]
LINK = ["sam", "conf", "n1", "n2"]

THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "API server", "opts": {"on": "api"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pc": {"kind": "LinkPoint", "at": [-2, 0], "phone": [-2, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "sam": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Sam", "opts": person("Sam", hold="laptop")},
    "safe": {"kind": "Vault", "at": [-2, 10], "phone": [-10, 7], "name": "Secret", "tag": "over"},
    "conf": {"kind": "Form", "at": [2, 13], "phone": [0, 10], "name": "ConfigMap", "opts": {"scale": 1.35, "rows": [{}, {}]}},
    "n1": {"kind": "ClusterNode", "at": [1, -11], "phone": [1, -10], "name": "web-1"},
    "n2": {"kind": "ClusterNode", "at": [11, -1], "phone": [10, -1], "name": "web-2"},
}
LINKS = {"sam": ["sam", "pl", "both"], "conf": ["pd", "conf", "both"], "n1": ["p1", "n1", "both"], "n2": ["p2", "n2", "both"]}
SLOTS = {
    "sam": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "conf": {"wide": [210, 32], "phone": [140, 39]},
    "n1": {"wide": [-140, 180], "phone": [-126, 175]},
    "n2": {"wide": [140, 180], "phone": [126, 175]},
}
SEND = [("sam", "mine"), ("conf", "mine", 900)]


def node(pods=""):
    """one letter for each copy: o (old price), n (new price), w (waits), x (gone)"""
    return {"pods": [{"o": "on", "n": "new", "w": "plan", "x": "lost"}[c] for c in pods], "kubelet": True}


def rows(*r): return {"rows": [({"label": x} if x else {}) for x in r]}


FOUR, SIX = rows("price: 4", ""), rows("price: 6", "")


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
    step("Three copies, two prices", [
        beat("The shop has three copies, and all of them are healthy.", None,
             ["n1", "n2"], [], [("n1", "2 healthy copies", "mint"), ("n2", "1 healthy copy", "mint")]),
        beat("The two copies on web-1 say that the delivery costs 4 euros.", "The two copies on web one say that the delivery costs four euros.",
             ["n1"], [("n1", "back", 0, "back")], [("n1", "4 euros", "danger")]),
        beat("The copy on web-2 is younger, and it says 6 euros.", "The copy on web two is younger, and it says six euros.",
             ["n2"], [("n2", "back", 0, "back")], [("n2", "6 euros", "mint")]),
        beat("Sam wrote the 6 into the ConfigMap two days ago.", "Sam wrote the six into the config map two days ago.",
             ["conf"], [], [("conf", "2 days ago", "sand")]),
    ], ("warn", "The trap", "The new price is in the cluster, but two copies do not have it."), n1=node("oo"), n2=node("n"), conf=SIX),

    step("From the list into the app", [
        beat("Sam sends a ConfigMap with the delivery price: 4 euros.", "Sam sends a config map with the delivery price, four euros.",
             ["sam", "conf"], SEND, [("sam", "shop-config.yaml", "violet")], conf=FOUR),
        beat("The Deployment of the shop names this list with envFrom.", "The deployment of the shop names this list with env from.",
             ["post"], [], [("post", "envFrom", "violet")]),
        beat("On each server, the kubelet reads the list and makes the containers.", "On each server, the cube let reads the list and makes the containers.",
             ["n1", "n2"], [("conf", "back", 0, "back"), ("n1", "msg", 900), ("n2", "msg", 900)], [("n1", "DELIVERY_PRICE=4", "sand"), ("n2", "DELIVERY_PRICE=4", "sand")], n1=node("oo"), n2=node("o")),
        beat("Each app reads its variable one time, when it starts.", None,
             ["n1", "n2"], [], [("n1", "4 euros", "mint"), ("n2", "4 euros", "mint")]),
    ], ("insight", "Key idea", "The Deployment has the name of the list, and no value."), n1=node(), n2=node(), conf=rows("", "")),

    step("The change stops at the list", [
        beat("Sam writes 6 into the list, and Kubernetes says: configured.", "Sam writes six into the list, and Kubernetes says, configured.",
             ["sam", "conf"], SEND, [("sam", "configured", "sand")], conf=SIX),
        beat("No copy starts again, so all three still say 4 euros.", "No copy starts again, so all three still say four euros.",
             ["n1", "n2"], [], [("n1", "still 4 euros", "danger"), ("n2", "still 4 euros", "danger")]),
        beat("In the night, the copy on web-2 goes away.", "In the night, the copy on web two goes away.",
             ["n2"], [("n2", "kill")], [("n2", "one copy is gone", "danger")], n2=node("x")),
        beat("The new copy reads the list of today, and it says 6 euros.", "The new copy reads the list of today, and it says six euros.",
             ["n2", "conf"], [("conf", "back", 0, "back"), ("n2", "msg", 900)], [("n2", "a new copy: 6 euros", "mint")], n2=node("n")),
    ], ("insight", "Key idea", "The start of the container decides which value a copy has."), n1=node("oo"), n2=node("o"), conf=FOUR),

    step("Start all copies again", [
        beat("Sam sends one more command: kubectl rollout restart.", "Sam sends one more command, cube control rollout restart.",
             ["sam"], [("sam", "req")], [("sam", "rollout restart", "violet")]),
        beat("The Deployment replaces the first old copy, and the shop stays open.", None,
             ["n1"], [("n1", "msg")], [("n1", "one is new", "sand")], n1=node("no")),
        beat("Then it replaces the other copies, one after the other.", None,
             ["n1", "n2"], [("n1", "msg"), ("n2", "msg", 900)], [("n1", "both are new", "mint"), ("n2", "new too", "mint")], n1=node("nn")),
        beat("Now all three copies have the same price: 6 euros.", "Now all three copies have the same price, six euros.",
             ["n1", "n2"], [], [("n1", "6 euros", "mint"), ("n2", "6 euros", "mint")]),
    ], ("tip", "Do this", "After each change of the list, start the copies again."), n1=node("oo"), n2=node("n"), conf=SIX),

    step("A file changes with no new start", [
        beat("Sam starts one test copy on web-2 with the list as a folder.", "Sam starts one test copy on web two with the list as a folder.",
             ["sam", "n2"], [("sam", "mine"), ("n2", "msg", 900)], [("n2", "variable 4, file 4", "sand")], n2=node("o")),
        beat("Then he writes 6 into the list, and he waits.", "Then he writes six into the list, and he waits.",
             ["sam", "conf"], SEND, [("conf", "4 becomes 6", "violet")], conf=SIX),
        beat("After about one minute, the kubelet changes the file in the container.", "After about one minute, the cube let changes the file in the container.",
             ["n2"], [("conf", "back", 0, "back"), ("n2", "msg", 900)], [("n2", "variable 4, file 6", "mint")]),
        beat("The app shows 6 only because it opens the file again.", "The app shows six only because it opens the file again.",
             ["n2"], [], [("n2", "the page says 6 euros", "mint")]),
    ], ("insight", "Key idea", "A file can change in a running container. A variable cannot."), n1=node(), n2=node(), conf=FOUR),

    step("A new list for a new price", [
        beat("Sam sends a Deployment that names a new list: shop-config-2.", "Sam sends a deployment that names a new list, shop config two.",
             ["sam"], [("sam", "mine")], [("sam", "shop-config-2", "violet")]),
        beat("This list is not there, so one new copy waits.", None,
             ["n2"], [("n2", "msg")], [("n2", "the new copy waits", "danger")], n2=node("nw")),
        beat("He sends the list with 5 euros, and all copies change.", "He sends the list with five euros, and all copies change.",
             ["n1", "n2"], SEND, [("n1", "5 euros", "mint"), ("n2", "5 euros", "mint")], conf=rows("price: 6", "2: price 5"), n2=node("n")),
        beat("An undo brings back the old name, and the old list is still there.", None,
             ["sam", "conf"], [("sam", "req")], [("sam", "rollout undo", "violet"), ("n1", "6 euros again", "mint"), ("n2", "6 euros again", "mint")]),
    ], ("tip", "Do this", "Send the new list first, and then the Deployment."), n1=node("nn"), n2=node("n"), conf=SIX),

    step("A Secret needs protection", [
        beat("The password of the shop goes into a Secret, not into the ConfigMap.", "The password of the shop goes into a secret, not into the config map.",
             ["sam", "safe"], [("sam", "mine")], [("sam", "shop-payment", "violet")]),
        beat("The copies get it in the same way, when they start.", None,
             ["n1", "n2"], [("n1", "msg"), ("n2", "msg")], [("n1", "PAYMENT_PASSWORD", "sand"), ("n2", "PAYMENT_PASSWORD", "sand")]),
        beat("Its form is base64, and each reader can turn this back.", "Its form is base sixty-four, and each reader can turn this back.",
             ["safe"], [], [("post", "base64 is no lock", "danger")]),
        beat("So allow few readers, and turn on encryption at rest.", None,
             ["safe"], [], [("post", "few readers", "mint")]),
    ], ("warn", "The trap", "Without a setting for it, the password lies readable on the disk."), more=["safe"], n1=node("nn"), n2=node("n"), conf=SIX),

    step("When you need which one", [
        beat("Take a variable from a ConfigMap for a short value.", "Take a variable from a config map for a short value.",
             ["conf"], [], [("conf", "short values", "mint")]),
        beat("Take a mounted file for a long text or a value that changes often.", None,
             ["n2"], [], [("n2", "a file from the list", "sand")]),
        beat("Take a Secret for a password, and never put it into Git.", None,
             ["safe"], [], [("sam", "no Secret in Git", "danger")]),
        beat("And after each change, ask all copies, and not only one.", None,
             ["n1", "n2"], [("n1", "req"), ("n2", "req")], [("n1", "6 euros", "mint"), ("n2", "6 euros", "mint")]),
    ], ("next", "Your turn", "Choose one setting. What must happen before a running copy sees a change?"), more=["safe"], n1=node("nn"), n2=node("n"), conf=SIX),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Sam is at the left with his laptop. The API server is in the middle, and the ConfigMap with the delivery price "
           "is at the right. Below are two servers with three copies of the shop. In two steps, a safe for the Secret stands at the back.",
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
