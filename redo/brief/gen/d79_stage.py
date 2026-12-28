"""The lesson diagram of d79, "A database that the cloud runs": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d79_stage.py      writes redo/content/stage/d79.stage.json (only the object `stage`); then run d79.py

The map is a square on one point, the same places in each step:
  top      the shop
  right    the first copy of the database
  bottom   the second copy
  left     the paper of Kate: her list, the text for Terraform, the name with its address, the card. In part 7, the new database stands here
  middle   Kate with her laptop

The laundry belongs to the film only. Sources: redo/brief/runs/d79 and the documentation of AWS (docs/stories/notes/d79.md). The shape of the code: d74_stage.py.
"""
import json
import pathlib
from people import person

HERE = pathlib.Path(__file__).resolve()
OUT = HERE.parents[2] / "content/stage/d79.stage.json"
V = {}
exec((HERE.parent / "d79_values.py").read_text())
THINGS = {
    "shop": {"kind": "Server", "at": [-7, 7], "phone": [-6, 6], "name": "Shop"},
    "first": {"kind": "Cylinder", "at": [7, 7], "phone": [6, 6], "name": "First copy", "opts": {"mat": "blue"}},
    "second": {"kind": "Cylinder", "at": [7, -7], "phone": [6, -6], "name": "Second copy"},
    "paper": {"kind": "Form", "at": [-7, -7], "phone": [-6, -6], "name": "List", "tag": "over", "opts": {"rows": [{}, {}, {}]}},
    "back": {"kind": "Cylinder", "at": [-7, -7], "phone": [-6, -6], "name": "New database", "tag": "over", "opts": {"mat": "green"}},
    "kate": {"kind": "Person", "at": [0, 0], "phone": [0, 0], "name": "Kate", "opts": person("Kate", hold="laptop")},
}
LINKS = {"order": ["shop", "first"], "journal": ["first", "second"], "name": ["shop", "paper"], "leads": ["paper", "second"], "new": ["shop", "back"]}
SLOTS = {
    "left": {"wide": [-196, 86], "phone": [-150, 92]},
    "top": {"wide": [0, -160], "phone": [0, -150]},
    "right": {"wide": [196, 78], "phone": [158, 80]},
    "low": {"wide": [0, 216], "phone": [0, 200]},
    "mid": {"wide": [0, 66], "phone": [0, 62]},
}


def beat(say, voice=None, mark=(), move=(), notes=(), dim=(), off=(), **sets):
    return {"say": say, "voice": voice, "mark": list(mark), "move": [list(m) for m in move], "notes": [list(n) for n in notes],
            "dim": list(dim), "set": sets, "off": list(off)}


