"""The lesson diagram of d43, "Health, limits and more copies": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d43_stage.py      writes redo/content/stage/d43.stage.json (only the object `stage`)

The map, the same places in each step:
  left           Sam with his laptop
  middle         the API server
  right          the file of the shop with its numbers (outer), and a dial: how full the fullest copy is, compared with its memory limit (inner)
  below          the servers web-1 and web-2 with the copies of the shop

A copy: orange = it works, green = new, grey = not ready, red or empty = dead. The customers stand only in the notes: their calls do not go through the API server.
The supermarket of the film is not in the diagram. Nodes, places and links are as in d42_stage.py. The run behind it has one node: redo/brief/runs/d43.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d43.stage.json"
BASE = ["post", "pl", "pc", "pd", "p1", "p2", "sam", "conf", "gauge", "n1", "n2"]
LINK = ["sam", "conf", "n1", "n2"]

THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "API server", "opts": {"on": "api"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pc": {"kind": "LinkPoint", "at": [-2, 0], "phone": [-2, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "sam": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Sam", "opts": person("Sam", hold="laptop")},
    "gauge": {"kind": "Gauge", "at": [-2, 10], "phone": [-10, 7], "name": "Fullest copy", "tag": "over", "opts": {"scale": 1.25, "value": 0.05}},
    "conf": {"kind": "Form", "at": [2, 13], "phone": [0, 10], "name": "The file", "opts": {"scale": 1.35, "rows": [{}, {}]}},
    "n1": {"kind": "ClusterNode", "at": [1, -11], "phone": [1, -10], "name": "web-1"},
    "n2": {"kind": "ClusterNode", "at": [11, -1], "phone": [10, -1], "name": "web-2"},
}
LINKS = {"sam": ["sam", "pl", "both"], "conf": ["pd", "conf", "both"], "n1": ["p1", "n1", "both"], "n2": ["p2", "n2", "both"]}
SLOTS = {
    "sam": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "conf": {"wide": [210, 32], "phone": [140, 39]},
    "gauge": {"wide": [-8, -87], "phone": [98, -124]},
    "n1": {"wide": [-140, 180], "phone": [-126, 175]},
    "n2": {"wide": [140, 180], "phone": [126, 175]},
}
SEND = [("sam", "mine"), ("conf", "mine", 900)]


def node(pods=""):
    """one letter for each copy: o (it works), n (new), w (not ready), x (dead)"""
    return {"pods": [{"o": "on", "n": "new", "w": "plan", "x": "lost"}[c] for c in pods], "kubelet": True}


def rows(*r): return {"rows": [({"label": x} if x else {}) for x in r]}


def full(v): return {"value": v}


OLD, NEW = rows("limit: 256", ""), rows("limit: 512", "request: 256")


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
    step("Three copies fall, one after the other", [
        beat("At ten, the crowd of the sale comes to three healthy copies.", None,
             ["n1", "n2"], [], [("n1", "100 customers", "sand"), ("n2", "50 customers", "sand")], gauge=full(.82)),
        beat("One copy on web-1 needs more memory than its limit.", "One copy on web one needs more memory than its limit.",
             ["gauge"], [], [("gauge", "over 256 MiB", "danger")], gauge=full(.99)),
        beat("Linux kills it, and seconds later, the other two are dead too.", None,
             ["n1", "n2"], [("n1", "kill"), ("n2", "kill", 900)], [("n1", "OOMKilled", "danger"), ("n2", "OOMKilled", "danger")], n1=node("xx"), n2=node("x")),
        beat("Sam asks for the reason, and he finds the exit code 137.", "Sam asks for the reason, and he finds the exit code one hundred thirty-seven.",
             ["sam"], [("sam", "req"), ("sam", "back", 900, "back")], [("sam", "exit code 137", "violet")]),
    ], ("warn", "The trap", "The log of a killed container has no error."), n1=node("oo"), n2=node("o"), conf=OLD, gauge=full(.3)),

    step("The lost copy fills the others", [
        beat("Three copies carry 120 customers, with 40 for each one.", "Three copies carry one hundred twenty customers, with forty for each one.",
             ["n1", "n2"], [], [("n1", "40 and 40", "mint"), ("n2", "40", "mint")], gauge=full(.6)),
        beat("Now Sam takes one copy away, and the crowd stays the same.", None,
             ["sam", "n1"], [("sam", "req"), ("n1", "msg", 900)], [("sam", "two copies", "violet")], n1=node("o")),
        beat("Each of the two copies gets 60 customers, and this is too much.", "Each of the two copies gets sixty customers, and this is too much.",
             ["n1", "n2"], [], [("n1", "60 customers", "danger"), ("n2", "60 customers", "danger")], gauge=full(.99)),
        beat("Linux kills both, so the lost copy was the cause.", None,
             ["n1", "n2"], [("n1", "kill"), ("n2", "kill", 900)], [("n1", "killed", "danger"), ("n2", "killed", "danger")], n1=node("x"), n2=node("x")),
    ], ("insight", "Key idea", "The customers of a dead copy go to the copies that live."), n1=node("oo"), n2=node("o"), conf=OLD, gauge=full(.3)),

    step("The request chooses the server", [
        beat("The file has two numbers: a request and a limit.", None,
             ["conf"], [], []),
        beat("The scheduler reads the request, and finds a server with this much free.", None,
             ["n1", "n2"], [("conf", "back", 0, "back"), ("n1", "msg", 900), ("n2", "msg", 900)], [("n1", "512 MiB reserved", "sand"), ("n2", "256 MiB reserved", "sand")], n1=node("nn"), n2=node("n")),
        beat("Linux on the server guards the limit while the copy runs.", None,
             ["gauge"], [], [("gauge", "512 MiB at most", "sand")], gauge=full(.55)),
        beat("Too much memory means killed, but too much processor time means slow.", None,
             ["n1", "n2"], [], [("n1", "memory: killed", "danger"), ("n2", "processor: slow", "sand")]),
    ], ("insight", "Key idea", "The request is a reserved place, and the limit is a border."), n1=node(), n2=node(), conf=NEW),

    step("The kubelet asks three questions", [
        beat("On web-1, the kubelet asks a new copy: is your start complete?", "On web one, the cube let asks a new copy, is your start complete?",
             ["n1"], [], [("n1", "startup check", "violet")], n1=node("ow")),
        beat("Then it asks: can you take customers? A closed copy says no.", None,
             ["n1"], [("n1", "back", 0, "back")], [("n1", "no customers, no new start", "sand")]),
        beat("On web-2, a copy is stuck, and it answers nobody.", "On web two, a copy is stuck, and it answers nobody.",
             ["n2"], [], [("n2", "liveness check: 3 times no", "danger")], n1=node("oo")),
        beat("So the kubelet starts its container again, in the same Pod.", "So the cube let starts its container again, in the same pod.",
             ["n2"], [("n2", "back", 0, "back")], [("n2", "it works again", "mint")], n2=node("n")),
    ], ("insight", "Key idea", "Readiness stops the customers, and liveness stops the container."), n1=node("on"), n2=node("o"), conf=NEW, gauge=full(.2)),

    step("A strict check kills healthy copies", [
        beat("Sam gives each copy little processor time, and the crowd comes.", None,
             ["sam", "conf"], SEND, [("sam", "little processor", "violet")]),
        beat("All copies are healthy, and their memory is far under the limit.", None,
             ["gauge"], [], [("gauge", "enough memory", "mint")], gauge=full(.25)),
        beat("But they are slow, so the check gets no answer in one second.", None,
             ["n1", "n2"], [], [("n1", "too late", "danger"), ("n2", "too late", "danger")]),
        beat("After three late answers, the kubelet stops a copy.", "After three late answers, the cube let stops a copy.",
             ["n1"], [("n1", "kill")], [("n1", "failed liveness probe", "danger")], n1=node("ox")),
    ], ("warn", "The trap", "A copy that is only slow does not need a new start."), n1=node("oo"), n2=node("o"), conf=rows("cpu: 60m", "check: 1 s"), gauge=full(.1)),

    step("Measured numbers hold the crowd", [
        beat("In a test with a high limit, Sam sends 150 customers and reads the memory.", "In a test with a high limit, Sam sends one hundred fifty customers and reads the memory.",
             ["sam", "gauge"], [("sam", "req"), ("sam", "back", 900, "back")], [("sam", "kubectl top pods", "violet")], gauge=full(.8)),
        beat("At its peak, a copy needs more than 256 MiB.", "At its peak, a copy needs more than two hundred fifty-six mebibytes.",
             ["gauge"], [], [("gauge", "over the old limit", "danger")], gauge=full(.99)),
        beat("So he writes 512 into the file, and he sends it.", "So he writes five hundred twelve into the file, and he sends it.",
             ["sam", "conf"], SEND, [("sam", "bookshop.yaml", "violet")], conf=NEW, gauge=full(.6)),
        beat("The same crowd comes again, and all three copies live.", None,
             ["n1", "n2"], [], [("n1", "no kill", "mint"), ("n2", "no kill", "mint"), ("gauge", "room is left", "mint")]),
    ], ("tip", "Do this", "Measure with a crowd, and then set the limit."), n1=node("oo"), n2=node("o"), conf=OLD),

    step("Three copies become six", [
        beat("Sam sends an autoscaler with the borders three and six.", None,
             ["sam", "post"], [("sam", "mine")], [("sam", "min 3, max 6", "violet")]),
        beat("The crowd comes, and the copies use too much processor time.", None,
             ["n1", "n2"], [("n1", "back", 0, "back"), ("n2", "back", 0, "back")], [("n1", "busy", "sand"), ("n2", "busy", "sand")], gauge=full(.6)),
        beat("The autoscaler asks for three more copies, and they start.", None,
             ["n1", "n2"], [("n1", "msg"), ("n2", "msg")], [("n1", "one more", "mint"), ("n2", "two more", "mint")], n1=node("oon"), n2=node("onn")),
        beat("Now each copy has fewer customers, and it is about one quarter full.", None,
             ["gauge"], [], [("gauge", "about one quarter", "mint")], gauge=full(.3)),
    ], ("warn", "The trap", "The new copies come later than a sudden crowd."), n1=node("oo"), n2=node("o"), conf=NEW, gauge=full(.1)),

    step("Ready before the crowd", [
        beat("Each app needs a request, a memory limit and a readiness check.", None,
             ["conf"], [], []),
        beat("Before a known sale, set more copies by hand.", None,
             ["n1", "n2"], [("sam", "req"), ("n1", "msg", 900), ("n2", "msg", 900)], [("sam", "min 6", "violet")], n1=node("ooo"), n2=node("ooo")),
        beat("A disruption budget keeps two copies while a server gets an update.", None,
             ["post"], [], [("post", "2 must stay", "sand")]),
        beat("At ten, the crowd comes, and no copy is full.", None,
             ["n1", "n2"], [], [("n1", "75 customers", "mint"), ("n2", "75 customers", "mint")], gauge=full(.3)),
    ], ("next", "Your turn", "Can your app lose one copy in its busiest hour?"), n1=node("oo"), n2=node("o"), conf=NEW, gauge=full(.05)),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Sam is at the left with his laptop. The API server is in the middle, and the file of the shop with its numbers "
           "is at the right. Behind it, a dial shows how full the fullest copy is. Below are two servers with three copies of the shop, and with six at the end.",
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
