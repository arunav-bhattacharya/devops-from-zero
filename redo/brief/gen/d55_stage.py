"""The lesson diagram of d55, "All logs in one place": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d55_stage.py      writes redo/content/stage/d55.stage.json (only the object `stage`)

The map, the same places in each step. One line goes from the lower left to the upper right:
  left           the container of version 1.4
  below          the container of version 1.5
  between them   Fluent Bit, on the way to the store
  middle         Elasticsearch
  upper right    Kibana, and then Max at the right

The ship of the film is not in the diagram. The facts come from redo/brief/runs/d55. A step of the floor is 14 units: x = 14 (u + v), y = 7 (u - v) or so.
"""
import json
import pathlib

from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d55.stage.json"
ALL = ["old", "new", "bit", "store", "kib", "max"]
LINK = ["old", "new", "bit", "kib", "max"]

THINGS = {
    "old": {"kind": "Container", "at": [-10, -8], "phone": [-5, -6], "name": "Shop 1.4", "tag": "over", "opts": {"mat": "orange"}},
    "new": {"kind": "Container", "at": [12, -8], "phone": [8, -6], "name": "Shop 1.5", "opts": {"mat": "blue"}},
    "bit": {"kind": "Funnel", "at": [0, -8], "phone": [0, -6], "name": "Fluent Bit"},
    "store": {"kind": "Cylinder", "at": [0, 0], "phone": [0, 0], "name": "Elasticsearch", "tag": "over", "opts": {"rx": 34, "h": 36, "icon": "database"}},
    "kib": {"kind": "Lens", "at": [0, 8], "phone": [0, 6], "name": "Kibana", "tag": "over"},
    "max": {"kind": "Person", "at": [10, 8], "phone": [6, 6], "name": "Max", "opts": person("Max", face="left", hold="laptop")},
}
LINKS = {"old": ["old", "bit"], "new": ["new", "bit"], "bit": ["bit", "store"], "kib": ["store", "kib", "both"], "max": ["max", "kib", "both"]}
SLOTS = {
    "old": {"wide": [-215, 104], "phone": [-122, 128]},
    "new": {"wide": [56, 226], "phone": [28, 184]},
    "store": {"wide": [0, -106], "phone": [-20, -108]},
    "max": {"wide": [215, 92], "phone": [130, 92]},
}
L1, L2, IN = ("old", "write"), ("new", "write"), ("bit", "write", 1200)
ASK, ASK2 = ("max", "msg"), ("kib", "msg", 900, "back")
ANS, ANS2 = ("kib", "back", 1900), ("max", "back", 2800, "back")


def beat(say, voice=None, mark=(), move=(), notes=(), add=(), dim=(), **sets):
    b = {"say": say}
    if voice:
        b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes], add=list(add), dim=list(dim))
    b["set"] = sets
    return b


def step(title, beats, rule, hide=(), off=(), gone=9, late=0, **sets):
    out, links = [], [i for i in LINK if i not in off]
    for n, b in enumerate(beats):
        if n >= gone:
            b["dim"] = ["old"]      # from this sentence on, Docker has deleted the old container
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in links}
        if n < late:
            b["links"]["new"] = "hide"      # version 1.5 is not there yet
        elif late and n == late:
            b["add"] = ["new"]
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": [t for t in ALL if t not in hide], "set": sets, "links": {i: "hide" for i in off}, "beats": out, "callout": list(rule)}


