"""The lesson diagram of d75, "Change a database with no pause": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d75_stage.py      writes redo/content/stage/d75.stage.json (only the object `stage`)

The map is a square on one point, the same places in each step:
  left     Frank with his phone
  top      the old copy of the app
  bottom   the new copy of the app (in step 4: Grace with her console)
  right    the table booking in the database. The two notes above and below it are its two columns
  middle   the report (only in step 4)
The street of the film is not in the diagram. The numbers come from redo/brief/runs/d75.
"""
import json
import pathlib
from people import person

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / "content/stage/d75.stage.json"
N = json.loads((ROOT / "brief/runs/d75/numbers.json").read_text())
FRANK = {"role": "engineer", "cut": "short", "hair": "#3B2A20", "shirt": "#5E6F8C", "wears": "shirt", "skin": "light", "face": "right", "hold": "phone"}
THINGS = {
    "frank": {"kind": "Person", "at": [-7, -7], "phone": [-5, -5], "name": "Frank", "opts": FRANK},
    "old": {"kind": "Container", "at": [-7, 7], "phone": [-5, 5], "name": "old copy", "tag": "over", "opts": {"mat": "blue"}},
    "new": {"kind": "Container", "at": [7, -7], "phone": [5, -5], "name": "new copy", "opts": {"mat": "orange"}},
    "grace": {"kind": "Person", "at": [7, -7], "phone": [5, -5], "name": "Grace", "opts": person("Grace", hold="laptop")},
    "table": {"kind": "Cylinder", "at": [7, 7], "phone": [5, 5], "name": "table booking", "opts": {"rx": 30, "h": 30, "icon": "database"}},
    "report": {"kind": "Docs", "at": [0, 0], "phone": [-1, 1], "name": "report: 20 s"},
}
LINKS = {"fo": ["frank", "old", "both"], "fn": ["frank", "new", "both"], "ot": ["old", "table", "both"], "nt": ["new", "table", "both"], "gt": ["grace", "table"]}
SLOTS = {
    "frank": {"wide": [-196, 92], "phone": [-140, 90]},
    "old": {"wide": [0, -166], "phone": [0, -146]},
    "new": {"wide": [0, 192], "phone": [0, 170]},
    "c1": {"wide": [214, -78], "phone": [150, -78]},
    "c2": {"wide": [214, 88], "phone": [146, 88]},
}


def beat(say, voice=None, mark=(), move=(), notes=(), add=(), remove=(), **sets):
    b = {"say": say, "voice": voice, "mark": list(mark), "move": [list(m) for m in move], "notes": [list(n) for n in notes], "add": list(add), "remove": list(remove), "set": sets}
    return b


def step(title, beats, rule, show=("frank", "old", "new", "table"), links=("fo", "fn", "ot", "nt")):
    out = []
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": list(show), "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


def ask(a, b, t=0): return [(a, "req", t), (b, "req", t + 700), (b, "back", t + 1500, "back"), (a, "back", t + 2200, "back")]


