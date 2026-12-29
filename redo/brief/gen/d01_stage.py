"""The lesson diagram of d01, "What DevOps is": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d01_stage.py      writes redo/content/stage/d01.stage.json (only the object `stage`)

The map, the same places in each step:
  left           Olivia, who writes the changes
  middle         the place between the code and the customers: the hatch in the wall (parts 1, 2 and 6), then the pipeline
  right, above   the person of the operations team
  right, below   production, and beside it the customers
  left, below    the tests; in part 5 the list of deployments

The relay race of the film is not in the diagram. The numbers are those of the page. Places: see d38_stage.py.
"""
import json
import pathlib

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d01.stage.json"

OLIVIA = {"role": "engineer", "cut": "bob", "hair": "#A5572E", "shirt": "#3F6570", "wears": "cardigan", "skin": "light", "face": "right", "hold": "laptop"}
OPS = {"role": "engineer", "cut": "short", "hair": "#3B3B40", "shirt": "#A98B6B", "wears": "shirt", "skin": "tan", "face": "left", "hold": "none"}

THINGS = {
    "hatch": {"kind": "WallHatch", "at": [0, 0], "phone": [0, 0], "name": "Closed hatch", "opts": {"items": 0, "shut": True}},
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "Pipeline", "opts": {"on": "api"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "olivia": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Olivia", "opts": OLIVIA},
    "ops": {"kind": "Person", "at": [2, 13], "phone": [0, 10], "name": "Operations", "opts": OPS},
    "tests": {"kind": "Form", "at": [1, -9], "phone": [1, -10], "name": "Tests", "opts": {"scale": 1.35, "rows": [{}, {}]}},
    "list": {"kind": "Ledger", "at": [1, -9], "phone": [1, -10], "name": "Deployments", "opts": {"rows": 0}},
    "prod": {"kind": "Server", "at": [10, -1], "phone": [12, -1], "name": "Production", "opts": {"units": 2, "a": 56}},
    "crowd": {"kind": "Crowd", "at": [18, -1], "phone": [12, -11], "name": "Customers", "opts": {"people": 5}},
}
LINKS = {"olivia": ["olivia", "pl", "both"], "ops": ["pd", "ops", "both"], "tests": ["p1", "tests", "both"], "list": ["p1", "list"], "prod": ["p2", "prod", "both"], "crowd": ["prod", "crowd", "both"]}
SLOTS = {
    "olivia": {"wide": [-210, 20], "phone": [-140, 27]},
    "ops": {"wide": [210, 20], "phone": [140, 27]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "tests": {"wide": [-112, 166], "phone": [-126, 175]},
    "prod": {"wide": [126, 172], "phone": [138, 182]},
}


def rows(alone=None, wrap=None):
    """The two tests of the price: the book alone, and the book with gift wrap. Each one is None, ok or bad."""
    return {"rows": [{"label": t, **({"mark": m} if m else {})} for t, m in (("book", alone), ("wrap", wrap))]}


def beat(say, voice=None, mark=(), move=(), notes=(), **sets):
    b = {"say": say}
    if voice:
        b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes])
    b["set"] = sets
    return b


