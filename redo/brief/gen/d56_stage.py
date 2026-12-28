"""The lesson diagram of d56, "Collect the logs of a whole cluster": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d56_stage.py      writes redo/content/stage/d56.stage.json (only the object `stage`)

The map, the same places in each step:
  lower left     the node "worker" with a Pod of the shop
  lower right    the node "worker2" with a Pod of the shop
  between each node and the middle: its own Fluent Bit
  middle         Elasticsearch
  upper left     Max with his laptop
  upper right    the days: one row for each index

The town of the film is not in the diagram. The facts come from redo/brief/runs/d56; 28 December is 15 May, as in the film.
"""
import json
import pathlib

from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d56.stage.json"
ALL = ["n1", "n2", "b1", "b2", "store", "days", "max"]
LINK = ["n1", "n2", "b1", "b2", "days", "max"]

THINGS = {
    "n1": {"kind": "ClusterNode", "at": [0, -16], "phone": [3, -13], "name": "worker", "opts": {"pods": ["on"]}},
    "n2": {"kind": "ClusterNode", "at": [16, 0], "phone": [13, -3], "name": "worker2", "opts": {"pods": ["on"]}},
    "b1": {"kind": "Funnel", "at": [0, -7], "phone": [0, -5], "name": "Fluent Bit"},
    "b2": {"kind": "Funnel", "at": [7, 0], "phone": [5, 0], "name": "Fluent Bit"},
    "store": {"kind": "Cylinder", "at": [0, 0], "phone": [0, 0], "name": "Elasticsearch", "tag": "over", "opts": {"rx": 34, "h": 36, "icon": "database"}},
    "days": {"kind": "Form", "at": [0, 13], "phone": [0, 9], "name": "Days", "opts": {"scale": 1.35, "rows": [{"label": "May 5"}, {"label": "May 6"}, {"label": "May 15"}]}},
    "max": {"kind": "Person", "at": [-13, 0], "phone": [-9, 0], "name": "Max", "opts": person("Max", hold="laptop")},
}
LINKS = {"n1": ["n1", "b1"], "b1": ["b1", "store"], "n2": ["n2", "b2"], "b2": ["b2", "store"], "days": ["store", "days", "both"], "max": ["max", "store", "both"]}
SLOTS = {
    "n1": {"wide": [-224, 186], "phone": [-122, 186]},
    "n2": {"wide": [224, 186], "phone": [122, 186]},
    "store": {"wide": [0, -106], "phone": [0, -112]},
    "max": {"wide": [-200, -20], "phone": [-138, -140]},
    "days": {"wide": [200, 0], "phone": [138, -140]},
}
W1, W2, F1, F2 = ("n1", "write"), ("n2", "write"), ("b1", "write", 1000), ("b2", "write", 1000)
ASK, ANS = ("max", "msg"), ("max", "back", 1100, "back")


def rows(*r): return {"rows": [{"label": x} if x else {} for x in r]}


def pods(*p): return {"pods": list(p)}


def beat(say, voice=None, mark=(), move=(), notes=(), add=(), **sets):
    b = {"say": say}
    if voice: b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes], add=list(add)); b["set"] = sets
    return b


def step(title, beats, rule, hide=(), **sets):
    out, off = [], [l for l in LINK if l in hide or any(e in hide for e in LINKS[l][:2])]
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in LINK if i not in off}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": [t for t in ALL if t not in hide], "set": sets, "links": {i: "hide" for i in off}, "beats": out, "callout": list(rule)}


