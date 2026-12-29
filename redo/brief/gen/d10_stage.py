"""The lesson diagram of d10, "Names, addresses and ports": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d10_stage.py      writes redo/content/stage/d10.stage.json (only the object `stage`)

The map, the same places in each step:
  middle         Laura, the customer, with her phone
  upper left     the resolver of the mobile network. The clipboard on it is its cache: the address and the seconds that are left
  far left       the name server with the record
  upper right    the old server, 203.0.113.20
  far right      the new server, 203.0.113.80
  below          Sam with his laptop
  (on a phone, the same chain goes down the page from side to side)

The street and the letters of the film are not in the diagram. All addresses and numbers come from redo/brief/runs/d10.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d10.stage.json"

LAURA = {"role": "customer", "cut": "bob", "hair": "#5A4A44", "shirt": "#3C4668", "wears": "cardigan", "skin": "mid", "face": "right", "hold": "phone"}
BOARD = {"scale": 1.35, "rows": [{}, {}]}
THINGS = {
    "names": {"kind": "Form", "at": [-9, -9], "phone": [-13, 8], "name": "Name server", "opts": BOARD},
    "res": {"kind": "Form", "at": [-9, 0], "phone": [-3, 8], "name": "Resolver", "opts": BOARD},
    "laura": {"kind": "Person", "at": [0, 0], "phone": [-3, -2], "name": "Laura", "opts": LAURA},
    "old": {"kind": "Server", "at": [0, 9], "phone": [8, -2], "name": "Old server", "opts": {"units": 2}},
    "new": {"kind": "Server", "at": [9, 9], "phone": [8, -13], "name": "New server", "opts": {"units": 2}},
    "sam": {"kind": "Person", "at": [9, -9], "phone": [19, -13], "name": "Sam", "opts": person("Sam", hold="laptop")},
}
LINKS = {"ask": ["laura", "res", "both"], "up": ["res", "names", "both"], "old": ["laura", "old", "both"], "on": ["old", "new", "both"], "sam": ["sam", "new", "both"]}
SLOTS = {
    "names": {"wide": [-252, 88], "phone": [-70, -206]},
    "res": {"wide": [-126, 25], "phone": [70, -134]},
    "laura": {"wide": [0, -72], "phone": [-70, 79]},
    "old": {"wide": [126, 12], "phone": [84, 145]},
    "new": {"wide": [252, 75], "phone": [-70, 222]},
    "sam": {"wide": [0, 208], "phone": [84, 306]},
}


def note(addr, seconds=None, mark="ok"):
    rows = [{"label": addr, "mark": mark}]
    return {"rows": rows + ([{"label": seconds}] if seconds else [{}])}


OLDREC, NEWREC, SHORT = note(".20", "86400"), note(".80", "86400"), note(".80", "60")
EMPTY = {"rows": [{}, {}]}
STALE = lambda s: note(".20", s, "bad")


def beat(say, voice=None, mark=(), move=(), notes=(), dim=(), **sets):
    b = {"say": say}
    if voice:
        b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes], dim=list(dim))
    b["set"] = sets
    return b


def step(title, beats, rule, hide=(), off=(), **sets):
    """hide: things that are not there (their links go too). off: links that this step does not need."""
    gone = set(off) | {k for k, a in LINKS.items() if a[0] in hide or a[1] in hide}
    links, out = [i for i in LINKS if i not in gone], []
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": [t for t in THINGS if t not in hide], "set": sets, "links": {i: "hide" for i in gone}, "beats": out, "callout": list(rule)}


STEPS = [
    step("The order that nobody sees", [
        beat("Laura opens the shop on her phone, and she gets the old server.", None, ["laura"], [("old", "req"), ("old", "back", 1300, "back")], [("old", "203.0.113.20", "sand")]),
        beat("She pays for a book, and the old server writes order 3120 into its list.", "She pays for a book, and the old server writes order thirty-one twenty into its list.",
             ["old"], [("old", "msg")], [("old", "order 3120 is here", "danger")]),
        beat("Sam opens the same name in the office, and he gets the new server.", None, ["sam"], [("sam", "req"), ("sam", "back", 1300, "back")], [("new", "203.0.113.80", "mint")]),
        beat("On the new server, no order of Laura is in the list.", None, ["new"], [], [("new", "no order of Laura", "danger")]),
    ], ("warn", "The trap", "Your own test shows only what your own network gets."), off=["on", "ask", "up"], names=NEWREC, res=STALE("35400")),

    step("A name becomes an address", [
        beat("The phone of Laura asks the resolver for the address of the shop.", None, ["laura"], [("ask", "req")], [("laura", "where is the shop?", "sand")]),
        beat("Its cache is empty, so the resolver asks the name server of the shop.", None, ["res"], [("up", "req")], [("res", "nothing here", "sand")]),
        beat("The name server gives the record, and the resolver keeps a copy of it.", None, ["names"], [("up", "mine", 0, "back")], [("names", "the record", "violet"), ("res", "a copy in the cache", "mint")], res=OLDREC),
        beat("The phone gets the address, and only now it connects to the server.", None, ["laura"], [("ask", "mine", 0, "back"), ("old", "req", 1300)], [("laura", "now it has the address", "mint")]),
    ], ("insight", "Key idea", "The next phone gets its answer from the cache, and not from the name server."), off=["on", "sam"], names=OLDREC, res=EMPTY),

    step("How long the old address lives", [
        beat("At 19:00, Sam writes the new address into the record.", "At seven in the evening, Sam writes the new address into the record.", ["names"], [], [("names", "changed at 19:00", "mint")], names=NEWREC),
        beat("The resolver does not hear of it, because it asked at 18:00.", "The resolver does not hear of it, because it asked at six.", ["res"], [], [("res", "asked at 18:00", "sand")]),
        beat("At 08:10, it still has the old address, with 35,400 seconds left.", "At ten past eight, it still has the old address, with thirty-five thousand four hundred seconds left.",
             ["res"], [("ask", "req"), ("ask", "mine", 1300, "back")], [("res", "35,400 seconds left", "danger")], res=STALE("35400")),
        beat("At 18:00, the time is over, so the resolver asks again.", "At six in the evening, the time is over, so the resolver asks again.",
             ["res"], [("up", "req"), ("up", "mine", 1300, "back")], [("res", "the new address", "mint")], res=NEWREC),
    ], ("insight", "Key idea", "An old answer can live for one full time to live after the change."), off=["on", "sam", "old"], names=OLDREC, res=STALE("82800")),

    step("The port and the connection", [
        beat("The old server asks for a connection to the shop: do you listen?", None, ["old"], [("on", "req")], [("old", "do you listen?", "sand")]),
        beat("Port 443 says yes, because the shop listens there.", "Port four hundred and forty-three says yes, because the shop listens there.", ["new"], [("on", "req"), ("on", "back", 1300, "back")], [("new", "443: open", "mint")]),
        beat("Port 8080 has no program, so a refusal comes back at once.", "Port eighty eighty has no program, so a refusal comes back at once.", ["new"], [("on", "req"), ("on", "back", 700, "back")], [("new", "8080: refused", "danger")]),
        beat("Port 5432 is behind a firewall, so no answer comes at all.", "Port fifty-four thirty-two is behind a firewall, so no answer comes at all.", ["new"], [("on", "req")], [("new", "5432: no answer", "danger")]),
    ], ("insight", "Key idea", "Refused is a fast no. A timeout is silence."), off=["ask", "up", "old", "sam"], names=NEWREC, res=STALE("28800")),

    step("Find the step that fails", [
        beat("First test the name: which address comes, and how old is it?", None, ["res"], [("ask", "req"), ("ask", "mine", 1300, "back")], [("res", "1. the name", "violet")]),
        beat("Then test the port at this address: open, refused, or no answer?", None, ["old"], [("old", "req"), ("old", "back", 1300, "back")], [("old", "2. address and port", "violet")]),
        beat("Then ask for the page, and read which server gave it.", None, ["laura"], [("old", "req"), ("old", "back", 1300, "back")], [("laura", "3. the page", "violet")]),
        beat("For Laura all three work, but the address in the cache is old.", None, ["res"], [], [("res", "old, and no error", "danger")]),
    ], ("tip", "Do this", "Stop at the first test that fails. The error names the part."), off=["on", "sam"], names=NEWREC, res=STALE("28800")),

    step("A move with no lost order", [
        beat("Now the old server sends each request on to the new one.", None, ["old"], [("on", "msg")], [("old", "sends all on", "mint")]),
        beat("The phone of Laura still has the old address, but a new order arrives.", None, ["new"], [("old", "msg"), ("on", "msg", 1300)], [("new", "the order is here", "mint")]),
        beat("Sam writes the order of Laura into the new list by hand.", None, ["sam"], [("sam", "msg")], [("sam", "no second payment", "mint")]),
        beat("Before the next move, he makes the time to live short: 60 seconds.", "Before the next move, he makes the time to live short: sixty seconds.", ["names"], [], [("names", "60 seconds", "mint")], names=SHORT),
    ], ("tip", "Do this", "Set the short time, then wait until the old time ends. Move only after that."), names=NEWREC, res=STALE("27000")),

    step("When, dos and don’ts", [
        beat("With the short time, the cache of the resolver is never old for long.", None, ["res"], [("up", "req"), ("up", "mine", 1300, "back")], [("res", "60 seconds at most", "mint")]),
        beat("So the phone of Laura gets the new address, with no old answer between.", None, ["laura"], [("ask", "req"), ("ask", "mine", 1300, "back")], [("laura", "the new address", "mint")]),
        beat("When no request comes to the old server any more, Sam stops it.", None, ["old"], [], [("old", "no request: stop", "sand")], ["old"]),
        beat("If only the program changes, the address stays, and DNS stays too.", "If only the program changes, the address stays, and D N S stays too.", ["new"], [], [("new", "same address", "mint")], ["old"]),
    ], ("tip", "Do this", "Ask for the time to live of your own app today."), off=["on", "sam", "old"], names=SHORT, res=SHORT),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Laura with her phone is in the middle. The resolver with its cache and the name server with the record are at the left. "
           "The old server and the new server are at the right. Sam with his laptop is below.",
    "legend": [["a question", "req"], ["an address", "mine"], ["an order", "msg"], ["an answer", "back"]],
    "view": {"wide": [-325, -145, 650, 375], "phone": [-183, -224, 380, 548]},
    "slots": SLOTS,
    "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": a[2], "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    OUT.write_text(json.dumps(STAGE, ensure_ascii=False, indent=1) + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if [w for w in n if not 6 <= w <= 16] else "")
