"""The stage of lesson d38, "Why Kubernetes": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d38_stage.py      writes redo/content/stage/d38.stage.json (only the object `stage`)

The film of the lesson tells the story (videos/story/d38/STORYBOARD.md). The stage shows where each part runs and what moves
between the parts. The milk shelf belongs to the film only.

The map, the same places in each step:
  left           Sam (in step 3 with his laptop; in step 4: etcd, the database behind the API server)
  middle         the place that gets the commands: the laptop of Sam, then the plan and the facts, the registry, then the API server
  right          the scheduler (inner) and the controller (outer). Step 1: the clock. Step 3: the Dockerfile. Step 7: the cloud service
  below          the servers web-1 and web-2 with their copies. A container is one copy, the tool box is the kubelet

The copies: web-1 has 1 and web-2 has 2 from the end of step 2. In step 6, web-2 stops, and web-1 gets all three.
In steps 1 and 8, web-1 stops: first without Kubernetes, then with it.

The numbers of step 6 are measured with kind and Kubernetes v1.37 (redo/brief/runs/d38b).

A place is [u, v]: cells from the middle of the floor, x = 14(u + v), y = 7(u - v). Node (u, v) mirrors node (-v, -u). The links of
the post end at points (pl, pc, pd, p1, p2) under it, so that five links stay on the two axes of the floor.
The things ClusterNode, CommandPost and LinkPoint are in site/stage/things-cluster.js: objects of the shared store, put together.
"""
import json
import pathlib

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d38.stage.json"

SAM = {"role": "engineer", "cut": "short", "beard": True, "hair": "#4A3325", "shirt": "#6F8F6B", "wears": "jumper", "skin": "light", "face": "right", "hold": "none"}
POST = ["post", "pl", "pc", "pd", "p1", "p2"]
NODES = ["n1", "n2"]

THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "API server", "opts": {"on": "api"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pc": {"kind": "LinkPoint", "at": [-2, 0], "phone": [-2, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "sam": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Sam", "opts": SAM},
    "etcd": {"kind": "Cylinder", "at": [-13, -2], "phone": [-10, 0], "name": "etcd", "opts": {"rx": 30, "h": 30, "icon": "database"}},
    "sched": {"kind": "Signpost", "at": [-2, 10], "phone": [-10, 7], "name": "Scheduler", "tag": "over", "opts": {"arms": [{"dir": "V", "on": True}, {"dir": "-U"}]}},
    "ctrl": {"kind": "Scales", "at": [2, 13], "phone": [0, 10], "name": "Controller"},
    "clock": {"kind": "AlarmClock", "at": [2, 13], "phone": [0, 10], "name": "At night"},
    "cloud": {"kind": "Server", "at": [2, 12], "phone": [0, 10], "name": "Cloud service", "opts": {"units": 3, "a": 56, "mat": "purple"}},
    "files": {"kind": "Form", "at": [2, 13], "phone": [0, 10], "name": "Dockerfile", "opts": {"scale": 1.35, "rows": [{"label": "FROM"}, {"label": "COPY"}]}},
    "n1": {"kind": "ClusterNode", "at": [1, -11], "phone": [1, -10], "name": "web-1"},
    "n2": {"kind": "ClusterNode", "at": [11, -1], "phone": [10, -1], "name": "web-2"},
}
LINKS = {
    "sam": ["sam", "pl"], "etcd": ["pl", "etcd", "both"], "sched": ["sched", "pc"], "ctrl": ["ctrl", "pd", "both"], "cloud": ["pd", "cloud"],
    "n1": ["p1", "n1", "both"], "n2": ["p2", "n2", "both"], "r1": ["p1", "n1"],
}
SLOTS = {   # a note stands under the name of its thing
    "sam": {"wide": [-210, 20], "phone": [-140, 27]},
    "etcd": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "n1": {"wide": [-140, 180], "phone": [-126, 175]},
    "n2": {"wide": [140, 180], "phone": [126, 175]},
}


