"""The lesson diagram of d50, "How Prometheus collects numbers": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d50_stage.py      writes redo/content/stage/d50.stage.json (only the object `stage`)

The map, the same places in each step:
  left           Leo, who asks
  middle         Prometheus
  right          the memory of Prometheus as a gauge (inner), and its disk with the time series (outer)
  below          the two targets: the shop, and the node exporter

The nurse of the film is not in the diagram. The numbers come from redo/brief/runs/d50. Places: see d38_stage.py.
"""
import json
import pathlib

from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d50.stage.json"

POST = ["post", "pl", "pc", "pd", "p1", "p2"]
ALL = POST + ["leo", "mem", "disk", "shop", "node"]
LINK = ["leo", "mem", "disk", "shop", "node"]

THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "Prometheus", "opts": {"on": "store"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pc": {"kind": "LinkPoint", "at": [-2, 0], "phone": [-3, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "leo": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Leo", "opts": person("Leo", hold="laptop")},
    "mem": {"kind": "Gauge", "at": [-2, 10], "phone": [-3, 8], "name": "Memory", "tag": "over", "opts": {"value": 0.1, "scale": 1.3}},
    "disk": {"kind": "Cylinder", "at": [2, 13], "phone": [0, 10], "name": "Disk", "opts": {"rx": 30, "h": 30, "icon": "database"}},
    "shop": {"kind": "App", "at": [1, -11], "phone": [1, -10], "name": "Bookshop"},
    "node": {"kind": "Server", "at": [11, -1], "phone": [10, -1], "name": "Node exporter", "opts": {"units": 2, "a": 52}},
}
LINKS = {
    "leo": ["leo", "pl", "both"], "mem": ["pc", "mem"], "disk": ["pd", "disk", "both"], "shop": ["p1", "shop", "both"], "node": ["p2", "node", "both"],
}
SLOTS = {
    "leo": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "disk": {"wide": [210, 20], "phone": [140, 27]},
    "shop": {"wide": [-140, 194], "phone": [-126, 190]},
    "node": {"wide": [140, 194], "phone": [126, 190]},
}
VISIT, PAGE = ("shop", "req"), ("shop", "back", 1300, "back")
VISIT2, PAGE2 = ("node", "req"), ("node", "back", 1300, "back")
ASK, ANSWER = ("leo", "msg"), ("leo", "back", 1300)
KEEP = ("disk", "write", 2200)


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
    step("The graphs that stopped", [
        beat("Each new customer makes one more row of numbers in the shop.", None,
             ["shop"], [], [("shop", "a label: customer", "danger")]),
        beat("Prometheus gets all these rows, and keeps them in its memory.", None,
             ["mem"], [VISIT, PAGE, ("mem", "mine", 2200)], [("post", "one row for each customer", "danger")], mem={"value": 0.7}),
        beat("At ten past three, the memory is full, and Prometheus is dead.", None,
             ["post"], [("mem", "mine")], [("post", "memory full: dead", "danger")], mem={"value": 1}),
        beat("The shop is only slow, but Leo asks for a graph and gets nothing.", None,
             ["leo"], [ASK], [("leo", "no graph", "danger"), ("shop", "slow, but it runs", "sand")]),
    ], ("warn", "The trap", "The rows come with the customers, so a small test looks good."), hide=["node"]),

    step("One page with numbers", [
        beat("The shop shows its numbers on one page with the address /metrics.", "The shop shows its numbers on one page with the address slash metrics.",
             ["shop"], [], [("shop", "the page /metrics", "violet")]),
        beat("Two customers paid, so one line of the page ends with 2.0.", "Two customers paid, so one line of the page ends with a two.",
             ["shop"], [], [("shop", "answers for /pay: 2.0", "mint")]),
        beat("Leo can read this page with curl, and he needs no Prometheus for it.", None,
             ["leo"], [], [("leo", "curl", "sand")]),
        beat("But the page forgets the 1 when it shows the 2.", "But the page forgets the one when it shows the two.",
             ["shop"], [], [("shop", "only this moment", "danger")]),
    ], ("insight", "Key idea", "A metric is a number with a name and with labels."), hide=["node", "mem"]),

    step("Prometheus makes its round", [
        beat("Every 15 seconds, Prometheus visits the shop and gets its page.", "Every fifteen seconds, Prometheus visits the shop and gets its page.",
             ["shop"], [VISIT, PAGE], [("shop", "target: shop:8000", "violet")]),
        beat("Linux has no such page, so the node exporter shows its numbers.", None,
             ["node"], [VISIT2, PAGE2], [("node", "target: node-exporter:9100", "violet")]),
        beat("Prometheus writes each value with its time to the disk.", None,
             ["disk"], [("disk", "write")], [("disk", "value and time", "mint")]),
        beat("Leo stops the node exporter, the next visit fails, and up is 0.", "Leo stops the node exporter, the next visit fails, and up is zero.",
             ["node"], [VISIT2, ("node", "kill", 1300, "back")], [("node", "stopped", "danger"), ("post", "up 0", "danger")]),
    ], ("insight", "Key idea", "The targets send nothing. Prometheus starts each visit.")),

    step("What a time series is", [
        beat("The shop has one line for the front page, and one line for /pay.", "The shop has one line for the front page, and one line for the payments.",
             ["shop"], [VISIT, PAGE], [("shop", "two paths, two lines", "violet")]),
        beat("On the disk, each line becomes a time series of its own.", None,
             ["disk"], [("disk", "write"), ("disk", "write", 900)], [("disk", "two time series", "mint")]),
        beat("Leo asks for the last minute, and gets four values with their times.", None,
             ["leo"], [ASK, ANSWER], [("leo", "2, 2, 3, 3", "mint")]),
        beat("The histogram needs 11 time series for each path, because each box is one.", "The histogram needs eleven time series for each path, because each box is one.",
             ["disk"], [("disk", "write")], [("disk", "11 for each path", "sand")]),
    ], ("insight", "Key idea", "One name and one set of labels: this is one time series."), hide=["node", "mem"]),

    step("What a label costs", [
        beat("Leo opens the page /orders for the first time: 12 new time series.", "Leo opens the page with the orders for the first time: twelve new time series.",
             ["shop"], [VISIT, PAGE], [("shop", "one new path: 12 more", "sand")]),
        beat("Then he adds the label for the customer, and sends 1,000 customers.", "Then he adds the label for the customer, and sends one thousand customers.",
             ["shop"], [VISIT, PAGE], [("shop", "1,000 time series", "danger")], mem={"value": 0.35}),
        beat("With 30,000 customers, a Prometheus with only 64 MB is dead.", "With thirty thousand customers, a Prometheus with only sixty-four megabytes is dead.",
             ["mem"], [VISIT, PAGE, ("mem", "mine", 2200)], [("shop", "30,000 customers", "danger"), ("post", "Exited (137)", "danger")], mem={"value": 1}),
        beat("A new start reads all rows back from the disk, so it dies again.", None,
             ["disk"], [("disk", "back", 0, "back"), ("mem", "mine", 1300)], [("disk", "all rows come back", "danger")]),
    ], ("warn", "The trap", "The values of all labels multiply."), hide=["node"]),

    step("Find and remove the bad label", [
        beat("Leo asks for the largest metric, and the page TSDB status names the label.", "Leo asks for the largest metric, and the page T S D B status names the label.",
             ["leo"], [ASK, ANSWER], [("leo", "customer: 30,000", "danger")], mem={"value": 0.9}),
        beat("He takes the label out, and the next visit brings only some lines.", None,
             ["shop"], [VISIT, PAGE], [("shop", "about 50 lines", "mint"), ("leo", "label removed", "mint")]),
        beat("The memory gets free later: Prometheus clears it about every two hours.", None,
             ["mem"], [("mem", "mine")], [("post", "old rows go away", "sand")], mem={"value": 0.1}),
        beat("A limit of 500 lines now protects the graphs of all others.", "A limit of five hundred lines now protects the graphs of all others.",
             ["post"], [VISIT, PAGE, VISIT2, PAGE2], [("post", "sample_limit: 500", "mint"), ("node", "its graphs are safe", "mint")]),
    ], ("tip", "Do this", "Write the number of the customer into the log, not into a label.")),

    step("When you need it", [
        beat("For one small app, one check in each minute and the log are enough.", None,
             ["shop"], [], [("shop", "one check and the log", "sand")]),
        beat("With many programs, Prometheus visits them all.", None,
             ["post"], [VISIT, PAGE, VISIT2, PAGE2], [("post", "one place for all", "violet")]),
        beat("With 2,300 time series, 15 days need about 400 MB on the disk.", "With two thousand three hundred time series, fifteen days need about four hundred megabytes on the disk.",
             ["disk"], [("disk", "write")], [("disk", "15 days: 400 MB", "sand")]),
        beat("The shop gets slow again, but now Leo has the last hour in front of him.", None,
             ["leo"], [ASK, ANSWER], [("leo", "all graphs are there", "mint")]),
    ], ("tip", "Do this", "Ask your Prometheus for its five largest metrics today.")),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Leo is at the left, and Prometheus is in the middle. The memory and the disk of Prometheus are at the right. "
           "The two targets are below: the bookshop and the node exporter.",
    "legend": [["a visit", "req"], ["a page or an answer", "back"], ["a failed visit", "kill"], ["a question", "msg"], ["a value to the disk", "write"], ["memory", "mine"]],
    "view": {"wide": [-275, -136, 550, 348], "phone": [-207, -170, 414, 380]},
    "slots": SLOTS,
    "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": a[2] if len(a) > 2 else "end", "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    OUT.write_text(json.dumps(STAGE, ensure_ascii=False, indent=1) + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if [w for w in n if not 6 <= w <= 16] else "")
