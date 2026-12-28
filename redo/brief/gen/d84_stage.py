"""The lesson diagram of d84, "Find the hole before the release": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d84_stage.py      writes redo/content/stage/d84.stage.json (only the object `stage`)

The map, the same places in each step:
  left     the stranger, outside of the shop
  middle   the shop Nailbox
  right    the database behind it
  top      the code in the repository, with the scan beside it
  bottom   Nina with her laptop

The umbrella and the house of the film are not in the diagram. The outputs are measured (redo/brief/runs/d84).
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d84.stage.json"
STRANGER = {"role": "engineer", "cut": "short", "hair": "#3A3532", "shirt": "#6B6F76", "wears": "hoodie", "skin": "light", "face": "right", "hold": "phone"}
THINGS = {
    "shop": {"kind": "Container", "at": [0, 0], "phone": [0, 0], "name": "Nailbox", "opts": {"mat": "blue"}},
    "out": {"kind": "Person", "at": [0, -14], "phone": [0, -9], "name": "A stranger", "opts": STRANGER},
    "db": {"kind": "Cylinder", "at": [0, 13], "phone": [0, 9], "name": "The database", "tag": "over", "opts": {"rx": 30, "h": 30, "mat": "slab", "icon": "database"}},
    "code": {"kind": "Docs", "at": [-10, 0], "phone": [-9, 0], "name": "The code", "tag": "over"},
    "scan": {"kind": "Lens", "at": [-10, 10], "phone": [-9, 8], "name": "The scans", "tag": "over"},
    "nina": {"kind": "Person", "at": [11, 0], "phone": [9, 0], "name": "Nina", "opts": person("Nina", hold="laptop")},
}
LINKS = {"type": ["out", "shop", "both"], "ask": ["shop", "db", "both"], "run": ["code", "shop"], "read": ["scan", "code"], "work": ["nina", "shop"]}
SLOTS = {
    "out": {"wide": [-205, 24], "phone": [-122, 6]},
    "shop": {"wide": [0, -58], "phone": [0, -52]},
    "db": {"wide": [205, -150], "phone": [116, -138]},
    "code": {"wide": [-190, -128], "phone": [-116, -138]},
    "scan": {"wide": [0, -190], "phone": [0, -186]},
    "nina": {"wide": [190, 146], "phone": [92, 146]},
}


def beat(say, mark=(), move=(), notes=(), voice=None, **sets):
    b = {"say": say, "voice": voice, "mark": list(mark), "move": [list(m) for m in move], "notes": [list(n) for n in notes], "set": sets}
    return b


def step(title, beats, rule, show, links):
    out = []
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": show, "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


TYPE, SEE = ("type", "msg"), ("type", "back", 1700, "back")
ASK, ROWS = ("ask", "msg", 700), ("ask", "back", 1500, "back")
RUN = ["shop", "out", "db", "nina"]
ALL = ["shop", "out", "db", "code", "scan", "nina"]
STEPS = [
    step("One long search word opens the database", [
        beat("A stranger types a very long word into the search field of the shop.", ["out"], [TYPE], [("out", "a very long word", "danger")]),
        beat("The shop asks its database, as it does for each search.", ["shop", "db"], [ASK]),
        beat("Too many rows come back, and the shop shows all of them.", ["db"], [("ask", "back", 0, "back"), SEE], [("db", "all voucher codes", "danger"), ("shop", "200, no alarm", "sand")]),
    ], ("warn", "The trap", "A good status code does not say that the answer is right."), RUN[:3], ["type", "ask"]),

    step("The word becomes a part of the question", [
        beat("The shop glues the word between two pieces of its own question.", ["shop"], [TYPE], [("shop", "question + word + mark", "sand")]),
        beat("A quote mark in the word ends the text too early.", ["shop"], [], [("shop", "the text ends here", "danger")]),
        beat("The database reads the rest as a command and does it.", ["db"], [ASK], [("db", "a second question", "danger")]),
        beat("It cannot know which piece came from the stranger.", ["db"], [ROWS], [("db", "one line of text", "sand")]),
    ], ("insight", "Key idea", "SQL injection: a text from outside is read as a command."), RUN[:3], ["type", "ask"]),

    step("Look at each door from outside", [
        beat("Nina asks three questions at each door of the shop.", ["nina"], [("work", "msg")], [("nina", "who? sends? gets?", "sand")]),
        beat("At the search, each stranger can send each text.", ["out"], [TYPE], [("out", "each text", "violet")]),
        beat("Behind this door stands the full database, so this line comes first.", ["db"], [ASK], [("db", "tools, vouchers, orders", "sand")]),
        beat("The office page asks nobody for a password, so this is a second hole.", ["shop"], [("type", "msg"), SEE], [("shop", "/office: no lock", "danger")]),
    ], ("tip", "Do this", "Start at the door that each stranger can use."), RUN, ["type", "ask", "work"]),

    step("A program reads the code", [
        beat("The code scan reads all files, and it does not start the shop.", ["scan", "code"], [("read", "write")], [("scan", "bandit", "sand")]),
        beat("It looks for patterns, such as a question with a glued piece.", ["code"], [], [("code", "text + word", "sand")]),
        beat("It finds two places in one file and ends with exit code one.", ["scan"], [("read", "write")], [("scan", "2 findings", "danger")]),
    ], ("insight", "Key idea", "A finding is a line that fits a pattern. It is a question to you."), ALL[:5], ["run", "read"]),

    step("Follow the value of each finding", [
        beat("In line 7, the glued piece comes from the search field.", ["out", "code"], [TYPE], [("code", "line 7: word", "danger"), ("out", "types each text", "danger")], "In line seven, the glued piece comes from the search field."),
        beat("A stranger can write it, so this finding is a real hole.", ["code"], [], [("code", "line 7: a hole", "danger")]),
        beat("In line 14, the piece comes from a fixed list of two names.", ["code"], [], [("code", "line 14: a list", "mint"), ("out", "cannot change it", "mint")], "In line fourteen, the piece comes from a fixed list of two names."),
        beat("The tool is less sure about the real hole, so read both.", ["scan"], [("read", "write")], [("scan", "low: hole, medium: safe", "sand")]),
    ], ("warn", "The trap", "Low confidence does not mean that the line is safe."), ALL[:5], ["type", "run", "read"]),

    step("The word goes on its own way", [
        beat("Now the shop sends the question first, with an empty place in it.", ["shop"], [("ask", "msg")], [("shop", "kind = ?", "plain")]),
        beat("Then the word follows alone, and the database only compares it.", ["db"], [TYPE, ("ask", "msg", 1100)], [("db", "only a value", "mint")]),
        beat("The strange word finds nothing, because no tool has this kind.", ["out"], [("ask", "back", 0, "back"), ("type", "back", 900, "back")], [("out", "no tools", "mint")]),
        beat("Nina keeps the strange word as a test, and three tests are green.", ["nina"], [("work", "msg")], [("nina", "3 tests, OK", "mint")]),
    ], ("insight", "Key idea", "A parameter is a value for an empty place in the question."), RUN, ["type", "ask", "work"]),

    step("A key in a file is an open key", [
        beat("A second scan looks for texts with the shape of a key.", ["scan"], [("read", "write")], [("scan", "betterleaks", "sand")]),
        beat("It finds a key in the settings, and each copy of the code has it.", ["code"], [], [("code", "AKIA...", "danger"), ("out", "a copy of the key?", "danger")]),
        beat("Nina ends the key at its own service first, and it opens nothing.", ["nina"], [], [("nina", "1. end the key", "mint"), ("out", "opens nothing", "mint")]),
        beat("Then she takes it out of the file, and the next scan is clean.", ["nina", "code"], [("read", "write")], [("nina", "2. clean the file", "mint"), ("code", "no key", "mint")]),
    ], ("tip", "Do this", "End the key first. A deleted line does not change the copies."), ALL, ["run", "read", "work"]),

    step("Three questions for each change", [
        beat("Both scans run in the pipeline, for each pull request.", ["scan", "code"], [("read", "write")], [("scan", "two checks", "sand")]),
        beat("They do not see the missing lock on the office page.", ["shop"], [], [("shop", "/office: no lock", "danger")]),
        beat("The list found it, and now the page asks for a token.", ["nina", "shop"], [("work", "msg")], [("nina", "the list", "mint"), ("shop", "401 for strangers", "mint")]),
        beat("The stranger tries the long word again and gets no tools.", ["out"], [TYPE, SEE], [("out", "no tools", "mint")]),
    ], ("insight", "Key idea", "The tools find patterns. Only people ask who stands at a door."), ALL, ["type", "ask", "run", "read", "work"]),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. The shop Nailbox is in the middle. A stranger stands at the lower left, and the database is at the upper right. "
           "The code is at the upper left, and the scans stand behind it. Nina with her laptop is at the lower right.",
    "legend": [["a request", "msg"], ["an answer", "back"], ["a scan reads", "write"]],
    "view": {"wide": [-312, -215, 620, 420], "phone": [-172, -208, 366, 400]},
    "slots": SLOTS, "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": a[2] if len(a) > 2 else "end", "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    OUT.write_text(json.dumps(STAGE, ensure_ascii=False, indent=1) + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if [w for w in n if not 6 <= w <= 16] else "")
