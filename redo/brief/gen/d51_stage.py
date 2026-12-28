"""The lesson diagram of d51, "Questions to Prometheus with PromQL": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d51_stage.py      writes redo/content/stage/d51.stage.json (only the object `stage`)

The map, the same places in each step:
  left           Leo, who asks
  middle         Prometheus, which calculates
  right          the disk with the values and their times
  below          Bruno, who sees the graph (left), and the shop with its copies (right)

The step counter of the film is not in the diagram. The numbers come from redo/brief/runs/d51. The look of the things: d50_stage.py.
"""
import json
import pathlib

from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d51.stage.json"
BRUNO = {"role": "engineer", "cut": "crop", "hair": "#9A9A98", "shirt": "#5A5F4C", "wears": "shirt", "skin": "light", "face": "right", "hold": "phone"}

ALL = ["post", "pl", "pd", "p1", "p2", "leo", "disk", "bruno", "shop"]
LINK = ["leo", "disk", "bruno", "shop"]
THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "Prometheus", "opts": {"on": "store"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "leo": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Leo", "opts": person("Leo", hold="laptop")},
    "disk": {"kind": "Cylinder", "at": [2, 13], "phone": [0, 10], "name": "Disk", "opts": {"rx": 30, "h": 30, "icon": "database"}},
    "bruno": {"kind": "Person", "at": [1, -11], "phone": [1, -10], "name": "Bruno", "opts": BRUNO},
    "shop": {"kind": "ClusterNode", "at": [11, -1], "phone": [9, -1], "name": "Bookshop", "opts": {"pods": ["on", None, None]}},
}
LINKS = {"leo": ["leo", "pl", "both"], "disk": ["pd", "disk", "both"], "bruno": ["p1", "bruno", "both"], "shop": ["p2", "shop", "both"]}
SLOTS = {
    "leo": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "disk": {"wide": [210, 20], "phone": [140, 27]},
    "bruno": {"wide": [-140, 190], "phone": [-126, 188]},
    "shop": {"wide": [140, 190], "phone": [112, 188]},
}
VISIT, PAGE = ("shop", "req"), ("shop", "back", 1300, "back")
KEEP, READ = ("disk", "write"), ("disk", "back", 900, "back")
ASK, ANSWER = ("leo", "msg"), ("leo", "back", 1300)
LOOK, GRAPH = ("bruno", "msg", 0, "back"), ("bruno", "back", 1300)
ONE, THREE, NEW = {"pods": ["on", None, None]}, {"pods": ["on", "on", "on"]}, {"pods": ["new", None, None]}


def beat(say, voice=None, mark=(), move=(), notes=(), **sets):
    b = {"say": say}
    if voice:
        b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes])
    b["set"] = sets
    return b


def step(title, beats, rule, hide=(), **sets):
    out, links = [], [i for i in LINK if i not in hide]
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": [t for t in ALL if t not in hide], "set": sets, "links": {i: "hide" for i in hide}, "beats": out, "callout": list(rule)}


