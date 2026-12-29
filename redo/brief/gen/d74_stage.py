"""The lesson diagram of d74, "Backup, and the way back": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d74_stage.py      writes redo/content/stage/d74.stage.json (only the object `stage`); then run d74.py

The map is a square on one point, the same places in each step:
  left     Emma with her laptop
  top      the live database (desk-live)
  right    the second place: the backup file, later the base copy and the archive of the journal
  bottom   the second database (desk-second), or the test database
  middle   the paper of the step: a list of the changes, the two limits, the result of the test

The spare wheel belongs to the film only. All numbers come from redo/brief/runs/d74. The shape of the code: d07_stage.py.
"""
import json
import pathlib
from people import person

HERE = pathlib.Path(__file__).resolve()
OUT = HERE.parents[2] / "content/stage/d74.stage.json"
V = {}
exec((HERE.parent / "d74_values.py").read_text())
THINGS = {
    "emma": {"kind": "Person", "at": [-7, -7], "phone": [-6, -6], "name": "Emma", "opts": person("Emma", hold="laptop")},
    "live": {"kind": "Cylinder", "at": [-7, 7], "phone": [-6, 6], "name": "Live database", "tag": "over", "opts": {"mat": "blue"}},
    "store": {"kind": "Cabinet", "at": [7, 7], "phone": [6, 6], "name": "Second place", "opts": {"mat": "green"}},
    "second": {"kind": "Cylinder", "at": [7, -7], "phone": [6, -6], "name": "Second database", "opts": {"mat": "slab"}},
    "paper": {"kind": "Form", "at": [0, 0], "phone": [0, 0], "name": "Journal", "tag": "over", "opts": {"rows": [{}, {}, {}]}},
}
LINKS = {"ask": ["emma", "live"], "save": ["live", "store"], "back": ["store", "second"], "look": ["emma", "second"], "table": ["second", "live"]}
SLOTS = {
    "left": {"wide": [-196, 86], "phone": [-150, 92]},
    "top": {"wide": [0, -160], "phone": [0, -150]},
    "right": {"wide": [196, 78], "phone": [158, 80]},
    "low": {"wide": [0, 216], "phone": [0, 200]},
    "mid": {"wide": [0, 62], "phone": [0, 58]},
}


def beat(say, voice=None, mark=(), move=(), notes=(), dim=(), off=(), add=(), remove=(), **sets):
    return {"say": say, "voice": voice, "mark": list(mark), "move": [list(m) for m in move], "notes": [list(n) for n in notes],
            "dim": list(dim), "add": list(add), "remove": list(remove), "set": sets, "off": list(off)}