def step(title, show, links, beats, rule, **sets):
    out = []
    for b in beats:
        used, off = {m[0] for m in b["move"]}, b.pop("off")
        b["links"] = {i: "hide" if i in off else "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": show, "set": sets, "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


def rows(*r):
    return {"rows": [{"label": x.strip("!+"), **({"mark": "bad"} if x.endswith("!") else {"mark": "ok"} if x.endswith("+") else {})} for x in r]}


ALL = ["kate", "shop", "first", "second", "paper"]
NAME = {"name": "teashop-db"}
STEPS = [
    step("A list with one empty line", ALL, ["order", "journal"], [
        beat("The shop sends each order to the first copy, and the second copy follows it.", None,
             ["shop"], [("order", "mine")], [("right", "takes orders", "sand")]),
        beat("Then the disk of this server dies, and no order can be saved.", None,
             ["first"], [("order", "msg")], [("right", "disk is dead", "danger")], ("first",), off=["journal"]),
        beat("The second copy has all orders, but nothing leads the shop to it.", None,
             ["second"], [], [("low", "ready, and alone", "sand"), ("right", "disk is dead", "danger")], ("first",), off=["order", "journal"]),
        beat("On the list of Kate, the change to the second copy has no name.", None,
             ["paper"], [], [("left", "who does it?", "danger")], ("first",), off=["order", "journal"], paper=rows("machine", "updates", "change!")),
    ], ("warn", "The trap", "A second copy does not help when nobody can change to it."), paper={"name": "List", **rows("machine", "updates", "change")}),

    step("You rent the database, not the server", ["kate", "shop", "first", "paper"], ["order"], [
        beat("AWS now looks after the machine, the disk and Postgres.", "A W S now looks after the machine, the disk and Postgres.",
             ["first"], [], [("right", "work of the cloud", "violet")]),
        beat("The shop sends the same commands to it as before.", None,
             ["shop"], [("order", "mine")], [("top", "SELECT, INSERT", "sand")]),
        beat("Kate still chooses the size: two processors, two gigabytes of memory, a small disk.", None,
             ["paper"], [], [("left", "db.t4g.small, 20 GB", "mint")], paper=rows("2 CPUs+", "2 GB+", "20 GB+")),
    ], ("insight", "Key idea", "You get an address and a user, and no way into the machine."), first={"name": "Database"}, paper={"name": "Size", **rows("processor", "memory", "disk")}),

    step("A text becomes a database", ["kate", "shop", "first", "paper"], ["order"], [
        beat("Kate writes the database as a text, and no password stands in it.", None,
             ["paper"], [], [("left", "main.tf", "sand")], ("first",), off=["order"], paper=rows("postgres", "small", "private")),
        beat("Terraform reads the text, builds the database, and gives an address back.", None,
             ["first"], [], [("right", "1 added", "mint")], off=["order"], paper=rows("postgres+", "small+", "private+")),
        beat("The shop gets this address, and it does not see the machine behind it.", None,
             ["shop"], [("order", "mine")], [("top", "teashop... .com", "sand")], paper=rows("postgres+", "small+", "private+")),
    ], ("tip", "Do this", "Read the plan, because it also tells you what you did not write."), first={"name": "Database"}, paper={"name": "Text", **rows("", "", "")}),

    step("Saved means: in both copies", ALL, ["order", "journal"], [
        beat("The shop sends an order to the first copy, which stands in zone a.", None,
             ["first"], [("order", "mine")], [("right", "zone a", "sand")], paper=rows("zone a+", "zone b")),
        beat("The line of the journal goes on to the second copy in zone b.", None,
             ["second"], [("journal", "mine")], [("right", "zone a", "sand"), ("low", "zone b", "sand")], paper=rows("zone a+", "zone b")),
        beat("The second copy writes it to its disk, and says: I have it.", None,
             ["second"], [("journal", "req", 0, "back")], [("low", "on the disk", "mint")], paper=rows("zone a+", "zone b+")),
        beat("Only now, the first copy tells the shop that the order is saved.", None,
             ["shop"], [("order", "mine", 0, "back")], [("top", "saved", "mint")], paper=rows("zone a+", "zone b+")),
    ], ("insight", "Key idea", "Because it waits, no saved order is only in the first copy."), paper={"name": "Order 5004", **rows("zone a", "zone b")}),

    step("First off, then on", ALL, ["order", "leads"], [
        beat("On the laptop, a small watcher asks the first copy, and three answers are missing.", None,
             ["first"], [], [("right", "no answer (3)", "danger")], ("first",), off=["leads", "order"]),
        beat("So it turns the first copy off, and this copy never takes an order again.", None,
             ["first"], [], [("right", "off", "mint")], ("first",), off=["leads", "order"]),
        beat("Only after this, the second copy becomes the main copy.", None,
             ["second"], [], [("low", "takes orders", "mint")], ("first",), off=["leads", "order"], second={"name": "Main copy"}),
        beat("At the end, the name teashop-db leads to the new address.", "At the end, the name teashop D B leads to the new address.",
             ["paper"], [("leads", "mine")], [("left", "the name stays", "mint")], ("first",), off=["order"], paper=rows("... .12+"), second={"name": "Main copy"}),
    ], ("insight", "Key idea", "Two copies that both take orders are worse than none."), paper={**NAME, **rows("... .11")}),

    step("The app must do its part", ALL, ["order", "name", "leads"], [
        beat("The shop holds its old connection, so each order fails.", None,
             ["shop"], [("order", "msg")], [("top", "each order fails", "danger")], ("first",), off=["name", "leads"]),
        beat("After an error, it must look up the name again.", None,
             ["paper"], [("name", "req")], [("left", "leads to .12", "mint"), ("top", "asks for the name", "sand")], ("first",), off=["order"]),
        beat("Over a new connection, it sends the same order with the same number.", None,
             ["second"], [("name", "mine"), ("leads", "mine")], [("low", "order 5028", "sand"), ("top", "new connection", "mint")], ("first",), off=["order"]),
        beat("The table has this number already, so the order is there only one time.", None,
             ["second"], [], [("low", "was there already", "mint"), ("top", "saved", "mint")], ("first",), off=["order"]),
    ], ("tip", "Do this", "New connection, a limit for the silence, and a number for each order."), second={"name": "Main copy"}, paper={**NAME, **rows("... .12+")}),

    step("A second copy is no backup", ["kate", "shop", "first", "second", "back"], ["order", "journal", "new"], [
        beat("A wrong command deletes all orders in the first copy.", None,
             ["first"], [("order", "msg")], [("right", "0 orders", "danger")], ("back",), off=["new"]),
        beat("The journal takes this line to the second copy, and the orders go there too.", None,
             ["second"], [("journal", "msg")], [("right", "0 orders", "danger"), ("low", "0 orders", "danger")], ("back",), off=["new"]),
        beat("AWS builds a new database from the copy of the day and the journal.", "A W S builds a new database from the copy of the day and the journal.",
             ["back"], [], [("left", "one second before", "mint")], ("second",), off=["new"]),
        beat("It has a new address, and Kate must give this address to the shop.", None,
             ["shop"], [("new", "mine")], [("left", "teashop-back", "mint")], ("second", "first"), off=["order", "journal"]),
    ], ("warn", "The trap", "With zero days in the settings, AWS keeps no backup at all.")),

    step("A card with a name on each line", ALL, ["order", "journal"], [
        beat("The machine, the updates and the change to the second copy belong to the cloud.", None,
             ["first", "second"], [("journal", "mine")], [("right", "the cloud", "violet"), ("low", "the cloud", "violet")], paper=rows("machine+", "updates+", "change+", "", "")),
        beat("The shop, the tables and each slow question belong to Kate.", None,
             ["shop"], [("order", "mine")], [("top", "Kate", "sand")], paper=rows("machine+", "updates+", "change+", "tables+", "")),
        beat("She also tests the failover and the way back, and writes the date on the card.", None,
             ["paper"], [], [("left", "two dates", "mint")], paper=rows("machine+", "updates+", "change+", "tables+", "tests+")),
    ], ("tip", "Do this", "Write a name on each line, also for a Sunday."), paper={"name": "Card", **rows("machine", "updates", "change", "tables", "tests")}),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. The shop is at the top, the first copy of the database is at the right, and the second copy is at the bottom. "
           "At the left stands one paper: a list, the text for Terraform, or the name with its address. Kate with her laptop stands in the middle.",
    "legend": [["a step that works", "mine"], ["a fault or a loss", "msg"], ["a question or an answer", "req"]],
    "view": {"wide": [-269, -180, 550, 424], "phone": [-212, -170, 436, 396]},
    "slots": SLOTS,
    "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": "end", "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    OUT.write_text(json.dumps(STAGE, ensure_ascii=False, indent=1) + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if [w for w in n if not 6 <= w <= 16] else "")