ONLY = {"hide": ["bit", "store", "kib"], "off": LINK}
STEPS = [
    step("When a log goes away", [
        beat("The shop writes a line for each event, and Docker keeps these lines.", None,
             ["old"], [], [("old", "its log: 3 lines", "violet")]),
        beat("Max stops the container, and docker logs still shows the three lines.", None,
             ["old"], [], [("old", "stopped, log is there", "sand")]),
        beat("Then version 1.5 comes, and Docker deletes the old container.", "Then version one point five comes, and Docker deletes the old container.",
             ["new"], [], [("new", "an empty log", "sand"), ("old", "deleted with its log", "danger")], add=["new"]),
        beat("Max asks for the old log, and the answer is: no such container.", None,
             ["max"], [], [("max", "No such container", "danger")]),
    ], ("warn", "The trap", "Each new version deletes the logs of the version before it."), hide=["bit", "store", "kib", "new"], off=LINK, gone=2),

    step("A line that a program can read", [
        beat("The shop writes each event as one line of JSON.", None,
             ["old"], [], [("old", "one event, one line", "violet")]),
        beat("Each value has a name: event, order, amount and version.", None,
             ["old"], [], [("old", "order: 4711", "violet")]),
        beat("A password or a card number never goes into a line.", None,
             ["old"], [], [("old", "no password, no card", "mint")]),
        beat("Now a program can search and count these lines, not only a person.", None,
             ["max"], [], [("max", "asks for a name", "sand")]),
    ], ("insight", "Key idea", "A name in front of each value makes a line ready for a search."), hide=["bit", "store", "kib", "new"], off=LINK),

    step("Collect and store", [
        beat("Docker gives each new line to Fluent Bit.", None,
             ["bit"], [L1], [("old", "a new line", "violet")]),
        beat("Fluent Bit makes fields from the JSON and sends them on.", None,
             ["store"], [("bit", "write")], [("store", "one line, one document", "violet")]),
        beat("Elasticsearch keeps the document in the index of this day.", None,
             ["store"], [], [("store", "the index of today", "sand")]),
        beat("Max buys a ticket, and 25 seconds later he finds its line in the store.", "Max buys a ticket, and twenty-five seconds later he finds its line in the store.",
             ["store"], [L1, IN], [("old", "order 4710", "violet"), ("store", "order 4710 is here", "mint")]),
    ], ("insight", "Key idea", "The line leaves the container at once, not when somebody asks for it."), hide=["new", "kib"], off=["new", "kib", "max"]),

    step("Why a search finds nothing", [
        beat("Elasticsearch cuts the text of a line into tokens.", None,
             ["store"], [L1, IN], [("store", "payment, for, order, ...", "violet")]),
        beat("Max searches for payments, and the store has no such token.", None,
             ["max"], [ASK, ASK2, ANS, ANS2], [("max", "payments: 0", "danger")]),
        beat("Then he searches for payment, and finds the line.", None,
             ["max"], [ASK, ASK2, ANS, ANS2], [("max", "payment: 1", "mint")]),
        beat("A keyword stays in one piece, so it needs the full value.", None,
             ["store"], [], [("store", "keyword: payment taken", "violet")]),
    ], ("warn", "The trap", "Zero lines can mean that the word in the store is a different one."), hide=["new"], off=["new"]),

    step("Find the double payment", [
        beat("Version 1.4 takes the payment for order 4711, and the line goes to the store.", "Version one point four takes the payment for order forty-seven eleven, and the line goes to the store.",
             ["old"], [L1, IN], [("old", "4711: payment taken", "sand")]),
        beat("Before it saves the order, Docker deletes this container.", None,
             ["old"], [], [("old", "deleted, not saved", "danger")]),
        beat("Version 1.5 finds the open order and takes the payment again.", "Version one point five finds the open order and takes the payment again.",
             ["new"], [L2, IN], [("new", "payment taken, again", "danger")]),
        beat("Max searches for order 4711, and sees the lines of both containers.", "Max searches for order forty-seven eleven, and sees the lines of both containers.",
             ["max"], [ASK, ASK2, ANS, ANS2], [("max", "2 payments", "mint"), ("store", "lines of 1.4 and 1.5", "mint")]),
    ], ("insight", "Key idea", "The missing line, order saved, gives the reason."), hide=["new"], late=2, gone=1),

    step("Who else paid two times?", [
        beat("Max does not know the other order numbers, so he asks for a count.", None,
             ["max"], [ASK, ASK2], [("max", "count for each order", "sand")]),
        beat("Elasticsearch takes all payments and counts them for each order.", None,
             ["store"], [], [("store", "count by order", "violet")]),
        beat("Three orders have two payments: 4711, 4712 and 4713.", "Three orders have two payments: forty-seven eleven, twelve and thirteen.",
             ["max"], [("kib", "back"), ("max", "back", 900, "back")], [("max", "3 orders", "mint")]),
        beat("So two more customers get their money back, and they did not have to ask.", None,
             ["max"], [], [("max", "money back for all 3", "mint")]),
    ], ("tip", "Do this", "After one fault, ask how many others it met."), off=["old"], gone=0),

    step("When you need it", [
        beat("With one server and few new versions, the journal of the server is enough.", None,
             ["new"], [], [("new", "one server: journal", "sand")]),
        beat("With many containers, all lines go to one store.", None,
             ["store"], [L1, L2, IN], [("store", "one place for all", "mint")]),
        beat("But when Fluent Bit stops and the container goes, its last lines are lost.", None,
             ["bit"], [], [("old", "last lines are lost", "danger")]),
        beat("Max asks for one old line each day, so he knows that the way works.", None,
             ["max"], [ASK, ASK2, ANS, ANS2], [("max", "the old line is there", "mint")]),
    ], ("tip", "Do this", "Ask for one line from before your last new version.")),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. The containers of the two shop versions are at the left and below. Fluent Bit takes their lines to "
           "Elasticsearch in the middle. Kibana is at the upper right, and Max asks it from the right.",
    "legend": [["a log line", "write"], ["a question", "msg"], ["an answer", "back"]],
    "view": {"wide": [-310, -160, 620, 412], "phone": [-207, -160, 414, 380]},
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