def step(title, show, links, beats, rule, **sets):
    out = []
    for b in beats:
        used, off = {m[0] for m in b["move"]}, b.pop("off")
        b["links"] = {i: "hide" if i in off else "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": show, "set": sets, "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


def rows(*r):
    return {"rows": [{"label": x.strip("!+"), **({"mark": "bad"} if x.endswith("!") else {"mark": "ok"} if x.endswith("+") else {})} for x in r]}


STEPS = [
    step("Green says only: a file is there", ["emma", "live", "store", "second"], ["save", "back"], [
        beat("Each night, the live database writes all its data into one file.", None,
             ["live"], [("save", "mine")], [("top", "at 01:00", "sand")], off=["back"]),
        beat("The file lies in the second place, and the sign gets green.", None,
             ["store"], [], [("right", "a file is there", "mint")], off=["back"], store={"open": 2}),
        beat("But nobody ever made a working database from it.", None,
             ["second"], [], [("low", "never tried", "danger")], ("second",), store={"open": 2}),
    ], ("warn", "The trap", "A written file is not yet a way back.")),

    step("Two limits, before and after the accident", ["emma", "live", "store", "second", "paper"], ["save", "back"], [
        beat("The wrong command comes at three in the afternoon.", None,
             ["live"], [], [("top", "15:00", "danger")]),
        beat("The backup is from one in the morning, so fourteen hours of work are missing.", None,
             ["store"], [("save", "msg")], [("right", "from 01:00", "sand"), ("mid", "lost: RPO", "violet")], paper=rows("RPO!", "RTO")),
        beat("Then the way back starts, and the doctors wait until the second database is ready.", None,
             ["second"], [("back", "mine")], [("low", "waiting time: RTO", "plain")], paper=rows("RPO", "RTO!")),
        beat("The doctors permit five minutes of lost work, and one hour on paper.", None,
             ["paper"], [], [("mid", "5 min, 1 hour", "mint")], paper=rows("RPO+", "RTO+")),
    ], ("insight", "Key idea", "The RPO looks back from the accident, and the RTO looks forward."), paper={"name": "Two limits", **rows("RPO", "RTO")}),

    step("A dump is a list of work", ["emma", "live", "store", "second", "paper"], ["save", "back"], [
        beat("The live database writes the rows as text into the dump.", None,
             ["store"], [("save", "mine")], [("right", "commands and rows", "sand")], off=["back"], paper=rows("table", "rows", "index")),
        beat("On the way back, the second database writes each row again.", None,
             ["second"], [("back", "mine")], [("low", "row after row", "sand")], paper=rows("table+", "rows!", "index")),
        beat("Then it sorts the names, because the dump has only the command for the index.", None,
             ["second"], [], [("low", "builds the index", "sand")], paper=rows("table+", "rows+", "index!")),
        beat(V["ST_OLD"][0], V["ST_OLD"][1],
             ["paper"], [], [("mid", V["ST_OLDN"], "danger")], paper=rows("table+", "rows+", "index+")),
    ], ("insight", "Key idea", "The time of a dump grows with the number of rows."), paper={"name": "The dump", **rows("table", "rows", "index")}),

    step("First the journal, then the tables", ["emma", "live", "store", "paper"], ["ask"], [
        beat("Emma saves a medicine, and Postgres changes the table in memory.", None,
             ["live"], [("ask", "mine")], [("top", "in memory", "sand")], ("store",)),
        beat("Before it says saved, it writes one line into the journal on the disk.", None,
             ["paper"], [], [("mid", "on the disk", "mint")], ("store",), paper=rows("Magnesium+", "", "")),
        beat("Then the container stops at once, and the memory is empty.", None,
             ["live"], [], [("top", "killed", "danger")], ("live", "store"), off=["ask"], paper=rows("Magnesium+", "", "")),
        beat("At the next start, Postgres does the line again, and the medicine is there.", None,
             ["live"], [("ask", "mine", 0, "back")], [("top", "redo done", "mint")], ("store",), paper=rows("Magnesium+", "", "")),
    ], ("insight", "Key idea", "Saved means: the line is in the journal."), paper=rows("", "", "")),

    step("The copy and the journal go to a second place", ["emma", "live", "store", "paper"], ["ask", "save"], [
        beat("pg_basebackup copies all files, while the live database goes on.", "The command pg basebackup copies all files, while the live database goes on.",
             ["store"], [("save", "mine")], [("right", "base copy: monday", "mint")], store={"open": 2}),
        beat("After that, Emma saves three new medicines, and they are only in the journal.", None,
             ["paper"], [("ask", "mine")], [("top", "1,003 rows", "sand"), ("mid", "3 new lines", "sand")], paper=rows("Iron", "Ibuprofen", "Insulin"), store={"open": 2}),
        beat("After one minute at most, Postgres copies this piece into the archive.", None,
             ["store"], [("save", "mine")], [("right", "journal: 16 MB pieces", "mint")], paper=rows("Iron+", "Ibuprofen+", "Insulin+"), store={"open": 2}),
    ], ("tip", "Do this", "Keep the second place on a different computer."), paper=rows("", "", "")),

    step("Stop one moment before the accident", ["emma", "live", "store", "second", "paper"], ["ask", "back", "look"], [
        beat("An UPDATE with no WHERE gives all 1,003 rows the same medicine.", "An update with no where gives all one thousand and three rows the same medicine.",
             ["live"], [("ask", "msg")], [("top", "one medicine for all", "danger")], off=["back", "look"], paper=rows("3 new+", "UPDATE!")),
        beat("Emma leaves it as it is, and gives a second database the base copy.", None,
             ["second"], [("back", "mine")], [("low", "from monday", "sand")], off=["ask", "look"], paper=rows("3 new+", "UPDATE!")),
        beat("The second database does each line of the journal, and it stops before the wrong one.", None,
             ["paper"], [("back", "mine")], [("mid", "stop here", "mint")], off=["ask", "look"], paper=rows("3 new+", "stop", "UPDATE!")),
        beat("She counts, and all rows and all nine medicines are there.", None,
             ["second"], [("look", "req")], [("low", "1,003 rows, 9 medicines", "mint")], off=["ask", "back"], paper=rows("3 new+", "stop", "UPDATE!")),
    ], ("insight", "Key idea", "A base copy plus the journal gives each moment after the copy."), paper=rows("3 new", "")),

    step("Only one table goes back", ["emma", "live", "store", "second", "paper"], ["ask", "look"], [
        beat("The live database has two appointments from after the accident.", None,
             ["live"], [("ask", "req")], [("top", "2 new appointments", "mint")], off=["look"]),
        beat("The second database does not have them, so it cannot take over.", None,
             ["second"], [("look", "req")], [("low", "0 new appointments", "danger")], off=["ask"], paper=rows("medicine+", "appointment!")),
        beat("Emma takes only the good medicines out of it, as one small dump.", None,
             ["emma"], [("look", "mine", 0, "back")], [("left", "good.sql", "mint")], off=["ask"], paper=rows("medicine+", "")),
        beat("In the live database, each row gets its name back by its number.", None,
             ["live"], [("ask", "mine")], [("top", "9 medicines, 2 appointments", "mint")], off=["look"], paper=rows("medicine+", "appointment+")),
    ], ("tip", "Do this", "Look at the other tables before you replace a database."), paper={"name": "Tables", **rows("medicine", "appointment")}),

    step("Green with a reason", ["emma", "live", "store", "second", "paper"], ["save", "back"], [
        beat("restore-test.sh writes a mark, and waits until the archive has it.", "The script restore test writes a mark, and waits until the archive has it.",
             ["store"], [("save", "mine")], [("right", "RPO: 5 minutes", "violet")], off=["back"], paper=rows("mark+", "time", "rows"), store={"open": 2}),
        beat("Then it builds a new database from the copy and the journal.", None,
             ["second"], [("back", "mine")], [("low", "RTO: 1 hour", "plain")], paper=rows("mark+", "time+", "rows"), store={"open": 2}),
        beat("If a piece is missing, the database starts, but the mark is not in it.", None,
             ["paper"], [("back", "msg")], [("mid", "RED", "danger")], paper=rows("mark!", "time+", "rows"), store={"open": 2}),
        beat("Only when the mark, the time and the rows are good, the sign is green.", None,
             ["paper"], [("back", "mine")], [("mid", "GREEN", "mint")], paper=rows("mark+", "time+", "rows+"), store={"open": 2}),
    ], ("tip", "Do this", "Run this test each week, and let a person see the red."), paper={"name": "Test", **rows("mark", "time", "rows")}),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Emma with her laptop is at the left, and the live database is at the top. The second place with the copies is at the right, "
           "and the second database is at the bottom. In the middle stands one paper: the journal, the two limits, or the result of the test.",
    "legend": [["a step that works", "mine"], ["a fault or a loss", "msg"], ["a question", "req"]],
    "view": {"wide": [-269, -180, 550, 424], "phone": [-212, -170, 436, 396]},
    "slots": SLOTS,
    "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": "end", "variant": "dashed"}] for k, a in LINKS.items() if k != "table"},
    "steps": STEPS,
}
for s in STEPS: s["links"].pop("table", None)

if __name__ == "__main__":
    OUT.write_text(json.dumps(STAGE, ensure_ascii=False, indent=1) + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if [w for w in n if not 6 <= w <= 16] else "")
