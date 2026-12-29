"""The lesson diagram of d70, "An AI assistant for the night alarm": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d70_stage.py      writes redo/content/stage/d70.stage.json (only the object `stage`)

The map, the same places in each step. assistant.py is in the middle:
  lower left     Sam, who asks and decides
  upper right    the AI model
  upper left     the sheet with the three logs. A tick stands beside each log that was opened
  lower right    the database, between the shop and the report script

The rally car and the store room of the film are not in the diagram. The numbers come from redo/brief/runs/d70.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d70.stage.json"
CORE, SHOP = ["sam", "prog", "model", "logs"], ["shop", "db", "report"]
ALL = CORE + SHOP
THINGS = {
    "prog": {"kind": "App", "at": [0, 0], "phone": [-2, 0], "name": "assistant.py"},
    "sam": {"kind": "Person", "at": [0, -14], "phone": [-2, -9], "name": "Sam", "opts": person("Sam", face="right", hold="laptop")},
    "model": {"kind": "Model", "at": [0, 14], "phone": [-2, 9], "name": "AI model", "tag": "over"},
    "logs": {"kind": "Form", "at": [-11, 0], "phone": [-10, 0], "name": "Three logs", "tag": "over", "opts": {"scale": 1.3, "rows": [{}, {}, {}]}},
    "db": {"kind": "Cylinder", "at": [10, 0], "phone": [7, 0], "name": "Database"},
    "shop": {"kind": "Server", "at": [10, -10], "phone": [7, -8], "name": "Shop", "opts": {"units": 1, "a": 30, "mat": "blue"}},
    "report": {"kind": "Server", "at": [10, 7], "phone": [7, 6], "name": "Report", "opts": {"units": 1, "a": 30, "mat": "purple"}},
}
LINKS = {"ask": ["sam", "prog", "both"], "gen": ["prog", "model", "both"], "read": ["logs", "prog"], "count": ["db", "prog"], "save": ["shop", "db"], "take": ["report", "db"]}
SLOTS = {
    "sam": {"wide": [-205, 26], "phone": [-136, -2]},
    "prog": {"wide": [0, -52], "phone": [-28, -62]},
    "model": {"wide": [215, -168], "phone": [100, -154]},
    "logs": {"wide": [-170, -160], "phone": [-118, -152]},
    "db": {"wide": [215, 158], "phone": [92, 124]},
    "shop": {"wide": [-120, 170], "phone": [-112, 134]},
    "report": {"wide": [270, 80], "phone": [155, -30]},
}


def beat(say, voice=None, mark=(), move=(), notes=(), **sets):
    return {"say": say, "voice": voice, "mark": list(mark), "move": [list(m) for m in move], "notes": [list(n) for n in notes], "set": sets}


def step(title, beats, rule, show, links):
    out = []
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in links}
        b["dim"] = [t for t in ALL if t not in show]      # the other half of the map stands there, pale
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": ALL, "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


OK, NO = {"mark": "ok"}, {}
ONE, THREE, NONE = {"rows": [OK, NO, NO]}, {"rows": [OK, OK, OK]}, {"rows": [NO, NO, NO]}
ASK, ANS = ("ask", "msg"), ("ask", "back", 1700, "back")
GEN, WISH = ("gen", "msg", 700), ("gen", "back", 0, "back")
READ, SAVE, STOP, TAKE = ("read", "write", 900), ("save", "msg"), ("save", "kill"), ("take", "msg", 500)
STEPS = [
    step("Who holds the connections?", [
        beat("The shop opens a connection, saves an order, and gives the place back.", None, ["shop"], [SAVE], [("shop", "1 place, given back", "mint")]),
        beat("The report script opens one every ten seconds, and it closes none.", None, ["report"], [("take", "msg"), ("take", "msg", 700)], [("report", "15 places, kept", "danger")]),
        beat("Now each free place is taken, and the shop hears no.", None, ["db"], [STOP], [("db", "15 of 15 taken", "danger"), ("shop", "order not saved", "danger")]),
        beat("With a higher limit, the same comes again after six minutes.", None, ["db"], [TAKE, STOP], [("db", "35 of 35 taken", "danger"), ("report", "35 places, kept", "danger")]),
    ], ("warn", "The trap", "The program with the error and the program with the fault can be two programs."), SHOP, ["save", "take"]),

    step("A saved evening for each test", [
        beat("Sam copies the logs of that evening to his laptop.", None, ["logs"], [], [("logs", "3 logs, saved", "sand")]),
        beat("One log is from the shop, one from the database, one from the script.", None, ["logs"], [], [("logs", "shop, database, report", "sand")]),
        beat("Each test gets the same three logs, and Sam knows the right answer.", None, ["sam"], [ASK], [("sam", "knows the cause", "mint")]),
    ], ("tip", "Do this", "Save the logs of a bad evening, and use them as a test."), CORE, ["ask", "gen", "read"]),

    step("The program writes down what it opened", [
        beat("The model cannot open a file. It writes a wish: read shop.log.", "The model cannot open a file. It writes a wish: read shop dot log.", ["model"], [WISH], [("model", "read_log shop.log", "violet")]),
        beat("The program opens this log, and makes a tick beside its name.", None, ["logs"], [("read", "write"), GEN], [("logs", "1 of 3 read", "sand")], logs=ONE),
        beat("The model wants to answer. Two names still have no tick.", None, ["prog"], [WISH], [("prog", "2 logs not read", "danger")]),
        beat("So the program sends it back, and the other two logs come too.", None, ["logs"], [("gen", "msg"), READ], [("prog", "read these first", "sand"), ("logs", "3 of 3 read", "mint"), ("model", "reads them all", "sand")], logs=THREE),
    ], ("insight", "Key idea", "Only the program knows for sure what was read."), CORE, ["ask", "gen", "read"]),

    step("A count with almost no rights", [
        beat("No log says who holds the places. The database knows it.", None, ["db"], [], [("db", "who holds them?", "sand")], logs=THREE),
        beat("The program signs in with a user that can only count.", None, ["prog"], [("count", "write")], [("prog", "user: assistant", "violet")]),
        beat("The database is full, but one kept place opens for this user.", None, ["db"], [("count", "write")], [("db", "a kept place", "mint")]),
        beat("The count says: report.py has 15. It cannot read or delete an order.", "The count says: the report script has fifteen. It cannot read or delete an order.", ["report"], [("count", "write")], [("report", "15 connections", "danger")]),
    ], ("tip", "Do this", "Give the assistant a user of its own, and test what it cannot do."), ALL, ["ask", "gen", "read", "count", "save", "take"]),

    step("It looks, and it changes nothing", [
        beat("In a test, the model got a practice tool that restarts the database.", None, ["model"], [WISH], [("model", "a 4th tool: restart", "danger")]),
        beat("In 7 of 20 runs it used the tool, after only one log.", "In seven of twenty runs it used the tool, after only one log.", ["logs"], [WISH], [("logs", "1 of 3 read", "danger")], logs=ONE),
        beat("A log can also hold the text of a stranger, and the model reads it.", None, ["logs"], [("read", "write"), GEN], [("logs", "write: broken cable", "danger")]),
        beat("With tools that only read, a wrong wish can break nothing.", None, ["prog"], [WISH], [("prog", "3 tools, all read", "mint"), ("model", "can only ask", "sand")]),
    ], ("insight", "Key idea", "You can throw away a wrong sentence. You cannot take back a wrong action."), CORE, ["ask", "gen", "read"]),

    step("Each quote goes back to its file", [
        beat("The model names a cause and quotes a line: shop.log, line 30.", "The model names a cause and quotes a line: shop dot log, line thirty.", ["model"], [WISH], [("model", "shop.log:30", "violet")], logs=THREE),
        beat("The program opens the log at this line, and compares the words.", None, ["prog"], [("read", "write")], [("prog", "same", "mint")]),
        beat("Another quote names line 10 of a log with two lines.", "Another quote names line ten of a log with two lines.", ["prog"], [WISH, ("read", "write", 700)], [("prog", "no such line", "danger"), ("model", "database.log:10", "danger")]),
        beat("A true line shows what happened. It does not prove why.", None, ["sam"], [("ask", "back", 0, "back")], [("sam", "not a proof", "sand")]),
    ], ("warn", "The trap", "All quotes can be true, and the cause can still be wrong."), CORE, ["ask", "gen", "read"]),

    step("Sam tests the cause", [
        beat("The answer says: the report script holds fifteen connections.", None, ["sam"], [("ask", "back", 0, "back")], [("sam", "true or not?", "sand")], logs=THREE),
        beat("If this is true, the next order is saved when the script stops.", None, ["report"], [], [("report", "stop", "sand")]),
        beat("Sam stops it, all its places are free, and order 1222 is saved.", "Sam stops it, all its places are free, and order twelve twenty-two is saved.", ["shop"], [SAVE], [("shop", "order 1222 saved", "mint"), ("sam", "yes, it is true", "mint"), ("report", "stopped", "sand"), ("db", "places are free", "mint")]),
        beat("On twenty old evenings, only 26 of 60 answers were right.", "On twenty old evenings, only twenty-six of sixty answers were right.", ["model"], [], [("model", "26 of 60 right", "danger")]),
    ], ("insight", "Key idea", "A test in the shop proves the cause. The sure voice does not."), ALL, ["ask", "gen", "read", "count", "save"]),

    step("When you need the assistant", [
        beat("You know this fault: then the alarm shows the count, with no model.", None, ["db"], [("count", "write"), ("ask", "back", 700, "back")], [("db", "one command", "mint")]),
        beat("The fault is new: then the assistant reads the logs first.", None, ["logs"], [ASK, ("read", "write", 700), ("gen", "msg", 1200)], [("logs", "3 of 3 read", "mint")], logs=THREE),
        beat("The program says what was not read, and which quote is not there.", None, ["prog"], [("ask", "back", 0, "back")], [("prog", "not read: nothing", "mint")]),
        beat("And Sam decides, with one cheap test before the repair.", None, ["sam"], [], [("sam", "decides", "mint")]),
    ], ("tip", "Do this", "Write beside each sentence of an answer the line that proves it."), ALL, ["ask", "gen", "read", "count", "save"]),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. The program assistant.py is in the middle. Sam is at the lower left, and the AI model is at the upper right. "
           "A sheet with three logs is at the upper left. The database is at the lower right, between the shop and the report script.",
    "legend": [["a question", "msg"], ["a wish or an answer", "back"], ["a text or a number", "write"]],
    "view": {"wide": [-287, -225, 620, 490], "phone": [-207, -205, 440, 440]},
    "slots": SLOTS, "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": a[2] if len(a) > 2 else "end", "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    OUT.write_text(json.dumps(STAGE, ensure_ascii=False, indent=1) + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if [w for w in n if not 6 <= w <= 16] else "")
