"""The lesson diagram of d49, "SLOs, error budgets and alarms": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d49_stage.py      writes redo/content/stage/d49.stage.json (only the object `stage`)

The map, the same places in each step:
  left           a customer, who pays and gets an answer
  middle         the bookshop
  right          the meter (inner): the numbers that Leo gets from the answers; and Frida with her phone (outer)
  below          the store Redis, and the list of tickets of the team

The house of the film is not in the diagram. The numbers come from redo/brief/runs/d49. Places: see d38_stage.py.
"""
import json
import pathlib

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d49.stage.json"

CUSTOMER = {"role": "customer", "cut": "curly", "hair": "#3B2A20", "shirt": "#C9A25E", "wears": "jumper", "skin": "mid", "face": "right", "hold": "phone"}
FRIDA = {"role": "engineer", "cut": "bun", "bun": True, "hair": "#8A5A3A", "shirt": "#8FB0CB", "wears": "jumper", "skin": "light", "face": "left", "hold": "phone"}
POST = ["post", "pl", "pc", "pd", "p1", "p2"]
ALL = POST + ["cust", "meter", "frida", "redis", "list"]
LINK = ["cust", "meter", "frida", "redis", "list"]

THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "Bookshop", "opts": {"on": "api"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pc": {"kind": "LinkPoint", "at": [-2, 0], "phone": [-3, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "cust": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Customer", "opts": CUSTOMER},
    "meter": {"kind": "Gauge", "at": [-2, 10], "phone": [-3, 8], "name": "Meter", "tag": "over", "opts": {"value": 0.05, "scale": 1.3}},
    "frida": {"kind": "Person", "at": [2, 13], "phone": [0, 10], "name": "Frida", "opts": FRIDA},
    "redis": {"kind": "Cylinder", "at": [1, -11], "phone": [1, -10], "name": "Store Redis", "opts": {"rx": 30, "h": 30, "icon": "database"}},
    "list": {"kind": "Form", "at": [11, -1], "phone": [10, -1], "name": "Tickets", "opts": {"scale": 1.35, "rows": [{}, {}]}},
}
LINKS = {
    "cust": ["cust", "pl", "both"], "meter": ["pc", "meter"], "frida": ["pd", "frida"], "redis": ["p1", "redis", "both"], "list": ["p2", "list"],
}
SLOTS = {
    "cust": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "frida": {"wide": [210, 20], "phone": [140, 27]},
    "redis": {"wide": [-140, 194], "phone": [-126, 190]},
    "list": {"wide": [140, 194], "phone": [126, 190]},
}
PAY, GOOD, BAD = ("cust", "req"), ("cust", "back", 1300, "back"), ("cust", "kill", 1300, "back")


def beat(say, voice=None, mark=(), move=(), notes=(), **sets):
    b = {"say": say}
    if voice:
        b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes])
    b["set"] = sets
    return b


def step(title, beats, rule, hide=(), **sets):
    out, links = [], [i for i in LINK if i not in hide]
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": [t for t in ALL if t not in hide], "set": sets, "links": {i: "hide" for i in hide}, "beats": out, "callout": list(rule)}