STEPS = [
    step("The line that fell to zero", [
        beat("The shop counts each order, and Prometheus gets this number every 15 seconds.", "The shop counts each order, and Prometheus gets this number every fifteen seconds.",
             ["shop"], [VISIT, PAGE], [("shop", "counter: 90,000", "sand")]),
        beat("At noon a new version starts, and its counter begins at zero.", None,
             ["shop"], [VISIT, PAGE], [("shop", "new version: counter 0", "danger")], shop=NEW),
        beat("The graph asks for the raw counter, so Bruno sees almost zero.", None,
             ["bruno"], [LOOK, GRAPH], [("bruno", "orders: almost 0", "danger")]),
        beat("Customers order all the time, but he stops his campaign.", None,
             ["bruno"], [], [("shop", "customers still order", "mint"), ("bruno", "campaign stopped", "danger")]),
    ], ("warn", "The trap", "A raw counter falls at each restart."), shop=ONE),

    step("Ask with a name", [
        beat("Leo sends a query, and the name of the counter is enough.", None,
             ["leo"], [ASK, ANSWER], [("leo", "only a name", "violet")]),
        beat("Prometheus reads the newest value of each row from its disk.", None,
             ["disk"], [("disk", "back", 0, "back")], [("disk", "newest values", "violet")]),
        beat("With a label in braces, Leo gets only the rows for the payments.", None,
             ["leo"], [ASK, ANSWER], [("leo", 'path="/pay"', "mint")]),
        beat("No error has a row yet, so this query answers: no rows.", None,
             ["post"], [ANSWER], [("post", "no rows is not 0", "sand")]),
    ], ("insight", "Key idea", "A query only reads. It changes nothing."), shop=ONE),

    step("From a number to a speed", [
        beat("The window [5m] takes all values of the last five minutes.", "The window takes all values of the last five minutes.",
             ["disk"], [("disk", "back", 0, "back"), ("disk", "back", 700, "back")], [("disk", "20 values", "violet")]),
        beat("The function rate() divides the growth by the time: 5 each second.", "The function rate divides the growth by the time: five each second.",
             ["post"], [ANSWER], [("post", "rate: 5 each second", "mint")]),
        beat("Leo restarts the shop, and the raw counter falls.", None,
             ["shop"], [VISIT, PAGE], [("shop", "counter begins at 0", "danger")], shop=NEW),
        beat("But rate() sees a smaller value, knows the restart, and counts on.", "But rate sees a smaller value, knows the restart, and counts on.",
             ["post"], [ANSWER], [("post", "still almost 5", "mint")]),
    ], ("insight", "Key idea", "A counter never goes down, so a fall is a restart."), shop=ONE),

    step("Add and divide", [
        beat("Three copies of the shop run now, and each one counts for itself.", None,
             ["shop"], [VISIT, PAGE], [("shop", "3 copies, 3 counters", "violet")]),
        beat("First rate() makes a speed of each counter, then sum() adds them.", "First rate makes a speed of each counter, then sum adds them.",
             ["post"], [READ], [("post", "sum: 5 each second", "mint")]),
        beat("Errors divided by all answers give the error share.", None,
             ["leo"], [ASK, ANSWER], [("leo", "errors / all", "violet")]),
        beat("With no error there is no row, so Leo adds: or vector(0).", "With no error there is no row, so Leo adds the words: or vector zero.",
             ["leo"], [ASK, ANSWER], [("leo", "error share: 0", "mint")]),
    ], ("tip", "Do this", "First rate, then sum. Never the other way."), shop=THREE),

    step("How slow is it?", [
        beat("The shop puts the time of each answer into boxes with limits.", None,
             ["shop"], [VISIT, PAGE], [("shop", "boxes: 0.01 to 2.5 s", "violet")]),
        beat("Prometheus adds the boxes, and looks for number 95 of 100.", "Prometheus adds the boxes, and looks for number ninety-five of one hundred.",
             ["post"], [READ], [("post", "p95: about @@P95S@@ s", "mint")]),
        beat("Leo freezes the store, so each payment waits one second and fails.", None,
             ["shop"], [VISIT, PAGE], [("shop", "store frozen", "danger")]),
        beat("Now all three answers change: orders, errors and p95.", "Now all three answers change: orders, errors, and P ninety-five.",
             ["leo"], [ASK, ANSWER], [("leo", "errors: @@ERR2@@%", "danger"), ("post", "p95: about @@P952@@ s", "danger")]),
    ], ("insight", "Key idea", "p95 is an estimate. It depends on the boxes."), shop=THREE),

    step("Keep the answer as a rule", [
        beat("Leo writes the query one time, into a file with rules.", None,
             ["leo"], [ASK], [("leo", "rules/shop.yml", "violet")]),
        beat("Every 15 seconds, Prometheus asks itself this question.", "Every fifteen seconds, Prometheus asks itself this question.",
             ["post"], [READ], [("post", "query runs by itself", "violet")]),
        beat("It keeps each answer on its disk, under a new and short name.", None,
             ["disk"], [KEEP], [("disk", "one short name", "mint")]),
        beat("The graph of Bruno asks only for this name.", None,
             ["bruno"], [LOOK, GRAPH], [("bruno", "orders for each minute", "mint")]),
    ], ("warn", "Be careful", "A rule has no values from the time before it."), shop=THREE),

    step("When you need it", [
        beat("For an invoice, ask the database of the shop, not Prometheus.", None,
             ["shop"], [], [("shop", "database: exact number", "sand")]),
        beat("Prometheus answers how fast, how many fail, and how slow.", None,
             ["post"], [ASK, ANSWER], [("post", "speed, share, p95", "violet")]),
        beat("At noon a new version starts, and the counters begin at zero.", None,
             ["shop"], [VISIT, PAGE], [("shop", "new version: counter 0", "sand")], shop={"pods": ["new", "new", "new"]}),
        beat("Bruno sees a line that goes on, and his campaign continues.", None,
             ["bruno"], [LOOK, GRAPH], [("bruno", "10 orders each minute", "mint")]),
    ], ("tip", "Do this", "Put rate() around one raw counter today."), shop=THREE),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Leo is at the left, and Prometheus is in the middle. The disk with the values and their times is at the right. "
           "Bruno with his phone and the bookshop with its copies are below.",
    "legend": [["a visit", "req"], ["a page or an answer", "back"], ["a query", "msg"], ["a value to the disk", "write"]],
    "view": {"wide": [-275, -136, 550, 362], "phone": [-207, -170, 414, 394]},
    "slots": SLOTS,
    "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": a[2], "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    from d51_story import VALUES
    t = json.dumps(STAGE, ensure_ascii=False, indent=1)
    for k, v in VALUES.items():
        t = t.replace(f"@@{k}@@", v or k)
    OUT.write_text(t + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if [w for w in n if not 6 <= w <= 16] else "")
