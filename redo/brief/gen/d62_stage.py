"""The lesson diagram of d62, "DQL: ask the right question": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d62_stage.py      writes redo/content/stage/d62.stage.json (only the object `stage`)

The map, the same places in each step:
  in the middle                  Grail, the store
  below it, at the left          the payments of the shop, and at the bottom the operator that brings the programs for the signals
  at the right, below            the release check, a gate
  at the left, above             the report, on the phone of Paula
  at the right, above            the query, as a card with rows. The note beside it says what it asks
  at the top                     Nina

A line is a way of the data or of a question. The shop assistant of the film is not in the diagram. The numbers come from redo/brief/runs/d62. Places: see d61_stage.py.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d62.stage.json"
ALL = ["nina", "rep", "grail", "pay", "gate", "op", "query"]
THINGS = {
    "nina": {"kind": "Person", "at": [-12, 12], "phone": [-9, 9], "name": "Nina", "tag": "over", "opts": person("Nina", hold="laptop")},
    "rep": {"kind": "App", "at": [-12, 0], "phone": [-9, 0], "name": "Report", "tag": "over", "opts": {}},
    "grail": {"kind": "Cylinder", "at": [0, 0], "phone": [0, 0], "name": "Grail", "opts": {"rx": 26, "h": 26, "icon": "database"}},
    "pay": {"kind": "Server", "at": [0, -12], "phone": [0, -9], "name": "Payments", "opts": {"units": 2, "a": 48, "mat": "blue"}},
    "gate": {"kind": "Gate", "at": [12, 0], "phone": [9, 0], "name": "Release check", "opts": {"state": "closed"}},
    "op": {"kind": "Server", "at": [12, -12], "phone": [9, -9], "name": "Operator", "opts": {"units": 1, "a": 48}},
    "query": {"kind": "Form", "at": [0, 12], "phone": [0, 9], "name": "Query", "tag": "over", "opts": {"scale": 1.5, "rows": [{}, {}]}},
}
LINKS = {"write": ["nina", "query"], "ask": ["query", "grail", "both"], "log": ["pay", "grail"], "inst": ["op", "pay"], "tell": ["grail", "rep"], "test": ["grail", "gate", "both"]}
SLOTS = {
    "nina": {"wide": [0, -232], "phone": [0, -204]},
    "rep": {"wide": [-190, -30], "phone": [-138, -14]},
    "grail": {"wide": [0, 74], "phone": [0, 74]},
    "pay": {"wide": [-168, 170], "phone": [-134, 146]},
    "gate": {"wide": [168, 170], "phone": [134, 146]},
    "op": {"wide": [0, 268], "phone": [0, 226]},
    "query": {"wide": [200, -30], "phone": [138, -14]},
}
R = lambda *a: {"rows": [{"mark": m} if m else {} for _, m in a]}      # the first word of each row is only for the reader of this file: on the card it is too small to read


def beat(say, voice=None, mark=(), move=(), notes=(), off=(), **sets):
    return {"say": say, "voice": voice, "mark": list(mark), "move": [list(m) for m in move], "notes": [list(n) for n in notes], "set": sets, "off": list(off)}


def step(title, beats, rule, off=(), hide=()):
    out, links = [], [i for i in LINKS if i not in off]
    for b in beats:
        used, no = {m[0] for m in b["move"]}, b.pop("off")
        b["links"] = {i: "hide" if i in no else "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": [t for t in ALL if t not in hide], "links": {i: "hide" for i in off}, "beats": out, "callout": list(rule)}


STEPS = [
    step("The same words give 412 and 3", [
        beat("The payments write one line for each payment, and Grail keeps it.", None,
             ["pay"], [("log", "req"), ("log", "req", 900)], [("grail", "7 days of lines", "sand")]),
        beat("Nina asks in her notebook, and the answer is 412 errors.", "Nina asks in her notebook, and the answer is four hundred and twelve errors.",
             ["nina"], [("write", "mine"), ("ask", "mine", 700), ("ask", "back", 1600, "back")], [("query", "412 errors", "mint")]),
        beat("The report asks with the same words, and it says 3 errors.", "The report asks with the same words, and it says three errors.",
             ["rep"], [("tell", "kill")], [("rep", "3 errors", "danger")]),
        beat("Nothing in the report shows a fault, so nobody looks for one.", None,
             ["rep"], [], [("rep", "looks good", "danger")]),
    ], ("warn", "The trap", "A wrong answer can come from a query that runs well."), off=["inst", "test"], hide=["op", "gate"]),

    step("Somebody must give the time range", [
        beat("The query says what to count, but it does not say when.", None,
             ["query"], [], [("query", "no range", "danger")], query=R(("what", "ok"), ("when", "bad"))),
        beat("In the notebook, the picker gives seven days.", None,
             ["nina"], [("write", "mine"), ("ask", "mine", 800)], [("nina", "picker: 7 days", "mint"), ("grail", "7 days are read", "mint")]),
        beat("The report runs alone and has no picker, so two hours count.", None,
             ["rep"], [("tell", "kill")], [("rep", "last 2 hours", "danger"), ("grail", "2 hours are read", "danger")]),
        beat("The title still says week, and the number does not say its hours.", None,
             ["rep"], [], [("rep", "title: week", "danger")]),
    ], ("insight", "Key idea", "No range in the query and none from the app: two hours."), off=["inst", "test"], hide=["op", "gate"]),

    step("Two ways bring the data in", [
        beat("The operator reads the DynaKube: the file that says what to collect.", None,
             ["op"], [], [("op", "reads the DynaKube", "sand")]),
        beat("It starts a log program on each server, which reads what the Pods write.", None,
             ["pay"], [("inst", "req"), ("log", "req", 1100)], [("pay", "log lines go out", "mint")]),
        beat("For the requests, the agent must sit inside, so the payments start again.", None,
             ["pay"], [("inst", "req")], [("pay", "new Pod, OneAgent", "sand")]),
        beat("All records come into one store, with the name of their part.", None,
             ["grail"], [("log", "req"), ("log", "req", 800)], [("grail", "with labels", "mint")]),
    ], ("tip", "Do this", "Look if the lines come in before you count them."), off=["tell", "test"], hide=["gate", "rep"]),

    step("Read the names before you use them", [
        beat("Nina takes ten records and reads the names of the fields.", None,
             ["query"], [("write", "mine"), ("ask", "mine", 700), ("ask", "back", 1600, "back")], [("query", "limit 10", "sand")]),
        beat("The level of a line has the name loglevel in the store.", None,
             ["grail"], [], [("grail", "loglevel", "mint")]),
        beat("She asks for level, and the count is zero.", None,
             ["query"], [("ask", "kill")], [("query", "level: 0 errors", "danger")], query=R(("range", None), ("name", "bad"))),
        beat("With the true name, four errors of two hours come back.", None,
             ["query"], [("ask", "mine"), ("ask", "back", 900, "back")], [("query", "loglevel: 4 errors", "mint")], query=R(("range", None), ("name", "ok"))),
    ], ("warn", "The trap", "A wrong name does not stop the query. It gives a zero."), off=["inst", "test", "tell"], hide=["op", "gate", "rep"]),

    step("Count with the range in the query", [
        beat("Nina writes seven days into the first line and counts for each part.", None,
             ["query"], [("write", "mine"), ("ask", "mine", 800)], [("query", "from: now() - 7d", "mint")], query=R(("range", "ok"), ("name", "ok"))),
        beat("The store reads 2,589 lines now, and not 91.", "The store reads two thousand five hundred and eighty-nine lines now, and not ninety-one.",
             ["grail"], [("ask", "mine")], [("grail", "2,589 lines are read", "sand")]),
        beat("The new report has all payments, the errors and the oldest line.", None,
             ["rep"], [("tell", "back")], [("rep", "7 days: 412", "mint")]),
        beat("So a reader can see that the full week is in there.", None,
             ["rep"], [], [("rep", "since 12 Nov.", "mint")]),
    ], ("insight", "Key idea", "Show how many records you counted, and from when."), off=["inst", "test"], hide=["op", "gate"]),

    step("The same question can stop a release", [
        beat("A test of the new version runs, and the payments write their lines.", None,
             ["pay"], [("log", "req"), ("log", "req", 700)], [("pay", "test: 400 payments", "sand")]),
        beat("The check asks for the failed part, and gives the time of the test.", None,
             ["gate"], [("test", "mine", 0, "back")], [("grail", "14:00 to 14:15", "mint")]),
        beat("The answer is 2.25 percent, and the limit is 1, so the gate stays closed.", "The answer is two and a quarter percent, and the limit is one, so the gate stays closed.",
             ["gate"], [("test", "kill")], [("gate", "2.25 percent: stop", "danger")]),
        beat("After the repair, the second test has 0.25 percent, and the gate opens.", "After the repair, the second test has a quarter of one percent, and the gate opens.",
             ["gate"], [("test", "back")], [("gate", "0.25 percent: go", "mint"), ("grail", "15:30 to 15:45", "mint")], gate={"state": "open"}),
    ], ("insight", "Key idea", "Here the check gives the range, so the query has none."), off=["inst", "write", "ask", "tell"], hide=["op", "query", "rep", "nina"]),

    step("A number with its range helps a person", [
        beat("The query has its range and the true names.", None,
             ["query"], [("write", "mine"), ("ask", "mine", 700)], [("query", "range and names", "mint")], query=R(("range", "ok"), ("name", "ok"))),
        beat("The title of the report says: last seven days.", None,
             ["rep"], [("tell", "back")], [("rep", "last 7 days: 412", "mint")]),
        beat("So Paula sees the truth on Thursday, and the sale waits.", None,
             ["rep"], [], [("rep", "the sale waits", "sand")]),
        beat("And a release with too many errors does not get past the gate.", None,
             ["gate"], [("test", "back")], [("gate", "limit: 1 percent", "mint")]),
    ], ("tip", "Do this", "Find the range of one graph that you trust."), off=["inst"], hide=["op"]),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. The payments of the ticket shop write log lines into Grail, the store in the middle. Nina at the top writes a query that asks the store. "
           "The report at the left and the release check at the right use the answer. The operator at the bottom brings the programs that collect the data.",
    "legend": [["a log line", "req"], ["a question", "mine"], ["an answer", "back"], ["a wrong or bad answer", "kill"]],
    "view": {"wide": [-290, -252, 580, 540], "phone": [-207, -218, 414, 464]},
    "slots": SLOTS, "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": a[2] if len(a) > 2 else "end", "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    OUT.write_text(json.dumps(STAGE, ensure_ascii=False, indent=1) + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if [w for w in n if not 6 <= w <= 16] else "")