OLD, NEW = ask("fo", "ot"), ask("fn", "nt")
STEPS = [
    step("One name in two places", [
        beat("Frank asks for his code, and his phone sends the number of his booking.", None, ["frank"], [("fo", "req")], [("frank", "booking 2", "violet")]),
        beat("The app asks the table for the column code in the row with this number.", None, ["old"], [("ot", "req")], [("old", "SELECT code", "violet"), ("c1", "column code", "sand")]),
        beat("The table gives the value, and the app sends it to the phone.", None, ["table"], [("ot", "back", 0, "back"), ("fo", "back", 900, "back")], [("frank", "4417", "mint"), ("c1", "code: 4417", "mint")]),
        beat("So the name code stands in the table, and in the program too.", None, ["old", "table"], [], [("old", "the name: code", "sand"), ("c1", "the name: code", "sand")]),
    ], ("insight", "Key idea", "A database finds a column only by its exact name."), ("frank", "old", "table"), ("fo", "ot")),

    step("Two versions at one time", [
        beat("In a release, the old and the new copy work at the same time.", None, ["old", "new"], [], [("old", "asks for code", "sand"), ("new", "asks for key_code", "sand"), ("c1", "column code", "sand")]),
        beat("Grace gives the column its new name, and the new copy works.", None, ["new"], NEW, [("c1", "column key_code", "violet"), ("new", "4417", "mint")]),
        beat("But the old copy asks for the old name, and it gets an error.", None, ["old"], [("fo", "req"), ("ot", "req", 700)], [("old", "column does not exist", "danger"), ("frank", "error", "danger")]),
        beat("With the old name in the table, the new copy fails in the same way.", None, ["new"], [("fn", "req"), ("nt", "req", 700)], [("c1", "column code", "sand"), ("new", "column does not exist", "danger"), ("old", "4417", "mint")]),
    ], ("warn", "The trap", "Each version is green when you test it alone.")),

    step("Four versions, one change each", [
        beat("The cure is a second column, so the table has both names during the change.", None, ["table"], [], [("c1", "column code", "sand"), ("c2", "column key_code", "violet")]),
        beat("Version two writes both columns, and it still reads the old one.", None, ["new"], [("nt", "mine")], [("old", "version 1", "sand"), ("new", "version 2: writes both", "violet")]),
        beat("Version three reads the new column, and it still writes both.", None, ["new"], [("nt", "back", 0, "back")], [("old", "version 2", "sand"), ("new", "version 3: reads key_code", "violet")]),
        beat("Version four uses only the new column, and then the old one can go.", None, ["new"], [("nt", "mine")], [("old", "version 3", "sand"), ("new", "version 4: only key_code", "violet")]),
    ], ("insight", "Key idea", "Go one version at a time. Versions 1 and 4 never run together.")),

    step("Which change makes others wait", [
        beat("A new, empty column needs a strong lock, but only for 7 milliseconds.", "A new, empty column needs a strong lock, but only for seven milliseconds.", ["grace"], [("gt", "req")], [("new", "ADD COLUMN", "violet"), ("c1", "strong lock: short", "mint")]),
        beat("Now a long report reads the table, and it holds a weak lock.", None, ["report"], [], [("c1", "weak lock", "sand")], ("report",)),
        beat("The command of Grace must wait for it, and Frank waits behind her command.", None, ["grace", "frank"], [("gt", "req"), ("fo", "req", 900)], [("new", "waits", "danger"), ("frank", "waits too", "danger")]),
        beat("With a lock timeout, her command gives up after two seconds, and Frank goes on.", None, ["frank"], OLD, [("new", "lock_timeout: 2 s", "mint"), ("frank", "4417", "mint")]),
    ], ("tip", "Do this", "Set lock_timeout before each ALTER TABLE."), ("frank", "old", "grace", "table"), ("fo", "ot", "gt")),

    step("Add, and write to both", [
        beat("Grace adds the new column, and it is empty in each old row.", None, ["table"], [], [("old", "version 1", "sand"), ("new", "version 1", "sand"), ("c1", "code: 4417", "sand"), ("c2", "key_code: empty", "violet")]),
        beat("The new copy becomes version two, and it saves booking four in both columns.", None, ["new"], [("nt", "mine")], [("new", "version 2", "violet"), ("c1", "booking 4: 7230", "mint"), ("c2", "booking 4: 7230", "mint")]),
        beat("Then the old copy changes this code, but it writes only the old column.", None, ["old"], [("ot", "mine")], [("c1", "booking 4: 9052", "danger"), ("c2", "booking 4: 7230", "danger")]),
        beat("So the last copy of version one must go before the old values come over.", None, ["old"], [("ot", "mine")], [("old", "version 2", "mint")]),
    ], ("warn", "The trap", "Two columns can have two different values, and nobody gets an error.")),

    step("Copy in batches", [
        beat("Both copies write both columns now, but the old rows are still empty.", None, ["old", "new"], [], [("old", "version 2", "sand"), ("new", "version 2", "sand"), ("c2", "2 million rows are empty", "sand")]),
        beat("One big copy locks all rows until its end, and each writer waits.", None, ["table"], [("ot", "mine")], [("c1", "all rows locked", "danger"), ("old", f"a write waits {N['UPDLOOKN']} s", "danger")]),
        beat("A program copies ten thousand numbers, saves them, and takes the next group.", None, ["new"], [("nt", "mine"), ("nt", "mine", 900), ("nt", "mine", 1800)], [("new", "batches.py", "violet"), ("c1", "10,000 rows locked", "sand"), ("old", f"a write waits {N['BATLOOKN']} s", "mint")]),
        beat("At the end, Grace counts the rows with two different values, and finds zero.", None, ["table"], [("nt", "back", 0, "back")], [("c1", "different rows: 0", "mint"), ("c2", "key_code: full", "mint")]),
    ], ("tip", "Do this", "Go on only when the count is zero.")),

    step("Change, and remove", [
        beat("Version three reads the new column, and version two still reads the old one.", None, ["new"], OLD + NEW, [("old", "version 2: 4417", "mint"), ("new", "version 3: 4417", "mint"), ("c1", "code: 4417", "sand"), ("c2", "key_code: 4417", "sand")]),
        beat("Version four does not fill the old column, so this column must accept an empty place.", None, ["new"], [("nt", "mine")], [("old", "version 3", "sand"), ("new", "version 4", "violet"), ("c1", "code: can be empty", "sand")]),
        beat("One week later, no program uses the old name, and no report does.", None, ["old", "new"], [], [("old", "version 4", "sand"), ("c1", "code: nobody asks", "sand")]),
        beat("Now the old column goes away, and only a backup brings it back.", None, ["table"], [], [("c1", "code: removed", "sand"), ("c2", "key_code: 4417", "mint")]),
    ], ("warn", "The limit", "Remove is the only step with no quick way back.")),

    step("When you need all four steps", [
        beat("A pause at night is fine for your users? Then stop, rename, and start.", None, ["table"], [], [("c1", "one name, one pause", "sand")]),
        beat("Only a new column, and no old name? Add it first, then start the app.", None, ["table"], [], [("c1", "add, then the app", "sand")]),
        beat("When the app is always open, use all four steps for a new name.", None, ["old", "new"], [], [("c1", "code", "mint"), ("c2", "key_code", "mint")]),
        beat("Then Frank gets his code from each copy, also in the minutes of a release.", None, ["frank"], OLD + NEW, [("frank", "4417", "mint"), ("old", "works", "mint"), ("new", "works", "mint")]),
    ], ("tip", "Do this", "Ask before each change: does the version that runs now still work after it?")),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Frank with his phone is at the left. The old copy of the app is at the top, the new copy is at the bottom, "
           "and the table booking is at the right. The two columns of the table are two notes beside it.",
    "legend": [["a question", "req"], ["an answer", "back"], ["a write", "mine"]],
    "view": {"wide": [-290, -190, 620, 410], "phone": [-207, -170, 430, 372]},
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
