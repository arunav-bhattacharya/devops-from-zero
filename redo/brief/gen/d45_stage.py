"""The lesson diagram of d45, "Helm and Kustomize": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d45_stage.py      writes redo/content/stage/d45.stage.json (only the object `stage`)

The map, the same places in each step:
  left           Sam with his laptop, and behind him the chart with its defaults
  middle         the API server
  right          the notes of Helm in the cluster (outer), and the list of Sam, values-prod.yaml (inner)
  below          the servers web-1 and web-2 with the copies of the shop

A copy: orange = version 2.0, green = version 2.1, red or empty = gone. The kitchen of the film is not in the diagram.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d45.stage.json"
BASE = ["post", "pl", "pc", "pd", "p1", "p2", "sam", "n1", "n2"]
LINK = ["sam", "notes", "n1", "n2"]

THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "API server", "opts": {"on": "api"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pc": {"kind": "LinkPoint", "at": [-2, 0], "phone": [-2, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "sam": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Sam", "opts": person("Sam", hold="laptop")},
    "chart": {"kind": "Form", "at": [-10, 2], "phone": [-10, 6], "name": "The chart", "tag": "over", "opts": {"scale": 1.35, "rows": [{}, {}]}},
    "conf": {"kind": "Form", "at": [-2, 10], "phone": [-6, 10], "name": "The list", "tag": "over", "opts": {"scale": 1.35, "rows": [{}, {}]}},
    "base": {"kind": "Form", "at": [-10, 2], "phone": [-10, 6], "name": "The base", "tag": "over", "opts": {"scale": 1.35, "rows": [{}, {}]}},
    "patch": {"kind": "Form", "at": [2, 13], "phone": [0, 10], "name": "The patch", "opts": {"scale": 1.35, "rows": [{}]}},
    "plan": {"kind": "Form", "at": [2, 13], "phone": [0, 10], "name": "The plan", "opts": {"scale": 1.35, "rows": [{}, {}]}},
    "ftest": {"kind": "Form", "at": [-10, 2], "phone": [-10, 6], "name": "Test file", "tag": "over", "opts": {"scale": 1.35, "rows": [{}, {}]}},
    "result": {"kind": "Form", "at": [2, 13], "phone": [0, 10], "name": "The result", "opts": {"scale": 1.35, "rows": [{}, {}]}},
    "fprod": {"kind": "Form", "at": [2, 13], "phone": [0, 10], "name": "Live file", "opts": {"scale": 1.35, "rows": [{}, {}]}},
    "notes": {"kind": "Ledger", "at": [2, 13], "phone": [0, 10], "name": "Notes", "opts": {"rows": 1}},
    "n1": {"kind": "ClusterNode", "at": [1, -11], "phone": [1, -10], "name": "web-1"},
    "n2": {"kind": "ClusterNode", "at": [11, -1], "phone": [10, -1], "name": "web-2"},
}
LINKS = {"sam": ["sam", "pl", "both"], "notes": ["pd", "notes", "both"], "n1": ["p1", "n1", "both"], "n2": ["p2", "n2", "both"]}
SLOTS = {
    "sam": {"wide": [-210, 20], "phone": [-140, 27]},
    "chart": {"wide": [-112, -147], "phone": [-60, -164]},
    "base": {"wide": [-112, -147], "phone": [-60, -164]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "conf": {"wide": [112, -147], "phone": [70, -164]},
    "plan": {"wide": [210, 32], "phone": [140, 39]},
    "ftest": {"wide": [-112, -147], "phone": [-60, -164]},
    "result": {"wide": [210, 32], "phone": [140, 39]},
    "fprod": {"wide": [210, 32], "phone": [140, 39]},
    "patch": {"wide": [210, 32], "phone": [140, 39]},
    "notes": {"wide": [210, 32], "phone": [140, 39]},
    "n1": {"wide": [-140, 180], "phone": [-126, 175]},
    "n2": {"wide": [140, 180], "phone": [126, 175]},
}


def node(pods=""):
    """one letter for each copy: o (2.0), n (2.1), x (gone)"""
    return {"pods": [{"o": "on", "n": "new", "x": "lost"}[c] for c in pods], "kubelet": True}


def rows(*r): return {"rows": [({"label": x} if x else {}) for x in r]}


def note(n): return {"rows": n}


ONE, HOLE, SIX, NEW = rows("copies: 1", "ver: 2.0"), rows("copies: ?", ""), rows("copies: 6", "ver: 2.0"), rows("copies: 6", "ver: 2.1")


def beat(say, voice=None, mark=(), move=(), notes=(), **state):
    b = {"say": say}
    if voice: b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes]); b["set"] = state
    return b


def step(title, beats, rule, more=(), **state):
    here = [i for i in LINK if i != "notes" or "notes" in more]
    out = []
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in here}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": BASE + list(more), "set": state, "links": {}, "beats": out, "callout": list(rule)}


ALL = ("chart", "conf", "notes")
STEPS = [
    step("One healthy copy, and a long queue", [
        beat("Before the command, six copies share the orders.", None,
             ["n1", "n2"], [], [("n1", "3 copies", "mint"), ("n2", "3 copies", "mint")]),
        beat("Then Sam sends one short command with the new version.", None,
             ["sam"], [("sam", "req")], [("sam", "one short command", "violet")]),
        beat("Now one copy is left on web-1, and it is healthy.", "Now one copy is left on web one, and it is healthy.",
             ["n1"], [("n1", "msg"), ("n2", "kill")], [("n1", "1 copy", "danger"), ("n2", "no copy", "danger")], n1=node("n"), n2=node(), plan=rows("copies: 1", "ver: 2.1")),
        beat("But four orders come in a second, and it completes two.", None,
             ["n1"], [], [("n1", "after 60 s: 1 minute", "danger")]),
        beat("Kubernetes reports no fault, because the plan wants one copy.", None,
             ["post", "plan"], [], [("post", "READY 1/1", "sand"), ("plan", "copies: 1", "danger")]),
    ], ("warn", "The trap", "Kubernetes compares with the plan, and the plan was wrong."), ("plan",), plan=SIX, n1=node("ooo"), n2=node("ooo")),

    step("The same line stands in two files", [
        beat("Before Helm, Sam has two full files: for the test and for production.", None,
             ["sam"], [], [("sam", "two files", "violet")]),
        beat("Each one has 25 lines, and only three of them are different.", "Each one has twenty-five lines, and only three of them are different.",
             ["ftest", "fprod"], [], [("ftest", "copies: 1", "sand"), ("fprod", "copies: 6", "sand")]),
        beat("He changes a line for the test, and he forgets the other file.", None,
             ["ftest"], [], [("ftest", "a new line", "violet"), ("fprod", "forgotten", "danger")]),
        beat("Kubernetes takes both files, and nobody gets a warning.", None,
             ["post"], [("sam", "req")], [("post", "no warning", "danger")]),
    ], ("insight", "Key idea", "A line that stands in two places gets different one day."), ("ftest", "fprod"), ftest=ONE, fprod=SIX, n1=node("ooo"), n2=node("ooo")),

    step("A list fills the hole", [
        beat("The template has the line of the copies, with a hole for the number.", None,
             ["chart"], [], [("chart", "replicas: a hole", "violet")]),
        beat("The number stands on a list: copies, 6.", "The number stands on a list, copies, six.",
             ["conf"], [], [("conf", "copies: 6", "violet")]),
        beat("On the laptop, Helm puts the 6 into the hole and prints the line.", "On the laptop, Helm puts the six into the hole and prints the line.",
             ["sam", "result"], [], [("sam", "helm template", "violet"), ("result", "replicas: 6", "mint")], result=rows("replicas: 6", "")),
        beat("Nothing goes to the cluster here, so a try costs nothing.", None,
             ["post"], [], [("post", "nothing comes", "sand")]),
    ], ("insight", "Key idea", "One text with a hole fits all shops."), ("chart", "conf", "result"), n1=node(), n2=node(), result=rows("", ""), chart=HOLE, conf=rows("copies: 6", "")),

    step("Your list goes over the defaults", [
        beat("The chart has a default for each hole: one copy, version 2.0.", "The chart has a default for each hole, one copy, version two point zero.",
             ["chart"], [], [("chart", "defaults", "sand")]),
        beat("Production has a list of its own, and it says six copies.", None,
             ["conf"], [], [("conf", "values-prod.yaml", "violet")]),
        beat("Helm begins with the defaults, and then writes the list over them.", None,
             ["chart", "conf"], [], [("result", "the list wins", "mint")], result=SIX),
        beat("Sam reads the finished file before he sends it.", None,
             ["sam", "result"], [], [("sam", "helm template", "violet"), ("result", "6 copies, no hole", "mint")]),
    ], ("tip", "Do this", "Look at the result with helm template before each upgrade."), ("chart", "conf", "result"), n1=node(), n2=node(), result=rows("", ""), chart=ONE, conf=SIX),

    step("One new value replaces the list", [
        beat("Sam installs the chart with his list, and six copies start.", None,
             ["n1", "n2"], [("sam", "mine"), ("n1", "msg", 900), ("n2", "msg", 900)], [("n1", "3 copies", "mint"), ("n2", "3 copies", "mint")], n1=node("ooo"), n2=node("ooo")),
        beat("Helm writes a note into the cluster: revision 1, with the full list.", "Helm writes a note into the cluster, revision one, with the full list.",
             ["notes"], [("notes", "write")], [("notes", "1: the full list", "mint")], notes_=note(1)),
        beat("Weeks later, Sam gives an upgrade with only the new version.", None,
             ["sam"], [("sam", "req")], [("sam", "--set version=2.1", "violet")]),
        beat("Helm takes this as the full list, so the copies get the default.", None,
             ["chart"], [("notes", "write")], [("chart", "copies: 1", "danger"), ("notes", "2: one line", "danger")], notes_=note(2)),
        beat("Five copies go away, and Helm answers: deployed.", None,
             ["n1", "n2"], [("n1", "msg"), ("n2", "kill")], [("n1", "1 copy", "danger"), ("n2", "no copy", "danger")], n1=node("n"), n2=node()),
    ], ("warn", "The trap", "The old list is still in note 1, but Helm does not open it."), ALL, n1=node(), n2=node(), chart=ONE, conf=SIX, notes=note(0)),

    step("Go back, then give the full list", [
        beat("Sam goes back to revision 1, and Helm sends its files again.", "Sam goes back to revision one, and Helm sends its files again.",
             ["sam", "notes"], [("sam", "req"), ("notes", "back", 900, "back")], [("sam", "helm rollback", "violet")]),
        beat("Six copies are back, with the old version 2.0.", "Six copies are back, with the old version two point zero.",
             ["n1", "n2"], [("n1", "msg"), ("n2", "msg"), ("notes", "write", 900)], [("n1", "3 copies, 2.0", "sand"), ("n2", "3 copies, 2.0", "sand"), ("notes", "3: rollback to 1", "sand")], n1=node("ooo"), n2=node("ooo"), notes_=note(3)),
        beat("Now he writes the new version into his list.", None,
             ["conf"], [], [("conf", "version: 2.1", "violet")], conf=NEW),
        beat("He gives the full list with the upgrade, so nothing is lost.", None,
             ["n1", "n2"], [("sam", "mine"), ("n1", "msg", 900), ("n2", "msg", 900), ("notes", "write", 900)], [("sam", "the full list", "violet"), ("n1", "3 copies, 2.1", "mint"), ("n2", "3 copies, 2.1", "mint"), ("notes", "4: the full list", "mint")], n1=node("nnn"), n2=node("nnn"), notes_=note(4)),
    ], ("tip", "Do this", "Give the full list with each upgrade."), ALL, n1=node("n"), n2=node(), chart=ONE, conf=SIX, notes=note(2)),

    step("A small change on a normal file", [
        beat("With Kustomize, Sam has a normal file with one copy: the base.", "With Kustomize, Sam has a normal file with one copy, the base.",
             ["base"], [], [("base", "a normal file", "sand")]),
        beat("A patch with the number 6 lies on top of it, for production.", "A patch with the number six lies on top of it, for production.",
             ["patch"], [], [("patch", "only 6 copies", "violet")]),
        beat("Sam sends the result with kubectl, and six copies start.", "Sam sends the result with cube control, and six copies start.",
             ["n1", "n2"], [("sam", "mine"), ("n1", "msg", 900), ("n2", "msg", 900)], [("n1", "3 copies", "mint"), ("n2", "3 copies", "mint")], n1=node("ooo"), n2=node("ooo")),
        beat("Nobody writes a note, so the way back is the older file in Git.", None,
             ["post"], [], [("post", "no revisions", "sand")]),
    ], ("insight", "Key idea", "The base has no holes, and the patch has only the difference."), ("base", "patch"), n1=node(), n2=node(), base=ONE, patch=rows("copies: 6")),

    step("Six copies share the work again", [
        beat("Each value of production stands on one list, and the list is in Git.", None,
             ["conf"], [], [("conf", "in Git", "mint")]),
        beat("Before an upgrade, Sam compares it with the last note of Helm.", None,
             ["notes", "sam"], [("notes", "back", 0, "back")], [("notes", "helm get values", "violet")]),
        beat("Then the orders come, and six copies share them.", None,
             ["n1", "n2"], [], [("n1", "no queue", "mint"), ("n2", "no queue", "mint")]),
    ], ("next", "Your turn", "Which of your releases has a value that stands in no file?"), ALL, n1=node("nnn"), n2=node("nnn"), chart=ONE, conf=NEW, notes=note(4)),
]
for i, s in enumerate(STEPS):
    s["part"] = i
    for b in s["beats"]:      # the notes of a beat and the thing "notes" have one word: notes_ is the thing
        if "notes_" in b.get("set", {}): b["set"]["notes"] = b["set"].pop("notes_")

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Sam is at the left with his laptop, and behind him stands the chart with its defaults. The API server is in the middle. "
           "At the right are the list of Sam for production and the notes of Helm in the cluster. Below are two servers with six copies of the shop, and with one copy after the short command.",
    "legend": [["a command", "req"], ["the files", "mine"], ["an order", "msg"], ["an answer", "back"], ["a new note", "write"], ["a copy goes", "kill"]],
    "view": {"wide": [-275, -166, 550, 374], "phone": [-207, -194, 414, 400]},
    "slots": SLOTS, "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": a[2], "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    OUT.write_text(json.dumps(STAGE, ensure_ascii=False, indent=1) + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if any(not 6 <= w <= 16 for w in n) else "")
