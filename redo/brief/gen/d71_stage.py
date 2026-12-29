"""The lesson diagram of d71, "Unusual or normal?": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d71_stage.py      writes redo/content/stage/d71.stage.json (only the object `stage`)

The map, the same places in each step. At the left is the shop, at the right is the work of Nina:
  lower left     the customers, and the old alarm
  left           the shop, and above it the stock list
  middle         the file with the orders of each hour
  upper right    the script normal.py
  right          Nina, and below her the bad hours that she wrote down

The baker of the film is not in the diagram. The numbers come from redo/brief/runs/d71. A place is [u, v]: x = 14(u + v), y = 7(u - v).
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d71.stage.json"
GREEN = "#7DBB6E"

THINGS = {
    "old": {"kind": "AlarmClock", "at": [0, -10], "phone": [0, -11], "name": "Old alarm"},
    "cust": {"kind": "Person", "at": [-9, -10], "phone": [8, -11], "name": "Customers", "opts": person("Alice", face="right", hold="phone")},
    "shop": {"kind": "Server", "at": [-9, 0], "phone": [8, -2], "name": "Nailbox", "tag": "over", "opts": {"units": 3, "a": 38, "mat": "blue", "leds": [GREEN] * 3}},
    "stock": {"kind": "Form", "at": [-9, 10], "phone": [8, 4], "name": "Stock list", "tag": "over", "opts": {"scale": 1.2, "rows": [{}, {}, {}]}},
    "orders": {"kind": "NameList", "at": [0, 0], "phone": [0, -2], "name": "orders.csv", "opts": {"lines": 6}},
    "script": {"kind": "Funnel", "at": [0, 10], "phone": [0, 6], "name": "normal.py", "tag": "over"},
    "nina": {"kind": "Person", "at": [9, 10], "phone": [-9, 6], "name": "Nina", "opts": person("Nina", face="left", hold="phone")},
    "truth": {"kind": "Form", "at": [9, 0], "phone": [-9, -3], "name": "Bad hours", "opts": {"scale": 1.2, "rows": [{"mark": "no"}, {"mark": "no"}, {"mark": "no"}]}},
}
ALL = list(THINGS)
LINKS = {"buy": ["cust", "shop", "both"], "load": ["stock", "shop"], "save": ["shop", "orders"], "watch": ["old", "orders", "both"], "read": ["orders", "script"], "ring": ["script", "nina"], "check": ["truth", "nina"]}
SHOP, WORK = ["buy", "load", "save", "watch"], ["read", "ring", "check"]
SLOTS = {
    "old": {"wide": [-150, 158], "phone": [-130, 152]},
    "cust": {"wide": [-262, -52], "phone": [64, 186]},
    "shop": {"wide": [-126, -150], "phone": [146, 128]},
    "stock": {"wide": [14, -206], "phone": [140, 98]},
    "orders": {"wide": [0, 104], "phone": [-44, -10]},
    "script": {"wide": [196, -148], "phone": [110, -122]},
    "nina": {"wide": [280, 80], "phone": [-42, -186]},
    "truth": {"wide": [130, 160], "phone": [-140, -84]},
}


def beat(say, voice=None, mark=(), move=(), notes=(), **sets):
    b = {"say": say}
    if voice:
        b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes])
    b["set"] = sets
    return b


def step(title, show, links, beats, rule, **sets):
    out = []
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in links}
        b["dim"] = [t for t in ALL if t not in show]      # the other half of the map stands there, pale
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": ALL, "set": sets, "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


S, W = ["old", "cust", "shop", "stock", "orders"], ["orders", "script", "nina", "truth"]
BUY, SAVE, LOAD = ("buy", "msg"), ("save", "write", 900), ("load", "msg")
READ, RING, CHECK = ("read", "req"), ("ring", "ping", 1100), ("check", "back")
HALF = {"rows": [{}]}
STEPS = [
    step("Fourteen orders", S, SHOP, [
        beat("At seven in the morning, the shop loads only half of the stock list.", None,
             ["stock"], [LOAD], [("stock", "only half", "danger")], stock=HALF),
        beat("So it says sold out for most tools, and few customers can buy.", None,
             ["shop"], [BUY, ("buy", "kill", 900, "back")], [("shop", "sold out", "danger")]),
        beat("The file gets 14 orders from seven to noon.", "The file gets fourteen orders from seven to noon.",
             ["orders"], [SAVE], [("orders", "3, 3, 2, 3, 3", "danger")]),
        beat("The old alarm waits for an hour with zero orders, so it stays silent.", None,
             ["old"], [("watch", "msg"), ("watch", "back", 900, "back")], [("old", "rings below 1 order", "sand")]),
    ], ("insight", "Key idea", "Three orders are good at night, and a fault on a Monday morning.")),

    step("The usual number", ["orders", "nina"], [], [
        beat("Nina takes one hour of the week: Monday from ten to eleven.", None,
             ["orders"], [], [("orders", "Monday 10:00", "sand")]),
        beat("Five old Mondays have 24, 26, 20, 27 and 3 orders.", "Five old Mondays have twenty-four, twenty-six, twenty, twenty-seven and three orders.",
             ["orders"], [], [("orders", "3 was a public holiday", "sand")]),
        beat("The average is 20, because the holiday pulls it down.", "The average is twenty, because the holiday pulls it down.",
             ["nina"], [], [("nina", "average 20", "danger")]),
        beat("In order, 24 stands in the middle, and this is the usual number.", "In order, twenty-four stands in the middle, and this is the usual number.",
             ["nina"], [], [("nina", "middle 24", "mint")]),
    ], ("tip", "Do this", "Put the numbers in order, and take the one in the middle.")),

    step("Twelve weeks in one file", ["cust", "shop", "orders"], ["buy", "save"], [
        beat("Each order of a customer goes into the database of the shop.", None,
             ["shop"], [BUY, ("buy", "back", 900, "back")], [("shop", "all orders", "sand")]),
        beat("Nina counts the orders of each hour, and the file gets one line for it.", None,
             ["orders"], [("save", "write")], [("orders", "one line for each hour", "sand")]),
        beat("An hour with no order needs a line too, with a zero.", None,
             ["orders"], [("save", "write")], [("orders", "zero is a number too", "violet")]),
        beat("Twelve weeks make 2,016 lines, and Monday at ten comes 12 times.", "Twelve weeks make two thousand and sixteen lines, and Monday at ten comes twelve times.",
             ["orders"], [], [("orders", "12 weeks, 2,016 lines", "sand")]),
    ], ("warn", "The trap", "A normal count leaves out the hours with zero orders.")),

    step("The spread and the band", ["orders", "script", "nina"], ["read", "ring"], [
        beat("For Monday at ten, the script takes the eight old values of this hour.", None,
             ["script"], [READ], [("orders", "8 old Mondays", "sand")]),
        beat("The usual number is 24, and the middle distance from it is 3.", "The usual number is twenty-four, and the middle distance from it is three.",
             ["script"], [], [("script", "usual 24, spread 3", "violet")]),
        beat("Three times the spread is 9, so the lower edge is 15.", "Three times the spread is nine, so the lower edge is fifteen.",
             ["script"], [], [("script", "band: 15 to 33", "mint")]),
        beat("The Monday of the fault has 3 orders, far below the band.", "The Monday of the fault has three orders, far below the band.",
             ["nina"], [READ, RING], [("orders", "now: 3", "danger"), ("nina", "unusual", "danger")]),
    ], ("insight", "Key idea", "Unusual means: look here. It does not mean: broken.")),

    step("Count the mistakes", ["old"] + W, ["watch"] + WORK, [
        beat("Nina writes down the eight hours in which the shop was broken.", None,
             ["truth"], [("check", "write", 0, "back")], [("truth", "8 bad hours", "violet")]),
        beat("The old rule finds three of them, and gives 53 false alarms.", "The old rule finds three of them, and gives fifty-three false alarms.",
             ["old"], [("watch", "msg"), ("watch", "back", 900, "back")], [("old", "3 found, 53 false", "danger")]),
        beat("A limit of five finds all eight, and gives 228 false alarms.", "A limit of five finds all eight, and gives two hundred and twenty-eight false alarms.",
             ["old"], [("watch", "msg")], [("old", "8 found, 228 false", "danger")]),
        beat("The band finds the five hours of the Monday, with 25 false alarms.", "The band finds the five hours of the Monday, with twenty-five false alarms.",
             ["script"], [READ, RING, ("check", "back", 1800)], [("script", "5 found, 25 false", "sand")]),
    ], ("tip", "Do this", "Count false alarms and missed faults together.")),

    step("Chance and holidays", W, WORK, [
        beat("On a Friday, one hour is one order too low, only by chance.", None,
             ["orders"], [READ, RING], [("orders", "9 orders, limit 10", "sand"), ("nina", "false alarm", "danger")]),
        beat("So the script waits for two low hours, one after the other.", None,
             ["script"], [READ, ("read", "req", 900)], [("script", "two hours in a row", "violet"), ("nina", "16 alarms, 12 false", "sand")]),
        beat("The last 12 false alarms come from one public holiday.", "The last twelve false alarms come from one public holiday.",
             ["script"], [], [("orders", "one public holiday", "sand"), ("script", "with a list of holidays", "violet")]),
        beat("Now four alarms are left, all on the Monday, and the first one comes at nine.", None,
             ["nina"], [READ, RING], [("orders", "only the Monday", "sand"), ("nina", "4 alarms, 0 false", "mint")]),
    ], ("warn", "The price", "Waiting for a second hour makes the alarm one hour later.")),

    step("Where it is blind", W, WORK, [
        beat("At three in the morning, the limit is below zero, so no alarm can ring.", None,
             ["script"], [READ], [("script", "limit -5.5", "danger")]),
        beat("A new shop has too few old weeks, so the script checks no hour.", None,
             ["orders"], [READ], [("orders", "only 3 weeks", "danger"), ("script", "0 hours checked", "danger")], orders={"lines": 2}),
        beat("In a slow loss, the band goes down together with the orders.", None,
             ["script"], [READ], [("orders", "less each week", "danger"), ("script", "all looks normal", "danger")], orders={"lines": 6}),
        beat("After twelve weeks, one third of the orders is gone, and Nina hears nothing of it.", None,
             ["nina"], [], [("nina", "1,698, then 1,126", "danger")]),
    ], ("warn", "The trap", "A silent alarm is no proof that all is good.")),

    step("When you need it", ALL, SHOP + WORK, [
        beat("When the stock list is much shorter than yesterday, the shop must not load it.", None,
             ["stock"], [LOAD], [("stock", "half as long?", "mint")]),
        beat("A test customer who buys a hammer every five minutes finds this fault faster.", None,
             ["cust"], [BUY, ("buy", "kill", 900, "back")], [("cust", "a test purchase", "mint")]),
        beat("The band finds the faults that nobody thought of.", None,
             ["script"], [READ, RING], [("script", "a band for each hour", "violet")]),
        beat("At nine, the phone of Nina shows the current number beside the usual one.", None,
             ["nina"], [("ring", "ping")], [("nina", "3 orders, usual 21", "mint")]),
    ], ("tip", "Do this", "Write one number of your app, and the same hour of four old weeks.")),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. At the left are the customers, the shop Nailbox with its stock list, and the old alarm. The file with the orders of each hour is in the middle. "
           "At the right are the script normal.py, then Nina, and the list of the bad hours.",
    "legend": [["a question", "msg"], ["no answer", "kill"], ["an alarm", "ping"], ["old and new orders", "req"], ["an answer", "back"], ["a new line", "write"]],
    "view": {"wide": [-368, -222, 710, 412], "phone": [-207, -205, 414, 424]},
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
