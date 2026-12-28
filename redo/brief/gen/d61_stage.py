"""The lesson diagram of d61, "Dynatrace: one problem, one cause": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d61_stage.py      writes redo/content/stage/d61.stage.json (only the object `stage`)

The map, the same places in each step:
  from the left to the bottom    the shop: web, checkout, payments, database. The mail program stands at the right and also needs the database
  at the right, above            Dynatrace, as a card with two rows. The note beside it says what it knows
  at the top                     Emma

A line is a call. The detective of the film is not in the diagram. The results come from redo/brief/runs/d61. Places: see d38_stage.py.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d61.stage.json"
ALL = ["emma", "web", "check", "pay", "mail", "db", "dyn"]
THINGS = {
    "emma": {"kind": "Person", "at": [-12, 12], "phone": [-9, 9], "name": "Emma", "tag": "over", "opts": person("Emma", hold="laptop")},
    "web": {"kind": "App", "at": [-12, 0], "phone": [-9, 0], "name": "Web page", "tag": "over", "opts": {}},
    "check": {"kind": "Server", "at": [0, 0], "phone": [0, 0], "name": "Checkout", "opts": {"units": 2, "a": 48, "mat": "blue"}},
    "pay": {"kind": "Server", "at": [0, -12], "phone": [0, -9], "name": "Payments", "opts": {"units": 2, "a": 48, "mat": "blue"}},
    "mail": {"kind": "Server", "at": [12, 0], "phone": [9, 0], "name": "Mail", "opts": {"units": 2, "a": 48, "mat": "blue"}},
    "db": {"kind": "Cylinder", "at": [12, -12], "phone": [9, -9], "name": "Database", "opts": {"rx": 26, "h": 26, "icon": "database"}},
    "dyn": {"kind": "Form", "at": [0, 12], "phone": [0, 9], "name": "Dynatrace", "tag": "over", "opts": {"scale": 1.5, "rows": [{}, {}]}},
}
LINKS = {"wc": ["web", "check"], "cp": ["check", "pay"], "pd": ["pay", "db"], "md": ["mail", "db"], "sig": ["check", "dyn"], "read": ["dyn", "emma", "both"]}
SLOTS = {
    "emma": {"wide": [0, -232], "phone": [0, -204]},
    "web": {"wide": [-190, -30], "phone": [-138, -14]},
    "check": {"wide": [0, 74], "phone": [0, 74]},
    "pay": {"wide": [-168, 170], "phone": [-134, 146]},
    "mail": {"wide": [168, 170], "phone": [134, 146]},
    "db": {"wide": [0, 268], "phone": [0, 226]},
    "dyn": {"wide": [200, -30], "phone": [138, -14]},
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
    step("Five sick parts, and one of them began it", [
        beat("The database has no free place, so it takes no new connection.", None,
             ["db"], [], [("db", "no free place", "danger")]),
        beat("The payments cannot save an order, and the mail program cannot read one.", None,
             ["pay", "mail"], [("pd", "kill"), ("md", "kill", 900)], [("pay", "8 alarms", "danger"), ("mail", "4 alarms", "danger")]),
        beat("So the checkout waits, and the web page gets slow.", None,
             ["web"], [("wc", "req"), ("cp", "req", 1100)], [("web", "12 alarms", "danger"), ("check", "9 alarms", "danger")]),
        beat("The database sends one alarm, and it stands in line 19 of 34.", "The database sends one alarm, and it stands in line nineteen of thirty-four.",
             ["db"], [], [("db", "1 alarm", "danger")]),
    ], ("warn", "The trap", "The part with the most alarms is not always the cause."), off=["sig", "read"], hide=["dyn"]),

    step("Follow the calls down to the last sick part", [
        beat("Emma has a map now: each line says who calls whom.", None,
             ["emma"], [("wc", "req"), ("cp", "req", 700), ("pd", "req", 1400)], [("emma", "4 lines", "sand")]),
        beat("The web page is sick, and it calls the checkout, which is sick too.", None,
             ["web", "check"], [("wc", "mine")], [("web", "sick", "danger"), ("check", "sick", "danger")]),
        beat("The path goes down through the payments and ends at the database.", None,
             ["pay", "db"], [("cp", "mine"), ("pd", "mine", 1100)], [("pay", "sick", "danger"), ("db", "probable cause", "mint")]),
        beat("From the mail program, the path ends at the same place.", None,
             ["mail"], [("md", "mine")], [("mail", "sick", "danger")]),
    ], ("insight", "Key idea", "The probable cause is sick, and it calls no other sick part."), off=["sig", "read"], hide=["dyn"]),

    step("Two ways bring the signals in", [
        beat("OneAgent is one program on each server, and it finds the programs there.", None,
             ["check"], [], [("check", "OneAgent", "sand"), ("pay", "OneAgent", "sand"), ("mail", "OneAgent", "sand")]),
        beat("A program that started before the agent must start again.", None,
             ["pay"], [], [("pay", "start it again", "danger")]),
        beat("The ActiveGate asks the database, because no agent sits inside it.", None,
             ["db"], [], [("db", "asked by the ActiveGate", "sand")]),
        beat("Numbers, log lines and requests go into one store, Grail.", None,
             ["dyn"], [("sig", "req"), ("sig", "req", 900)], [("dyn", "all in Grail", "mint")], dyn=R(("signals", "ok"), ("problems", None))),
    ], ("tip", "Do this", "Ask for the databases too. They need their own setup."), off=["read"]),

    step("The requests draw the map", [
        beat("A request goes from the web page to the checkout, and the agent sees it.", None,
             ["web", "check"], [("wc", "req")], [("check", "a line stays", "sand")]),
        beat("Many requests make all lines of the map: Smartscape.", None,
             ["dyn"], [("wc", "req"), ("cp", "req", 500), ("pd", "req", 1000), ("md", "req", 1000)], [("dyn", "Smartscape", "sand")], dyn=R(("signals", "ok"), ("problems", None))),
        beat("One single request with its times is a trace, here called PurePath.", None,
             ["pay"], [("wc", "mine"), ("cp", "mine", 900), ("pd", "mine", 1800)], [("pay", "one request: 8 s", "sand")]),
        beat("The map shows where to look, and the trace shows what the request did.", None,
             ["db"], [], [("db", "it waits here", "danger")]),
    ], ("insight", "Key idea", "Nobody draws the map. The calls of the programs draw it."), off=["read"]),

    step("Thirty-four alarms become one problem", [
        beat("Dynatrace learns the usual values, and it writes an event when one changes.", None,
             ["dyn"], [("sig", "poison")], [("dyn", "many events", "danger")], dyn=R(("signals", "ok"), ("problems", None))),
        beat("Its engine follows the lines, and joins events that are near in time.", None,
             ["check"], [("wc", "mine"), ("cp", "mine", 700), ("pd", "mine", 1400), ("md", "mine", 1400)], [("check", "linked, and near", "sand")]),
        beat("The path ends at the database, so this is the probable cause.", None,
             ["db"], [], [("db", "probable cause", "mint")]),
        beat("Emma gets one card for all five parts.", None,
             ["emma"], [("read", "back")], [("emma", "1 problem", "mint"), ("dyn", "1 problem", "mint")], dyn=R(("signals", "ok"), ("problem 1", "bad"))),
    ], ("insight", "Key idea", "Two things that break in one minute are not always one problem.")),

    step("Read a problem from the top to the bottom", [
        beat("In the free Playground, Emma opens a problem of another shop.", None,
             ["emma"], [("read", "back")], [("emma", "free, sample data", "sand")], dyn=R(("problems", "ok"), ("cause", None))),
        beat("First she reads the affected services: who is sick?", None,
             ["web", "check"], [("wc", "mine")], [("web", "impact", "danger"), ("check", "impact", "danger")]),
        beat("Then she reads the root cause, at the end of the path.", None,
             ["db"], [("cp", "mine"), ("pd", "mine", 900)], [("db", "root cause", "mint")], dyn=R(("problems", "ok"), ("cause", "ok"))),
        beat("At last she opens one failed request and looks for the longest part.", None,
             ["pay"], [("pd", "req")], [("pay", "one trace", "sand")]),
    ], ("tip", "Do this", "Impact, root cause, one trace: read each problem in this order."), off=["sig"]),

    step("What nobody watches is not on the map", [
        beat("In this shop, nobody watches the database, so its two lines are gone.", None,
             ["db"], [], [("db", "not watched", "danger")]),
        beat("The path from the web page stops at the payments: a wrong name.", None,
             ["pay"], [("wc", "mine"), ("cp", "mine", 900)], [("pay", "wrong cause", "danger")], dyn=R(("3 problems", "bad"), ("cause", "bad"))),
        beat("The mail program is a second problem, with no link to the first one.", None,
             ["mail"], [], [("mail", "wrong cause", "danger")]),
        beat("And a correct cause names only the place, so Emma still asks why.", None,
             ["emma"], [("read", "back")], [("emma", "why is it full?", "sand")]),
    ], ("warn", "The trap", "A cause is a strong hint, not a proof."), off=["pd", "md", "sig"]),

    step("One problem, one team", [
        beat("Emma watches the database too, so all lines are there again.", None,
             ["db"], [("pd", "req"), ("md", "req", 500)], [("db", "watched", "mint")]),
        beat("One card comes, and only the database team gets a call.", None,
             ["dyn"], [("read", "back")], [("dyn", "1 problem", "mint")], dyn=R(("signals", "ok"), ("problem 1", "bad"))),
        beat("The team stops the sales report, and the connections are free.", None,
             ["db"], [], [("db", "connections are free", "mint")]),
        beat("The orders go through again, from the web page to the database.", None,
             ["web"], [("wc", "req"), ("cp", "req", 700), ("pd", "req", 1400)], [("web", "it sells again", "mint"), ("dyn", "problem closed", "mint")], dyn=R(("signals", "ok"), ("closed", "ok"))),
    ], ("tip", "Do this", "Draw the lines of your last incident on paper.")),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. The web page of the ticket shop calls the checkout, the checkout calls the payments, and the payments call the database at the bottom. "
           "The mail program at the right calls the database too. Dynatrace is above it at the right, and Emma is at the top.",
    "legend": [["a call or a signal", "req"], ["the search for the cause", "mine"], ["a failed call", "kill"]],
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