STEPS = [
    step("The alarm that nobody heard", [
        beat("In one week, the shop sends 200 alarms to the phone of Frida.", "In one week, the shop sends two hundred alarms to the phone of Frida.",
             ["frida"], [("frida", "msg"), ("frida", "msg", 900)], [("frida", "200 alarms", "sand")]),
        beat("None of them needs a person, so she makes the phone silent.", None,
             ["frida"], [], [("frida", "phone on silent", "danger")]),
        beat("Then the store stops, and each payment of a customer fails.", None,
             ["redis"], [PAY, BAD], [("redis", "stopped at 02:10", "danger"), ("cust", "payment failed", "danger")]),
        beat("Alarm 201 is the real one, but it looks the same as the others.", "Alarm two hundred and one is the real one, but it looks the same as the others.",
             ["frida"], [("frida", "msg")], [("frida", "201: not heard", "danger")]),
    ], ("warn", "The trap", "An alarm that needs no person hides the alarm that needs one.")),

    step("What customers feel", [
        beat("The processor of the shop is at 100 percent, and the payment is good.", "The processor of the shop is at one hundred percent, and the payment is good.",
             ["post"], [PAY, GOOD], [("post", "processor 100 percent", "sand"), ("cust", "paid", "mint")]),
        beat("This is a cause that hurts nobody at this moment.", None,
             ["post"], [], [("post", "a cause", "violet")]),
        beat("Now the store is stopped: the processor is calm, and no payment is good.", None,
             ["cust"], [("redis", "back", 0), PAY, BAD], [("redis", "stopped", "danger"), ("post", "processor 0 percent", "sand"), ("cust", "payment failed", "danger")]),
        beat("The customer feels this one, so it is a symptom.", None,
             ["cust"], [], [("cust", "a symptom", "violet")]),
    ], ("insight", "Key idea", "Make the alarm where the customer is, not where the machine is.")),

    step("Measure it: SLI", [
        beat("Leo sends 200 payments to the shop, and all of them are good.", "Leo sends two hundred payments to the shop, and all of them are good.",
             ["cust"], [PAY, GOOD], [("cust", "200 good", "mint")]),
        beat("The meter divides the good payments by all payments: 100 percent.", "The meter divides the good payments by all payments: one hundred percent.",
             ["meter"], [("meter", "mine")], [("post", "SLI 100 percent", "mint")]),
        beat("Then he stops the store, and 20 more payments fail.", "Then he stops the store, and twenty more payments fail.",
             ["redis"], [PAY, BAD], [("redis", "stopped", "danger"), ("cust", "20 failed", "danger")]),
        beat("200 of 220 are good, so the SLI is 90.9 percent.", "Two hundred of two hundred and twenty are good, so the SLI is ninety point nine percent.",
             ["meter"], [("meter", "mine")], [("post", "SLI 90.9 percent", "danger")], meter={"value": 0.95}),
    ], ("insight", "Key idea", "An SLI is good requests divided by all requests.")),

    step("The target and the budget", [
        beat("The target is an SLO: 99.9 percent of the payments in 30 days.", "The target is an SLO: ninety-nine point nine percent of the payments in thirty days.",
             ["meter"], [], [("post", "SLO 99.9 percent", "violet")]),
        beat("The shop gets 300,000 payments in this time, so 300 can fail.", "The shop gets three hundred thousand payments in this time, so three hundred can fail.",
             ["cust"], [PAY, GOOD], [("post", "budget: 300 payments", "violet")]),
        beat("A new version has a fault, and 40 payments fail.", "A new version has a fault, and forty payments fail.",
             ["post"], [PAY, BAD, ("meter", "mine", 1800)], [("cust", "40 failed", "danger"), ("post", "260 are left", "sand")], meter={"value": 0.3}),
        beat("The budget has room for it. When it is empty, the team repairs first.", None,
             ["meter"], [], [("post", "empty: repair first", "sand")]),
    ], ("tip", "Do this", "Agree on the rule for an empty budget before it is empty.")),

    step("How fast the budget goes", [
        beat("The burn rate is the failed share divided by the budget.", None,
             ["meter"], [("meter", "mine")], [("post", "rate 1: 30 days", "mint")]),
        beat("When 0.3 percent fail, the burn rate is 3, and the budget lasts 10 days.", "When zero point three percent fail, the burn rate is three, and the budget lasts ten days.",
             ["meter"], [PAY, GOOD, ("meter", "mine", 1800)], [("post", "rate 3: 10 days", "sand")], meter={"value": 0.45}),
        beat("When 2 percent fail, the burn rate is 20.", "When two percent fail, the burn rate is twenty.",
             ["meter"], [PAY, BAD, ("meter", "mine", 1800)], [("post", "rate 20: 1.5 days", "danger")], meter={"value": 0.75}),
        beat("When all payments fail, the full budget lasts only 43 minutes.", "When all payments fail, the full budget lasts only forty-three minutes.",
             ["meter"], [PAY, BAD, ("meter", "mine", 1800)], [("post", "rate 1,000: 43 minutes", "danger"), ("redis", "stopped", "danger")], meter={"value": 1}),
    ], ("insight", "Key idea", "The same number of failures can be harmless or urgent. The speed decides.")),

    step("Page, ticket or dashboard", [
        beat("A fast loss takes two percent of the budget in one hour. It wakes Frida: a page.", None,
             ["frida"], [("meter", "mine"), ("frida", "msg", 1200)], [("post", "above 14.4 in 1 hour", "danger"), ("frida", "a page and its note", "mint")], meter={"value": 1}),
        beat("The note says: look at the store first, and start it again.", None,
             ["redis"], [("redis", "req")], [("redis", "started again", "mint"), ("frida", "look at the store", "mint")], meter={"value": 0.3}),
        beat("A slow leak is a ticket, a line in the list for the day.", None,
             ["list"], [("list", "write")], [("post", "above 1 in 3 days", "sand"), ("list", "today is early enough", "sand")], list={"rows": [{"mark": "ok"}, {}]}),
        beat("The busy processor sends nothing. It is only a graph on the dashboard.", None,
             ["post"], [], [("post", "processor: a graph", "violet")]),
    ], ("tip", "Do this", "Write the first command into the note of each page.")),

    step("When you need it", [
        beat("A small shop needs only one check from outside in each minute.", None,
             ["cust"], [PAY, GOOD], [("cust", "one check", "sand")]),
        beat("The store stops, but the front page is still good.", None,
             ["post"], [PAY, GOOD], [("redis", "stopped", "danger"), ("cust", "front page: good", "sand")]),
        beat("So the check asks for the page with the orders, which needs the store.", None,
             ["redis"], [PAY, ("redis", "back", 900), ("cust", "kill", 2000, "back")], [("cust", "orders: 503", "mint")]),
        beat("With many customers, use the SLO: then one alarm in the night is the right one.", None,
             ["frida"], [("meter", "mine"), ("frida", "msg", 1200)], [("frida", "one good alarm", "mint")], meter={"value": 1}),
    ], ("tip", "Do this", "Take your last ten alarms, and write what a person did.")),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. A customer is at the left, and the bookshop is in the middle. A meter and Frida, who is on call, are "
           "at the right. The store Redis and the list of tickets are below.",
    "legend": [["a request", "req"], ["a good answer", "back"], ["a failed payment", "kill"], ["a count", "mine"], ["an alarm", "msg"], ["a ticket", "write"]],
    "view": {"wide": [-275, -136, 550, 348], "phone": [-207, -170, 414, 380]},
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