def step(title, mid, extra, beats, rule, **sets):
    """mid: hatch or post, the thing in the middle. extra: tests, list or None, the thing below at the left."""
    links, out = ["olivia", "ops", "prod", "crowd"] + ([extra] if extra else []), []
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    show = [mid, "pl", "pd", "p1", "p2", "olivia", "ops", "prod", "crowd"] + ([extra] if extra else [])
    return {"title": title, "show": show, "set": sets, "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


STEPS = [
    step("The fix that waits", "hatch", None, [
        beat("On Monday at 11:00, the price fix of Olivia is complete after 2 hours.", "On Monday at eleven, the price fix of Olivia is complete after two hours.",
             ["olivia"], [("olivia", "req")], [("olivia", "2 hours of work", "mint")], hatch={"items": 1}),
        beat("The hatch, a small door to the other team, is closed. The fix waits 455 hours.", "The hatch, a small door to the other team, is closed. The fix waits four hundred and fifty-five hours.",
             ["hatch"], [], [("post", "waits 455 h", "danger")], hatch={"items": 6}),
        beat("Until then, 900 customers pay 5 euros too much.", "Until then, nine hundred customers pay five euros too much.",
             ["crowd"], [("crowd", "req", 0, "back")], [("prod", "the old price", "danger")]),
        beat("On the fourth Saturday, the operations team needs 1 hour, and the price is correct.", "On the fourth Saturday, the operations team needs one hour, and the price is correct.",
             ["ops"], [("ops", "msg", 0, "back"), ("prod", "req", 1100)], [("ops", "1 hour of work", "mint"), ("prod", "correct price", "mint"), ("post", "open today", "mint")],
             hatch={"items": 0, "shut": False, "name": "Open hatch"}),
    ], ("insight", "Key idea", "The work is 3 hours of 458. The rest is a queue.")),

    step("One team, no wall", "hatch", None, [
        beat("In the old way, 40 changes wait together for one large release.", "In the old way, forty changes wait together for one large release.",
             ["hatch"], [("olivia", "req")], [("post", "40 changes", "danger")]),
        beat("When production fails after that, nobody knows which change is the bad one.", None,
             ["prod"], [("prod", "req")], [("prod", "it fails: which one?", "danger")]),
        beat("Now one team writes the changes and runs production, so the hatch stays open.", None,
             ["olivia", "ops"], [], [("olivia", "one team", "mint"), ("ops", "one team", "mint"), ("post", "no pile", "mint"), ("prod", "run by one team", "mint")], hatch={"items": 0, "shut": False, "name": "Open hatch"}),
        beat("Each release has one change, so a failure has one possible cause.", None,
             ["prod"], [("olivia", "req"), ("prod", "req", 1100)], [("prod", "one possible cause", "mint")], hatch={"items": 1}),
    ], ("insight", "Key idea", "The people who write a change also run it."),
        hatch={"items": 6}),

    step("The pipeline", "post", "tests", [
        beat("On Friday at 9:00, Olivia sends a new price fix into the pipeline.", "On Friday at nine, Olivia sends a new price fix into the pipeline.",
             ["olivia"], [("olivia", "req")], [("olivia", "sent at 9:00", "sand")]),
        beat("A machine runs two tests, and the test with gift wrap fails.", None,
             ["tests"], [("tests", "msg"), ("tests", "back", 1100, "back")], [("tests", "20, not 25", "danger")], tests=rows("ok", "bad")),
        beat("Olivia repairs the line, and now the two tests are green.", None,
             ["tests"], [("olivia", "req"), ("tests", "msg", 900), ("tests", "back", 1800, "back")], [("tests", "20 and 25", "mint")], tests=rows("ok", "ok")),
        beat("At 11:00, the new version runs in production, and the price is correct.", "At eleven, the new version runs in production, and the price is correct.",
             ["prod"], [("prod", "req"), ("crowd", "back", 1300)], [("prod", "live at 11:00", "mint")]),
    ], ("tip", "Do this", "Give a step to a machine when it is the same each time."),
        tests=rows()),

    step("The full path in one picture", "post", "tests", [
        beat("Make: Olivia writes the code as text, and the machine makes a program and tests it.", None,
             ["olivia", "tests"], [("olivia", "req"), ("tests", "msg", 1100)], [("olivia", "code", "sand"), ("tests", "build and test", "sand")]),
        beat("Deliver: the pipeline packs the shop. Olivia says yes, and the pipeline deploys it.", None,
             ["post"], [("prod", "req")], [("post", "pack and deploy", "violet")]),
        beat("Run: the customers use the shop, and the team looks at its numbers.", None,
             ["prod"], [("crowd", "req", 0, "back"), ("prod", "back", 1200, "back")], [("prod", "run and observe", "mint")]),
        beat("What the team learns goes back to Olivia, and the next change starts.", None,
             ["olivia"], [("olivia", "back", 0, "back")], [("olivia", "feedback", "mint")]),
    ], ("insight", "Key idea", "The way is a loop, because feedback starts the next change."),
        tests=rows("ok", "ok")),

    step("Five numbers", "post", "list", [
        beat("The pipeline writes one line for each deployment, and in 5 days it writes 10.", "The pipeline writes one line for each deployment, and in five days it writes ten.",
             ["list"], [("list", "msg")], [("tests", "2 each day", "violet")], list={"rows": 10}),
        beat("From the sent change to production, the middle value is 4.5 hours.", "From the sent change to production, the middle value is four and a half hours.",
             ["olivia", "prod"], [("olivia", "req"), ("prod", "req", 1100)], [("post", "4.5 hours", "violet")]),
        beat("Two of 10 deployments fail, and the shop is good again after 60 minutes.", "Two of ten deployments fail, and the shop is good again after sixty minutes.",
             ["prod"], [("prod", "back", 0, "back")], [("prod", "20% fail, 60 min", "danger")]),
        beat("One of 10 is a repair that nobody planned, so the rework rate is 10 percent.", "One of ten is a repair that nobody planned, so the rework rate is ten percent.",
             ["ops"], [("ops", "msg", 0, "back"), ("prod", "req", 1100)], [("ops", "10% rework", "sand")]),
    ], ("insight", "Key idea", "Three numbers show the flow, and two show the harm."),
        list={"rows": 0}),

    step("What to change first", "hatch", "tests", [
        beat("Olivia makes the test two times as fast, and it now ends at 10:45.", "Olivia makes the test two times as fast, and it now ends at a quarter to eleven.",
             ["tests"], [("tests", "msg"), ("tests", "back", 1000, "back")], [("tests", "15 minutes faster", "mint")]),
        beat("But the hatch opens on the same Saturday, so the customers win nothing.", None,
             ["hatch"], [("olivia", "req")], [("post", "still 19 days", "danger")]),
        beat("With a release each Saturday, the full way needs 5 days, not 19.", "With a release each Saturday, the full way needs five days, not nineteen.",
             ["hatch"], [("prod", "req")], [("post", "14 days faster", "mint")], hatch={"items": 0, "shut": False, "name": "Open hatch"}),
        beat("After that, Olivia measures again and looks for the next long wait.", None,
             ["olivia"], [("olivia", "back", 0, "back")], [("olivia", "measure again", "sand")]),
    ], ("tip", "Do this", "Find the longest wait, take it away, and measure again."),
        hatch={"items": 6}, tests=rows("ok", "ok")),

    step("Dos and don’ts", "post", "tests", [
        beat("For a small app of one person, a test and one script are enough.", None,
             ["olivia", "tests"], [("olivia", "req"), ("tests", "msg", 1100)], [("olivia", "alone: small", "sand")]),
        beat("With customers who need the app, one team and one pipeline pay for their work.", None,
             ["post"], [("prod", "req"), ("crowd", "back", 1200)], [("post", "one for all changes", "mint")]),
        beat("Look at production after each deployment, because a test does not know everything.", None,
             ["prod"], [("prod", "back", 0, "back")], [("prod", "look at graphs", "mint")]),
        beat("When a version is bad, the team puts the old one back.", None,
             ["ops"], [("ops", "msg", 0, "back"), ("prod", "msg", 1100)], [("prod", "rollback", "sand")]),
    ], ("warn", "The trap", "A new tool or a new job title does not take the wall away."),
        tests=rows("ok", "ok")),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Olivia is at the left, and the operations person is at the right. Between them stands a wall with a hatch, "
           "and later the pipeline. Below are the tests or the list of deployments, then production with its customers.",
    "legend": [["a change", "req"], ["an order", "msg"], ["an answer", "back"]],
    "view": {"wide": [-270, -136, 580, 366], "phone": [-190, -160, 414, 398]},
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
