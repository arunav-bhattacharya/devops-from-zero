"""The lesson diagram of d77, "Load tests before the big day": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d77_stage.py      writes redo/content/stage/d77.stage.json (only the object `stage`)

The map, the same places in each step. The shop is in the middle:
  lower left     the guests (from part 3 on, k6 plays them)
  upper right    the database, and the way to it is the four lines
  upper left     the door system of the hall
  lower right    Ingrid, who measures

The grandstand of the film is not in the diagram. The numbers come from redo/brief/runs/d77/numbers.json.
"""
import json
import pathlib

R = pathlib.Path(__file__).resolve().parents[2]
OUT = R / "content/stage/d77.stage.json"
N = json.loads((R / "brief/runs/d77/numbers.json").read_text())
INGRID = {"role": "engineer", "cut": "bob", "hair": "#C2A27E", "shirt": "#3F6B7A", "wears": "cardigan", "skin": "light", "face": "left", "hold": "laptop"}
THINGS = {
    "shop": {"kind": "Container", "at": [0, 0], "phone": [0, 0], "name": "Shop", "opts": {"mat": "blue"}},
    "guests": {"kind": "Crowd", "at": [0, -12], "phone": [0, -9], "name": "Guests", "opts": {"people": 8}},
    "db": {"kind": "Cylinder", "at": [0, 12], "phone": [0, 9], "name": "Database", "tag": "over", "opts": {"rx": 30, "h": 30, "icon": "database"}},
    "hall": {"kind": "Gate", "at": [-12, 0], "phone": [-9, 0], "name": "Hall", "tag": "over", "opts": {"state": "open"}},
    "ingrid": {"kind": "Person", "at": [12, 0], "phone": [9, 0], "name": "Ingrid", "opts": INGRID},
}
LINKS = {"go": ["guests", "shop", "both"], "line": ["shop", "db", "both"], "ask": ["shop", "hall", "both"]}
SLOTS = {
    "guests": {"wide": [-215, 28], "phone": [-124, 14]},
    "shop": {"wide": [0, 72], "phone": [0, 66]},
    "db": {"wide": [190, -140], "phone": [112, -128]},
    "hall": {"wide": [-190, -140], "phone": [-108, -128]},
    "ingrid": {"wide": [215, 28], "phone": [124, 14]},
}
COME, GONE = ("go", "msg"), ("go", "back", 1500, "back")
TAKE, GIVE, ASK, CODE = ("line", "write", 500), ("line", "back", 1100, "back"), ("ask", "msg", 700), ("ask", "back", 1700, "back")


def beat(say, voice=None, mark=(), move=(), notes=(), **sets):
    b = {"say": say}
    if voice: b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes])
    b["set"] = sets
    return b


def step(title, show, beats, rule, **sets):
    links = [i for i, (a, b, *_) in LINKS.items() if a in show and b in show]; out = []
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": show, "set": sets, "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