STEPS = [
    step("The store says no", [
        beat("Max asks the store how full its disk is.", None, ["max"], [ASK, ANS], [("max", "disk: 95 percent", "danger")]),
        beat("He sends one new line, and the store refuses it with error 429.", "He sends one new line, and the store refuses it with the error four twenty-nine.", ["store"], [ASK, ANS], [("store", "429: no new line", "danger")]),
        beat("A search for an old line still works, so nobody saw the fault.", None, ["max"], [ASK, ("days", "back", 600, "back"), ANS], [("max", "an old line comes", "mint")]),
        beat("The last day in the store is the ninth of May.", None, ["days"], [], [("days", "nothing after May 9", "danger")]),
    ], ("warn", "The trap", "The shop does not need the log store, so it does not feel the fault."), hide=["b1", "b2"], days=rows("May 7", "May 8", "May 9")),

    step("One collector on each node", [
        beat("Each node writes the lines of its containers into files.", None, ["n1", "n2"], [], [("n1", "its own log files", "violet"), ("n2", "its own log files", "violet")]),
        beat("The DaemonSet puts one Fluent Bit on each node.", "The daemon set puts one Fluent Bit on each node.", ["b1", "b2"], [], [("n1", "1 Fluent Bit", "mint"), ("n2", "1 Fluent Bit", "mint")], add=["b1", "b2"]),
        beat("Each one reads only the files of its own node.", None, ["b1", "b2"], [W1, W2]),
        beat("All of them send the lines to the same store.", None, ["store"], [W1, W2, F1, F2], [("store", "the lines of all nodes", "mint")]),
    ], ("insight", "Key idea", "A new node gets its collector by itself."), hide=["b1", "b2"]),

    step("Who wrote this line?", [
        beat("The shop runs in two Pods, and each one can write the same line.", None, ["n1", "n2"], [], [("n1", "seat sold: 12A", "violet"), ("n2", "seat sold: 12A", "violet")]),
        beat("The Kubernetes filter adds the Pod, the namespace and the node.", None, ["b1", "b2"], [W1, W2], [("n1", "host: worker", "mint"), ("n2", "host: worker2", "mint")]),
        beat("So the store has the line and the place that it comes from.", None, ["store"], [F1, F2], [("store", "seat 12A, two Pods", "mint")]),
        beat("Max sees that two Pods sold the same seat.", None, ["max"], [ASK, ANS], [("max", "the reason: two lists", "mint")]),
    ], ("insight", "Key idea", "The file name on the node already has the names.")),

    step("One error in one piece", [
        beat("A Python error in one Pod has eight lines.", None, ["n1"], [], [("n1", "KeyError: 8 lines", "danger")]),
        beat("Without a rule, the store gets eight documents.", None, ["store"], [W1, F1], [("store", "8 pieces", "danger")]),
        beat("The multiline rule says how a new event begins.", None, ["b1"], [], [("n1", "{ or Traceback", "violet")]),
        beat("Now the full error comes as one document.", None, ["store"], [W1, F1], [("store", "1 error, 1 document", "mint")]),
    ], ("tip", "Do this", "Look at one real error in your store. Is it in one piece?")),

    step("What a full disk does", [
        beat("Ten old days fill the disk up to 95 percent.", "Ten old days fill the disk up to ninety-five percent.", ["days"], [], [("store", "disk: 95 percent", "danger")]),
        beat("The store refuses new lines, and Fluent Bit tries again.", None, ["store"], [W1, F1, ("b1", "back", 2000, "back")], [("store", "429: no new line", "danger")]),
        beat("The node replaces its log files, and lines in old files are lost.", None, ["n1"], [], [("n1", "old files are replaced", "danger")]),
        beat("Max deletes the oldest day, and the store opens by itself.", None, ["days"], [ASK, ("days", "kill", 900), W2, F2], [("days", "May 5 is gone", "sand"), ("store", "disk: 86 percent", "mint")], days=rows("May 6", "May 7", "May 15")),
    ], ("warn", "The trap", "The store is closed, and nobody in the shop feels it."), days=rows("May 5", "May 6", "May 15")),

    step("An end date for old lines", [
        beat("Max sends a rule: delete an index after seven days.", None, ["max"], [ASK], [("max", "seven-days.json", "violet")]),
        beat("The index template gives this rule to each new day.", None, ["days"], [("days", "write")], [("days", "new days have it", "mint")]),
        beat("The old days came before the template, so he gives them the rule by hand.", None, ["days"], [ASK, ("days", "write", 900)], [("days", "old days have it too", "mint")]),
        beat("Three old days go away, and the disk is at 61 percent.", "Three old days go away, and the disk is at sixty-one percent.", ["days"], [("days", "kill")], [("days", "May 6 to 8 are gone", "sand"), ("store", "disk: 61 percent", "mint")], days=rows("May 9", "May 10", "May 15")),
    ], ("insight", "Key idea", "A day is one index, so it goes away as one piece."), days=rows("May 6", "May 7", "May 15")),

    step("When you need it", [
        beat("Each node has its collector, and one store has all lines.", None, ["store"], [W1, W2, F1, F2], [("store", "one place for all", "mint")]),
        beat("This store needs a disk, memory, and a person who looks after it.", None, ["store"], [], [("store", "about 1.4 GB of memory", "sand")]),
        beat("An alarm at 80 percent comes before the store closes.", "An alarm at eighty percent comes before the store closes.", ["max"], [("max", "back", 0, "back")], [("max", "alarm: 80 percent", "mint")]),
        beat("Max asks for the oldest and for the newest line.", None, ["max"], [ASK, ANS], [("days", "oldest: May 9", "mint"), ("max", "newest: today", "mint")]),
    ], ("tip", "Do this", "Ask your store for its oldest and its newest line today."), days=rows("May 9", "May 10", "May 15")),
]
for i, s in enumerate(STEPS): s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Two nodes with a Pod of the shop stand at the lower left and the lower right. Each one has its own Fluent Bit, which sends the lines "
           "to Elasticsearch in the middle. Max stands at the upper left. The days of the store are a list at the upper right.",
    "legend": [["a log line", "write"], ["a question", "msg"], ["an answer", "back"], ["a deletion", "kill"]],
    "view": {"wide": [-310, -170, 620, 400], "phone": [-207, -170, 414, 400]},
    "slots": SLOTS, "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": a[2] if len(a) > 2 else "end", "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    OUT.write_text(json.dumps(STAGE, ensure_ascii=False, indent=1) + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if [w for w in n if not 6 <= w <= 16] else "")
