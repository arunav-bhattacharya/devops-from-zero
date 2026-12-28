"""The stage of lesson d67, "Golden paths and the cost of each team": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d67_stage.py      writes redo/content/stage/d67.stage.json (only the object `stage`)

The map, the same places in each step:
  middle        the cluster with three of its apps, or the template (steps 2 and 3)
  top left      Olivia with her laptop
  bottom left   what goes in: the test system, an old project, the new service, its files, the entrance with a new app, a database
  bottom right  what comes out: the bill, a new service, the catalog, the report, the cost list

An app in the cluster: green = it has a team, grey = it has no name. The fridge belongs to the film only.
A place is [u, v]: x = 14(u + v), y = 7(u - v). Each link ends at the point `foot` and stays on one axis. The outputs are measured (redo/brief/runs/d67).
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d67.stage.json"
W, P = 13, 10


def rows(*r): return {"scale": 1.35, "rows": [({"label": x} if x else {}) for x in r]}
def apps(s): return {"pods": [{"g": "new", "x": "lost", "p": "plan"}[c] for c in s]}


THINGS = {
    "foot": {"kind": "LinkPoint", "at": [0, 0], "phone": [0, 0]},
    "cluster": {"kind": "ClusterNode", "at": [0, 0], "phone": [0, 0], "name": "Cluster"},
    "tmpl": {"kind": "BigBox", "at": [0, 0], "phone": [0, 0], "name": "Template"},
    "olivia": {"kind": "Person", "at": [-W, 0], "phone": [-P, 0], "name": "Olivia", "opts": person("Olivia", hold="laptop")},
    "test": {"kind": "Server", "at": [0, -W], "phone": [0, -P], "name": "Test system"},
    "old": {"kind": "Docs", "at": [0, -W], "phone": [0, -P], "name": "Old project"},
    "one": {"kind": "Container", "at": [0, -W], "phone": [0, -P], "name": "parcel-print"},
    "two": {"kind": "Container", "at": [W, 0], "phone": [P, 0], "name": "parcel-photo"},
    "svc": {"kind": "Container", "at": [W, 0], "phone": [P, 0], "name": "New service"},
    "files": {"kind": "Docs", "at": [0, -W], "phone": [0, -P], "name": "parcel-print"},
    "gate": {"kind": "Gate", "at": [0, -6], "phone": [0, -5], "name": "", "opts": {"state": "open"}},
    "app": {"kind": "Container", "at": [0, -13], "phone": [0, -10], "name": "An app", "opts": {"mat": "slab"}},
    "data": {"kind": "Cylinder", "at": [0, -W], "phone": [0, -P], "name": "Database"},
    "bill": {"kind": "Receipt", "at": [W, 0], "phone": [P, 0], "name": "Cloud bill"},
    "cat": {"kind": "Form", "at": [W, 0], "phone": [P, 0], "name": "Catalog", "opts": rows("", "")},
    "report": {"kind": "Form", "at": [W, 0], "phone": [P, 0], "name": "Report", "opts": rows("", "")},
    "list": {"kind": "Form", "at": [W, 0], "phone": [P, 0], "name": "Cost list", "opts": rows("", "")},
}
R = ["bill", "two", "svc", "cat", "report", "list"]
LINKS = {"cmd": ["olivia", "foot"], "old": ["old", "foot"], "one": ["foot", "one"], "files": ["files", "foot"], "in": ["app", "gate"], "pass": ["gate", "foot"], "data": ["data", "foot"], **{r: ["foot", r] for r in R}}
SLOTS = {
    "olivia": {"wide": [-182, 4], "phone": [-140, 25]},
    "low": {"wide": [-182, 176], "phone": [-140, 155]},
    "right": {"wide": [182, 176], "phone": [140, 155]},
    "mid": {"wide": [0, 92], "phone": [0, 92]},
}


def beat(say, voice=None, mark=(), move=(), notes=(), dim=(), off=(), **sets):
    return {"say": say, "voice": voice, "mark": list(mark), "move": [list(m) for m in move], "notes": [list(n) for n in notes], "dim": list(dim), "set": sets, "off": list(off)}


def step(title, show, links, beats, rule, **sets):
    out = []
    for b in beats:
        used, off = {m[0] for m in b["move"]}, b.pop("off")
        b["links"] = {i: "hide" if i in off else "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": ["foot", *show], "set": sets, "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


STEPS = [
    step("The meter does not ask who needs it", ["cluster", "olivia", "test", "bill"], ["cmd", "bill"], [
        beat("Each rented computer writes its hours onto the bill.", None,
             ["bill"], [("bill", "mine")], [("right", "one sum, no names", "sand")]),
        beat("The test system stands outside of the cluster. Nobody uses it, and its hours count too.", None,
             ["test"], [], [("low", "nobody uses it", "danger"), ("right", "one sum, no names", "sand")]),
        beat("Olivia asks the cluster for its apps and their teams.", None,
             ["olivia"], [("cmd", "req")], [("olivia", "which team?", "violet")]),
        beat("Some have no name, so nobody feels that they cost money.", None,
             ["cluster"], [("cmd", "msg", 0, "back")], [("mid", "4 of 7 Pods: no team", "danger")]),
    ], ("warn", "The trap", "A forgotten system makes no error. It only costs money."), cluster=apps("gxx")),

    step("The quick way becomes the good way", ["tmpl", "olivia", "old", "svc"], ["cmd", "old", "svc"], [
        beat("Today, a team copies an old project for its new service.", None,
             ["old"], [("old", "mine")], [("low", "no checks, no team", "danger")], ("tmpl",), ("svc",)),
        beat("So the holes of the old project come into the new one too.", None,
             ["svc"], [("old", "poison"), ("svc", "poison", 900)], [("right", "the same holes", "danger")], ("tmpl",)),
        beat("Olivia packs all first files into one tested template.", None,
             ["tmpl"], [("cmd", "mine")], [("mid", "image, checks, files, team", "mint")], ("old",), ("old",)),
        beat("Now the quick way gives a service that has all four things.", None,
             ["svc"], [("svc", "mine")], [("right", "nothing is missing", "mint")], ("old",), ("old",)),
    ], ("insight", "Key idea", "A rule adds work. A golden path takes work away.")),

    step("Repair the template, not only the copy", ["tmpl", "olivia", "one", "two"], ["cmd", "one", "two"], [
        beat("The new service parcel-print starts as a copy of the template.", None,
             ["one"], [("one", "mine")], [("low", "my-team", "sand")], ("two",), ("two",)),
        beat("Olivia writes the new names, and one check still fails.", None,
             ["one"], [], [("low", "chart: FAIL", "danger")], ("two",), ("two",)),
        beat("She renames the folder, and all five checks pass.", None,
             ["one"], [], [("low", "5 of 5 PASS", "mint")], ("two",), ("two",)),
        beat("Then the template gets a script that does all this.", None,
             ["tmpl"], [("cmd", "mine")], [("mid", "start.sh", "mint")], ("two",), ("two",)),
        beat("The next service passes at its first try.", None,
             ["two"], [("two", "mine")], [("right", "5 of 5 PASS", "mint"), ("mid", "start.sh", "mint")]),
    ], ("tip", "Do this", "Start a test service after each change of the template.")),

    step("The name must stand on the Pod", ["cluster", "olivia", "files", "cat"], ["cmd", "files", "cat"], [
        beat("The files of the service have the name of the team two times.", None,
             ["files"], [], [("low", "print, 2 times", "sand")]),
        beat("One goes to the catalog. People look there for the owner.", None,
             ["cat"], [("files", "mine"), ("cat", "mine", 900)], [("right", "parcel-print: print", "mint")], cat=rows("parcel-print", "print")),
        beat("The other one goes onto each Pod, as a label.", None,
             ["cluster"], [("files", "msg")], [("mid", "team: print", "mint")], cluster=apps("ggx")),
        beat("An old app has its label only at the top, so its Pod has none.", None,
             ["cluster"], [], [("mid", "route-plan: no team", "danger")]),
    ], ("insight", "Key idea", "The lower part of the file makes the Pods. Put the label there."), cluster=apps("gxx")),

    step("First a report, then a no", ["cluster", "olivia", "gate", "app", "report"], ["cmd", "in", "pass", "report"], [
        beat("Olivia sends a policy: each app needs a team.", None,
             ["olivia"], [("cmd", "mine")], [("olivia", "a policy", "violet")]),
        beat("With the word Audit, an app with no team still comes in.", None,
             ["gate"], [("in", "poison"), ("pass", "poison", 900)], [("low", "Audit: let it in", "sand")]),
        beat("But the report names it, and also the old apps.", None,
             ["report"], [("report", "msg")], [("right", "4 apps fail", "danger")], report=rows("PASS 3", "FAIL 4")),
        beat("The teams add their names, and now no app fails.", None,
             ["cluster"], [("report", "msg")], [("right", "7 apps pass", "mint")], cluster=apps("ggg"), report=rows("PASS 7", "FAIL 0")),
        beat("Only now the policy says Deny, and the entrance closes.", None,
             ["gate"], [("in", "poison")], [("low", "Deny", "mint"), ("right", "7 apps pass", "mint")], gate={"state": "closed"}),
    ], ("tip", "Do this", "Refuse only when the report shows no old app."), cluster=apps("ggx")),

    step("A Pod costs what it reserves", ["cluster", "olivia", "list"], ["cmd", "list"], [
        beat("The server has ten processors and costs 400 dollars a month.", "The server has ten processors and costs four hundred dollars a month.",
             ["cluster"], [], [("mid", "example: 40 dollars each", "sand")]),
        beat("Olivia reads the team and the request of each Pod.", None,
             ["olivia"], [("cmd", "req")], [("olivia", "kubectl and jq", "violet")]),
        beat("She adds up the requests for each team, times forty.", None,
             ["list"], [("list", "msg")], [("right", "1 processor, 40 dollars", "sand")], list=rows("routes 40", "print 8")),
        beat("Each team gets its own row, and the money stays in one budget.", None,
             ["list"], [], [("right", "showback", "mint")]),
    ], ("insight", "Key idea", "Reserved is gone for all others, also when the app sleeps."), cluster=apps("ggg")),

    step("The empty part needs an owner too", ["cluster", "olivia", "data", "list"], ["cmd", "data", "list"], [
        beat("The teams reserve 2.8 of the ten processors.", "The teams reserve two point eight of the ten processors.",
             ["cluster"], [], [("mid", "112 of 400 dollars", "sand")], ("data",), ("data",)),
        beat("Kubernetes needs a part, and nobody reserved the rest.", None,
             ["list"], [("list", "msg")], [("right", "idle: 242 dollars", "danger")], ("data",), ("data",), list=rows("teams 112", "idle 242")),
        beat("The platform team owns this row, because it picks the servers.", None,
             ["olivia"], [], [("olivia", "platform team", "mint"), ("right", "idle: 242 dollars", "mint")], ("data",), ("data",)),
        beat("Outside of the cluster, a database gets a tag with the same name.", None,
             ["data"], [], [("low", "team = tracking", "mint")], (), ("data",)),
    ], ("insight", "Key idea", "The same team names in the cluster and in the cloud."), cluster=apps("ggg"), list=rows("routes 40", "print 8")),

    step("Count your teams", ["cluster", "olivia", "files", "list"], ["cmd", "files", "list"], [
        beat("One team needs a template and a label, and nothing more.", None,
             ["files"], [("files", "mine")], [("low", "a template, a label", "mint")], ("list",), ("list",)),
        beat("Some teams in one cluster also need a policy and a cost list.", None,
             ["list"], [("list", "msg")], [("right", "each week", "mint"), ("low", "a template, a label", "mint")]),
        beat("Many teams also need a platform team and a catalog.", None,
             ["olivia"], [], [("olivia", "platform team", "mint")]),
    ], ("next", "Your turn", "Show your Pods with their team, and give the first empty one a name."), cluster=apps("ggg"), list=rows("routes 40", "print 8"), files={}),
]
for i, s in enumerate(STEPS):
    s["part"] = i
    s["set"] = {k: v for k, v in s["set"].items() if v}

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. A cluster with three apps stands in the middle, or the template for new services. Olivia with her laptop is at the top left. "
           "At the bottom left stands the test system, an old project, the new service, an app at the entrance, or a database. At the bottom right stands the bill, a service, the catalog, the report or the cost list.",
    "legend": [["a command", "req"], ["files", "mine"], ["an answer", "msg"], ["a problem", "poison"]],
    "view": {"wide": [-279, -166, 558, 396], "phone": [-194, -166, 396, 376]},
    "slots": SLOTS,
    "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": "end", "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    OUT.write_text(json.dumps(STAGE, ensure_ascii=False, indent=1) + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if [w for w in n if not 6 <= w <= 16] else "")