def node(pods="", kubelet=True, off=False):
    """pods: one letter for each copy: o (it runs), n (new), p (it has a node, and it does not run yet), x (lost with its server)"""
    return {"pods": [{"o": "on", "n": "new", "p": "plan", "x": "lost", "g": "green", "v": "purple"}[c] for c in pods], "kubelet": kubelet, "off": off}


def beat(say, voice=None, mark=(), move=(), notes=(), dim=(), **sets):
    """sets: the state of a thing from this beat on. A link is solid in the beat that uses it, and dashed in the others."""
    b = {"say": say}
    if voice:
        b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes], dim=list(dim))
    b["set"] = {k: v for k, v in sets.items() if k in THINGS}
    b["off"] = sets.get("off", [])
    return b


def step(title, show, links, beats, rule, **sets):
    out, state = [], dict(sets)
    for b in beats:
        used, off = {m[0] for m in b["move"]}, b.pop("off")
        b["links"] = {i: "hide" if i in off else "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": show, "set": state, "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


ONE = {"kubelet": False}
STEPS = [
    step("One command, one time", POST + ["sam", "clock"] + NODES, ["sam", "r1"], [
        beat("Sam starts his online bookshop on web-1 with one command.", "Sam starts his online bookshop on web one with one command.",
             ["n1"], [("sam", "req"), ("r1", "req", 900)], [("n1", "the bookshop runs", "mint")]),
        beat("At night, web-1 stops, and the shop stops too.", "At night, web one stops, and the shop stops too.",
             ["clock"], [], [("n1", "stopped", "danger")], n1=node("x", False, True), clock={"ringing": True}),
        beat("The server web-2 is free, but no program starts the shop there.", "The server web two is free, but no program starts the shop there.",
             ["n2"], [], [("n2", "free, and empty", "sand")]),
        beat("The start command worked one time, and nothing checks the shop after that.", None,
             ["post"], [], [("post", "one time", "danger")]),
    ], ("warn", "The trap", "A start command does not know what stops later."),
        post={"on": "laptop", "name": "Laptop of Sam"}, n1=node("o", False), n2=node("", False)),

    step("A plan and a loop", POST + ["sam", "ctrl"] + NODES, ["sam", "ctrl", "n1", "n2"], [
        beat("Now Sam writes a plan: three copies of the shop must run.", None,
             ["sam"], [("sam", "mine")], [("post", "3 copies must run", "violet")], post={"rows": [{"label": "plan 3"}, {}]}),
        beat("The servers report the facts, and the facts show only two copies.", None,
             ["n1", "n2"], [("n1", "back", 0, "back"), ("n2", "back", 0, "back")], [("post", "only 2 copies run", "danger")],
             post={"rows": [{"label": "plan 3"}, {"label": "runs 2", "mark": "bad"}]}),
        beat("A controller compares the plan with the facts, and asks for one more copy.", None,
             ["ctrl"], [("ctrl", "back", 0, "back"), ("ctrl", "msg", 1200), ("n2", "msg", 2300)], [("post", "1 copy is missing", "sand")], ctrl={"tilt": 1}),
        beat("The new copy runs, and the controller compares the plan with the facts again.", None,
             ["n2"], [("n2", "back", 0, "back"), ("ctrl", "back", 1200, "back")], [("post", "3 copies run", "mint")],
             n2=node("on", False), ctrl={"tilt": 0}, post={"rows": [{"label": "plan 3"}, {"label": "runs 3", "mark": "ok"}]}),
    ], ("insight", "Key idea", "The plan is the desired state. The facts are the actual state."),
        post={"on": "plan", "name": "Plan and facts", "rows": [{}, {}]}, n1=node("o", False), n2=node("o", False), ctrl={"tilt": 0}),

    step("Images, and where Docker fits", POST + ["sam", "files"] + NODES, ["sam", "n1", "n2"], [
        beat("Sam writes two files, and Docker on his laptop packs them into one image.", None,
             ["sam", "files"], [], [("sam", "Docker packs", "mint")]),
        beat("The image goes to a registry, a store for images.", None,
             ["post"], [("sam", "mine")], [("post", "the image is stored", "violet")]),
        beat("Each server gets the same image, and starts a container from it.", None,
             ["n1", "n2"], [("n1", "msg"), ("n2", "msg")], [("n1", "a new container", "mint"), ("n2", "a new container", "mint")], n1=node("n", False), n2=node("n", False)),
        beat("The servers do not need Docker, because a smaller program starts the containers there.", None,
             ["n1", "n2"], [], [("n1", "containerd", "sand"), ("n2", "containerd", "sand")]),
    ], ("insight", "Key idea", "Docker packs, the registry stores, and Kubernetes runs."),
        post={"on": "store", "name": "Registry"}, sam={"hold": "laptop"}, n1=node("", False), n2=node("", False)),

    step("The parts of a cluster", POST + ["etcd", "sched", "ctrl"] + NODES, ["etcd", "sched", "ctrl", "n1", "n2"], [
        beat("Kubernetes makes one cluster from the two servers, and each server is now a node.", None,
             ["n1", "n2"], [], [("n1", "a node", "sand"), ("n2", "a node", "sand")]),
        beat("The API server is the only door, and etcd stores the plan behind it.", "The A P I server is the only door, and et see dee stores the plan behind it.",
             ["post", "etcd"], [("etcd", "mine", 1200)], [("post", "the only door", "mint"), ("etcd", "the plan", "violet")]),
        beat("The controller and the scheduler talk only to the API server.", "The controller and the scheduler talk only to the A P I server.",
             ["ctrl", "sched"], [("ctrl", "msg"), ("sched", "msg", 900)], []),
        beat("On each node, the kubelet starts the containers and reports the facts.", "On each node, the cube-let starts the containers and reports the facts.",
             ["n1", "n2"], [("n1", "back", 1500, "back"), ("n2", "back", 1500, "back")], [("n1", "with a kubelet", "mint"), ("n2", "with a kubelet", "mint")],
             n1=node("o"), n2=node("oo")),
    ], ("insight", "Key idea", "The API server, etcd, the scheduler and the controller are the control plane."),
        n1=node("o", False), n2=node("oo", False)),

    step("From command to copy", POST + ["sam", "sched", "ctrl"] + NODES, ["sam", "sched", "ctrl", "n1", "n2"], [
        beat("Sam sends his plan to the API server, and no copy runs yet.", "Sam sends his plan to the A P I server, and no copy runs yet.",
             ["sam"], [("sam", "mine")], [("post", "plan 3, copies 0", "violet")]),
        beat("The controller sees zero copies, so it asks for three Pods, one for each copy.", None,
             ["ctrl"], [("ctrl", "back", 0, "back"), ("ctrl", "msg", 1300)], [("post", "3 Pods, no node", "sand")]),
        beat("The scheduler picks a node with free space for each Pod.", None,
             ["sched"], [("sched", "msg")], [("post", "all 3 have a node", "sand")], n1=node("p"), n2=node("pp")),
        beat("Each kubelet starts its containers, and then all three copies are ready.", "Each cube-let starts its containers, and then all three copies are ready.",
             ["n1", "n2"], [("n1", "back", 900, "back"), ("n2", "back", 900, "back")], [("post", "3 copies ready", "mint")], n1=node("n"), n2=node("nn")),
    ], ("warn", "The trap", "The answer “created” means that the plan is stored. It does not mean that a copy runs."),
        n1=node(), n2=node()),

    step("A copy or a server stops", POST + ["sam", "ctrl"] + NODES, ["sam", "ctrl", "n1", "n2"], [
        beat("Sam deletes one Pod, and 0.8 seconds later three copies are ready again.", "Sam deletes one Pod, and zero point eight seconds later, three copies are ready again.",
             ["n1"], [("sam", "req"), ("ctrl", "msg", 900), ("n1", "msg", 1800)], [("n1", "new after 0.8 s", "mint")], n1=node("n")),
        beat("Then web-2 stops with two copies, and about two of three requests fail.", "Then web two stops with two copies, and about two of three requests fail.",
             ["n2"], [], [("n2", "2 of 3 requests fail", "danger"), ("n1", "1 copy answers", "mint")], n1=node("o"), n2=node("xx", True, True), off=["n2"]),
        beat("After about 50 seconds the node is NotReady, and the third copy gets all requests.", "After about fifty seconds, the node is not ready, and the third copy gets all requests.",
             ["n1"], [("n1", "back", 0, "back")], [("n2", "NotReady after 50 s", "danger"), ("n1", "gets all requests", "mint")], off=["n2"]),
        beat("Kubernetes waits 5 minutes, and after almost 6 minutes three copies are ready again.", "Kubernetes waits five minutes, and after almost six minutes, three copies are ready again.",
             ["ctrl", "n1"], [("ctrl", "msg", 600), ("n1", "msg", 1700)], [("n1", "3 ready, almost 6 min", "mint"), ("post", "waits 5 minutes", "sand")], n1=node("onn"), off=["n2"]),
    ], ("next", "The limit", "The loop needs minutes when a server stops. Run two or more copies before that."),
        n1=node("o"), n2=node("oo")),

    step("When you need it", POST + ["sam", "cloud"] + NODES, ["sam", "cloud", "r1", "n1", "n2"], [
        beat("For one small app, Sam needs one server and a restart rule, not a cluster.", None,
             ["n1"], [("sam", "req"), ("r1", "req", 900)], [("n1", "one server", "mint")], ("n2", "cloud"), off=["n1", "n2", "cloud"]),
        beat("When he has no team for a cluster, a cloud service runs his copies.", None,
             ["cloud"], [("sam", "req"), ("cloud", "req", 900)], [("post", "no own cluster", "mint"), ("n1", "not used", "sand"), ("n2", "not used", "sand")], n1=node("", False), dim=("n1", "n2"), off=["n1", "n2", "r1"]),
        beat("For many apps on many servers, with a team, Sam needs Kubernetes.", None,
             ["post"], [("sam", "mine"), ("n1", "msg", 900), ("n2", "msg", 900)], [("n1", "many apps", "mint"), ("n2", "many servers", "mint"), ("post", "a team", "mint")], ("cloud",),
             post={"on": "api", "name": "API server"}, n1=node("ogv"), n2=node("vog"), off=["r1", "cloud"]),
    ], ("tip", "Do this", "A cluster is also work, so use it only when you need it."),
        post={"on": "laptop", "name": "Laptop of Sam"}, n1=node("o", False), n2=node("", False)),

    step("Dos and don’ts", POST + ["sam", "ctrl"] + NODES, ["sam", "ctrl", "n1", "n2"], [
        beat("Sam keeps the plan in Git, so he sees each change.", None,
             ["sam"], [("sam", "mine")], [("sam", "plan in Git", "mint")]),
        beat("He runs copies on both nodes, because new copies can need minutes.", None,
             ["n1", "n2"], [], [("n1", "1 copy", "mint"), ("n2", "2 copies", "mint")]),
        beat("He never repairs a Pod by hand, because the next Pod loses the repair.", None,
             ["ctrl"], [("ctrl", "msg"), ("n1", "msg", 1100)], [("n1", "new, no repair", "danger")], n1=node("n")),
        beat("At night, web-1 stops again, but the shop stays open, and Sam sleeps.", "At night, web one stops again, but the shop stays open, and Sam sleeps.",
             ["n2"], [("n2", "back", 0, "back")], [("n1", "stopped", "danger"), ("n2", "the shop is open", "mint")], n1=node("x", True, True), off=["n1"]),
    ], ("tip", "Do this", "Change the plan, not the Pod."),
        n1=node("o"), n2=node("oo")),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Sam is at the left. The API server is in the middle, with the scheduler and the controller "
           "at the right. The two servers web-1 and web-2 are below, with the copies of the shop on them.",
    "legend": [["a command", "req"], ["the plan", "mine"], ["an order", "msg"], ["the facts", "back"]],
    "view": {"wide": [-275, -136, 550, 334], "phone": [-207, -170, 414, 366]},
    "slots": SLOTS,
    "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": a[2] if len(a) > 2 else "end", "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    OUT.write_text(json.dumps(STAGE, ensure_ascii=False, indent=1) + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        bad = [w for w in n if not 6 <= w <= 16]
        print(i + 1, s["title"], n, sum(n), "WORDS" if bad else "")
