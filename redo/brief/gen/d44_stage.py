"""The lesson diagram of d44, "One door for all apps": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d44_stage.py      writes redo/content/stage/d44.stage.json (only the object `stage`)

The map, the same places in each step:
  left           Nora with her phone, or Sam with his laptop
  middle         the Gateway: the one public door (closed until part 3)
  right          the routes (outer): a form with one row for each app. The disk (inner), from part 7 on
  below          the servers web-1 (the invoice app) and web-2 (the shop)

A copy: orange = the app of now, green = the new version or a new Pod, grey = not there yet, empty = gone. The museum of the film is not in the diagram.
Nodes, places and links are as in d41_stage.py. The run behind it has one node: redo/brief/runs/d44.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d44.stage.json"
# the same Nora as in d60: a blue-grey headscarf in the picture; the kit has none, so long hair and a scarf stand for it
NORA = {"role": "engineer", "cut": "long", "hair": "#5C667A", "scarf": "#5C667A", "shirt": "#BDB7AE", "wears": "jumper", "skin": "mid", "face": "right", "hold": "phone"}
BASE = ["door", "pl", "pc", "pd", "p1", "p2", "routes", "n1", "n2"]
LINK = ["left", "routes", "n1", "n2"]

THINGS = {
    "door": {"kind": "ShopDoor", "at": [0, 0], "phone": [0, 0], "name": "Gateway", "opts": {"closed": True}},
    "door0": {"kind": "ShopDoor", "at": [0, 0], "phone": [0, 0], "name": "Public door", "opts": {"closed": True}},
    "door1": {"kind": "ShopDoor", "at": [0, 0], "phone": [0, 0], "name": "One door"},
    "list": {"kind": "Form", "at": [2, 13], "phone": [0, 10], "name": "The list", "opts": {"scale": 1.35, "rows": [{"label": "invoices"}, {"label": "shop"}]}},
    "sheet": {"kind": "Form", "at": [2, 13], "phone": [0, 10], "name": "Team list", "opts": {"scale": 1.35, "rows": [{}, {}]}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pc": {"kind": "LinkPoint", "at": [-2, 0], "phone": [-2, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "sam": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Sam", "opts": person("Sam", hold="laptop")},
    "nora": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Nora", "opts": NORA},
    "disk": {"kind": "Cylinder", "at": [-4, 8], "phone": [-10, 7], "name": "Disk", "tag": "over"},
    "routes": {"kind": "Form", "at": [2, 13], "phone": [0, 10], "name": "Routes", "opts": {"scale": 1.35, "rows": [{}, {}]}},
    "n1": {"kind": "ClusterNode", "at": [1, -11], "phone": [1, -10], "name": "web-1"},
    "n2": {"kind": "ClusterNode", "at": [11, -1], "phone": [10, -1], "name": "web-2"},
}
LINKS = {"left": ["sam", "pl", "both"], "nl": ["nora", "pl", "both"], "routes": ["pd", "routes", "both"], "list": ["pd", "list", "both"], "n1": ["p1", "n1", "both"], "n2": ["p2", "n2", "both"]}
SLOTS = {
    "left": {"wide": [-210, 20], "phone": [-140, 27]},
    "door": {"wide": [0, 101], "phone": [0, 101]},
    "routes": {"wide": [210, 32], "phone": [140, 39]},
    "disk": {"wide": [-40, -87], "phone": [48, -124]},
    "n1": {"wide": [-140, 180], "phone": [-126, 175]},
    "n2": {"wide": [140, 180], "phone": [126, 175]},
}


def node(pods=""):
    """one letter for each copy: o (the app of now), n (new), w (not there yet), x (gone)"""
    return {"pods": [{"o": "on", "n": "new", "w": "plan", "x": "lost"}[c] for c in pods], "kubelet": True}


def rows(*r): return {"rows": [({"label": x} if x else {}) for x in r]}


NONE, BOTH, WRONG = rows("", ""), rows("invoices", "shop"), rows("invoice", "shop")
OPEN, SHUT = {"closed": False}, {"closed": True}


def beat(say, voice=None, mark=(), move=(), notes=(), add=(), **state):
    b = {"say": say}
    if voice: b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes]); b["set"] = state
    if add: b["add"] = list(add)
    return b


def step(title, who, beats, rule, more=(), swap=(), hide=(), **state):
    """swap: other things at the same place, for example the list before it is called routes; hide: things that are not there yet"""
    swap = dict(swap); out, ids = [], [("nl" if who == "nora" else "left"), *[swap.get(i, i) for i in ("routes",) if i not in hide], "n1", "n2"]
    for b in beats:
        b["mark"] = [who if m == "who" else m for m in b["mark"]]; b["move"] = [[ids[0] if m[0] == "who" else m[0], *m[1:]] for m in b["move"]]
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in ids}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": [swap.get(i, i) for i in BASE if i not in hide] + [who] + list(more), "set": state, "links": {}, "beats": out, "callout": list(rule)}


STEPS = [
    step("A private address helps only inside", "sam", [
        beat("The invoice app runs in a Pod on web-1.", "The invoice app runs in a pod on web one.", ["n1"], [], [("n1", "invoice 1042", "sand")]),
        beat("Its Service has a private address, so other Pods can call it.", None, ["n1", "n2"], [], [("n2", "a call from inside: yes", "mint")]),
        beat("Sam calls the same address from outside, and nobody answers.", None, ["who"], [("who", "req")], [("left", "timed out", "danger")]),
        beat("So each app got a public door, and that makes fourteen.", None, ["door0", "sheet"], [], [("door", "one of 14 doors", "sand"), ("routes", "only 13 lines", "danger")], door0=OPEN),
    ], ("warn", "The trap", "Each public door has a certificate with its own last day."), swap={"door": "door0"}, hide=["routes"], more=["sheet"], n1=node("o"), n2=node("oo")),

    step("One door reads the name of each request", "nora", [
        beat("Nora opens the invoice page, and her phone sends a request.", None, ["who"], [("who", "req")], [("left", "Host: invoices", "violet")]),
        beat("One door takes it, and reads the host in its text.", None, ["door1"], [], [("door", "who is wanted?", "sand")]),
        beat("Then the door looks into the list for this name.", None, ["list"], [("list", "msg"), ("list", "back", 900, "back")], [("routes", "line 1 fits", "mint")]),
        beat("So the request goes to the invoice app, and not to the shop.", None, ["n1"], [("n1", "msg")], [("n1", "invoice 1042", "mint")]),
    ], ("insight", "Key idea", "One address is enough, because each request names its app."), swap={"door": "door1", "routes": "list"}, n1=node("o"), n2=node("oo")),

    step("A controller builds the door from a file", "sam", [
        beat("With helm, Sam installs the new kinds and a controller.", None, ["who"], [("who", "mine")], [("left", "helm install", "violet")]),
        beat("But the wall is still closed, because no file asks for a door.", None, ["door"], [], [("door", "no Gateway yet", "sand")]),
        beat("Sam sends a Gateway and its certificate, and the controller starts a proxy.", None, ["who", "door"], [("who", "mine")], [("left", "gateway.yaml", "violet"), ("door", "one certificate", "mint")], door=OPEN),
        beat("He calls the door, and gets 404, because the list is empty.", "He calls the door, and gets four hundred four, because the list is empty.", ["who", "routes"], [("who", "req"), ("who", "back", 900, "back")], [("left", "404", "sand"), ("routes", "no line", "sand")]),
    ], ("insight", "Key idea", "A file alone moves no request. A controller must read it."), n1=node("o"), n2=node("oo"), door=SHUT, routes=NONE),

    step("Each team writes its own line", "sam", [
        beat("The invoice team sends a route: this name goes to this Service.", None, ["routes"], [("routes", "mine")], [("routes", "invoices: 1 file", "violet")], routes=rows("invoices", "")),
        beat("The shop team sends a second one, and changes no line of the first.", None, ["routes"], [("routes", "mine")], [("routes", "shop: 1 file", "violet")], routes=BOTH),
        beat("Now Sam calls both names, and each app answers through one door.", None, ["n1", "n2"], [("who", "req"), ("n1", "msg", 900), ("n2", "msg", 900)], [("n1", "40 euros", "mint"), ("n2", "Bookshop 1.5", "mint")]),
        beat("With one wrong letter in a line, this name gets the error 500.", "With one wrong letter in a line, this name gets the error five hundred.", ["routes"], [("who", "req")], [("routes", "no such Service", "danger"), ("left", "500", "danger"), ("n1", "no call comes here", "sand")], routes=WRONG),
    ], ("tip", "Do this", "Read the status of the route before you search in the app."), n1=node("o"), n2=node("oo"), door=OPEN, routes=NONE),

    step("The new version gets one request in ten", "sam", [
        beat("A new version of the invoice app starts beside the old one.", None, ["n1"], [], [("n1", "1.0 and 1.1", "sand")], n1=node("on")),
        beat("The route gets two Services with the weights nine and one.", None, ["routes"], [("routes", "mine")], [("routes", "9 and 1", "violet")]),
        beat("Sam sends 100 requests, and the door chooses for each one.", "Sam sends one hundred requests, and the door chooses for each one.", ["who", "door"], [("who", "req"), ("n1", "msg", 900)], [("door", "by chance", "sand")]),
        beat("About ten of them go to the new version.", None, ["n1"], [("n1", "back", 0, "back")], [("n1", "about 90 and 10", "mint")]),
    ], ("warn", "The trap", "A small share needs many requests before it shows a rare fault."), n1=node("o"), n2=node("oo"), door=OPEN, routes=BOTH),

    step("A Pod takes its files with it", "sam", [
        beat("The app writes each invoice as a file in its container.", None, ["n1"], [], [("n1", "file 1042", "sand")]),
        beat("Sam deletes the Pod, and the file goes with the container.", None, ["n1"], [("n1", "kill")], [("n1", "file 1042 is gone", "danger")], n1=node("x")),
        beat("Seconds later, a new Pod is there, as the Deployment says.", None, ["n1"], [], [("n1", "a new Pod, an empty folder", "sand")], n1=node("n")),
        beat("Sam asks for the invoice, and the answer is: no such invoice.", None, ["who"], [("who", "req"), ("n1", "msg", 700), ("n1", "back", 1400, "back"), ("who", "back", 2100, "back")], [("left", "No such invoice", "danger")]),
    ], ("warn", "The trap", "It works until the first Pod goes, and Pods go often."), n1=node("o"), n2=node("oo"), door=OPEN, routes=BOTH),

    step("The claim orders a disk that stays", "sam", [
        beat("Sam sends a claim for one gigabyte, and first it has no disk.", None, ["who"], [("who", "mine")], [("left", "invoices-claim.yaml", "violet")]),
        beat("A Pod wants to use the claim, so the storage class makes the disk.", None, ["disk"], [], [("disk", "Bound, 1Gi", "mint")], add=["disk"], n1=node("n")),
        beat("Now the invoice stands on the disk, and Sam deletes the Pod.", None, ["n1", "disk"], [("n1", "kill")], [("disk", "file 1042", "sand"), ("n1", "the Pod goes", "sand")], n1=node("x")),
        beat("The new Pod gets the same disk, and the invoice is there.", None, ["n1", "disk"], [("n1", "back", 600, "back")], [("disk", "file 1042", "mint"), ("n1", "40 euros", "mint")], n1=node("n")),
    ], ("warn", "The trap", "If you delete the claim, the disk normally goes too."), n1=node("o"), n2=node("oo"), door=OPEN, routes=BOTH),

    step("Enter, route, keep", "nora", [
        beat("Nora enters at the one door, and it shows its one certificate.", None, ["who", "door"], [("who", "req")], [("door", "enter", "sand")]),
        beat("The route sends her request to the invoice app.", None, ["routes", "n1"], [("n1", "msg")], [("routes", "route", "sand")]),
        beat("The app finds her invoice on the disk that stays.", None, ["disk"], [], [("disk", "keep", "sand")]),
        beat("Forty euros: the invoice goes back to her phone.", None, ["who"], [("n1", "back", 0, "back"), ("who", "back", 900, "back")], [("left", "Invoice: 40 euros", "mint")]),
    ], ("next", "Your turn", "Which last day is missing on your list?"), more=["disk"], n1=node("n"), n2=node("oo"), door=OPEN, routes=BOTH),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. At the left stands Nora with her phone, or Sam with his laptop. In the middle is the one public door, the Gateway. "
           "At the right is the list of the routes, and behind it a disk that stays. Below are two servers: web-1 with the invoice app, and web-2 with the shop.",
    "legend": [["a request", "req"], ["a file", "mine"], ["passed on", "msg"], ["an answer", "back"], ["a copy goes", "kill"]],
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