ALL = ["guests", "shop", "db", "hall", "ingrid"]
K6 = {"name": "k6"}
STEPS = [
    step("One guest fills nothing", ALL, [
        beat("The old test sends one guest to the shop.", None, ["guests"], [COME], [("guests", "1 guest", "sand")]),
        beat("The shop answers in 0.2 seconds, and the ticket is correct.", "The shop answers in two tenths of a second, and the ticket is correct.", ["shop"], [GONE], [("shop", "0.2 s, correct", "mint")]),
        beat("On the evening of the concert, 20,000 guests come in one minute.", "On the evening of the concert, twenty thousand guests come in one minute.", ["guests"], [COME], [("guests", "20,000 guests", "danger"), ("shop", "the page loads", "danger")], guests={"people": 8}),
        beat("Ingrid needs a test with a crowd, and a copy of the shop for it.", None, ["ingrid"], [], [("ingrid", "a new question", "violet")]),
    ], ("insight", "Key idea", "One guest shows that the shop is correct. Only a crowd shows what gets full."), guests={"people": 1}),

    step("Calculate before you test", ALL, [
        beat("Ingrid divides 20,000 guests by the 60 seconds of the worst minute.", "Ingrid divides twenty thousand guests by the sixty seconds of the worst minute.", ["ingrid"], [], [("ingrid", "333 in each second", "violet")]),
        beat("Ten copies of the shop share them, so one copy gets 33.", "Ten copies of the shop share them, so one copy gets thirty-three.", ["shop"], [COME], [("shop", "33 in each second", "sand")]),
        beat("When fewer guests come than can go, nobody waits.", None, ["guests"], [COME, GONE], [("guests", "10 come, 20 can go", "mint")]),
        beat("When more come than can go, the rest stays, and the queue grows.", None, ["guests"], [COME], [("guests", "33 come, 20 can go", "danger"), ("shop", "13 stay each second", "danger")]),
    ], ("insight", "Key idea", "Places divided by seconds for one guest: so many can go in each second.")),

    step("Write one guest", ALL, [
        beat("k6 plays a guest and sends the number of one ticket.", "K six plays a guest and sends the number of one ticket.", ["guests"], [COME], [("guests", "ticket 1", "violet")]),
        beat("The shop takes a line to the database and writes the seat.", None, ["shop", "db"], [TAKE], [("db", "seat 1", "mint")]),
        beat("It asks the hall for the code, and this needs 0.2 seconds.", "It asks the hall for the code, and this needs two tenths of a second.", ["hall"], [ASK, CODE], [("hall", "0.2 s for a code", "sand")]),
        beat("Then it writes the code, and k6 notes the time.", "Then it writes the code, and K six notes the time.", ["guests"], [("line", "write"), GONE], [("db", "seat 1, H00001", "mint"), ("guests", "@ONE@ ms", "mint")]),
    ], ("tip", "Do this", "Give each guest a different ticket, as in the real shop."), guests={"people": 1, "name": "k6"}),

    step("Guests who do not wait for each other", ALL, [
        beat("A polite guest sends the next ticket only after an answer.", None, ["guests"], [COME, GONE], [("guests", "10 polite guests", "sand")]),
        beat("When the shop gets slow, these guests send less.", None, ["shop"], [COME], [("shop", "slow: fewer guests", "danger")]),
        beat("At a rate, 33 new guests come in each second, slow or not.", "At a rate, thirty-three new guests come in each second, slow or not.", ["guests"], [COME, ("go", "msg", 700), ("go", "msg", 1400)], [("guests", "33 in each second", "violet"), ("shop", "the same crowd", "sand")]),
        beat("Customers from the internet come like this, so Ingrid takes the rate.", None, ["ingrid"], [COME], [("ingrid", "rate: 33", "mint")]),
    ], ("warn", "The trap", "Polite guests make the test easy exactly when the shop is in trouble."), guests=K6),

    step("Write the limit, then find the wall", ALL, [
        beat("Before the test, Ingrid writes: 95 of 100 guests in under three seconds.", "Before the test, Ingrid writes: ninety-five of one hundred guests in under three seconds.", ["ingrid"], [], [("ingrid", "p95 under 3 s", "violet")]),
        beat("With 10 guests in each second, the limit holds.", "With ten guests in each second, the limit holds.", ["shop"], [COME, GONE], [("guests", "10 in each second", "sand"), ("shop", "p95: 0.2 s", "mint")]),
        beat("With 33, the slow guests wait about @P33N@ seconds.", "With thirty-three, the slow guests wait about @P33W@ seconds.", ["shop"], [COME], [("guests", "33 in each second", "sand"), ("shop", "p95: @P33N@ s", "danger")]),
        beat("No error comes, so only the limit for the time says no.", None, ["ingrid"], [], [("ingrid", "errors: 0", "sand")]),
    ], ("tip", "Do this", "Write one limit for the time, and one for the errors."), guests=K6),

    step("Name the full part", ALL, [
        beat("During the test, no processor is busy, and the memory is free.", None, ["shop", "db"], [COME], [("shop", "processor: @CPUS@%", "mint"), ("db", "processor: @CPUD@%", "mint")]),
        beat("But all four lines to the database are taken.", None, ["shop"], [("line", "write")], [("db", "4 of 4 lines taken", "danger")]),
        beat("Each line waits, because the shop holds it and asks the hall.", None, ["hall"], [ASK, CODE], [("hall", "0.2 s for a code", "sand"), ("db", "idle in transaction", "danger")]),
        beat("Four lines serve 20 guests in each second, and 13 stay in the queue.", "Four lines serve twenty guests in each second, and thirteen stay in the queue.", ["guests"], [COME], [("shop", "20 can go", "sand"), ("guests", "13 stay each second", "danger")]),
    ], ("warn", "The trap", "A part can be full while it does nothing."), guests=K6),

    step("Repair one thing and test again", ALL, [
        beat("Now the shop writes the seat and gives the line back at once.", None, ["shop", "db"], [("line", "write"), GIVE], [("db", "4 lines, mostly free", "mint")]),
        beat("It asks the hall for the code with no line in its hand.", None, ["hall"], [ASK, CODE], [("hall", "0.2 s, no line", "mint")]),
        beat("The same crowd comes again, and both limits hold.", None, ["guests"], [COME, GONE], [("guests", "33 in each second", "sand"), ("shop", "p95: 0.2 s", "mint")]),
        beat("With 400 in each second, the processor is the next full part.", "With four hundred in each second, the processor is the next full part.", ["shop"], [COME], [("guests", "400 in each second", "sand"), ("db", "little work", "mint"), ("shop", "processor: all of it", "danger")]),
    ], ("tip", "Do this", "Change one thing, and send the same crowd again."), guests=K6),

    step("When you need it", ALL, [
        beat("A small app needs one small test before it starts.", None, ["shop"], [COME, GONE], [("guests", "10 at once, one time", "sand")]),
        beat("Before a big day, send the crowd of the worst minute to a copy.", None, ["guests"], [COME], [("guests", "33 for each copy", "violet"), ("shop", "only a copy", "mint")]),
        beat("The hall is not yours, so the test takes a stand-in for it.", None, ["hall"], [ASK, CODE], [("hall", "a stand-in", "mint")]),
        beat("Now each guest has a seat and a code in under one second.", None, ["guests"], [COME, GONE], [("guests", "seat 1, H00001", "mint")]),
    ], ("warn", "The trap", "A crowd on a system of somebody else, with no yes, is an attack."), guests={"name": "Guests"}),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. The shop is in the middle. The guests are at the lower left, and Ingrid is at the lower right. "
           "The door system of the hall is at the upper left, and the database is at the upper right.",
    "legend": [["a request", "msg"], ["an answer", "back"], ["a line to the database", "write"]],
    "view": {"wide": [-300, -205, 600, 392], "phone": [-200, -205, 400, 400]},
    "slots": SLOTS,
    "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": a[2] if len(a) > 2 else "end", "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    T = json.dumps(STAGE, ensure_ascii=False, indent=1)
    for k, v in N.items(): T = T.replace(f"@{k}@", v)
    assert "@" not in T, T[T.index("@") - 40:T.index("@") + 40]
    OUT.write_text(T + "\n")
    for i, s in enumerate(json.loads(T)["steps"]):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if [w for w in n if not 6 <= w <= 16] else "")
