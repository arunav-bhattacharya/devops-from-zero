"""The lesson diagram of d65, "Check what an AI assistant writes": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d65_stage.py      writes redo/content/stage/d65.stage.json (only the object `stage`)

The map, the same places in each step:
  left           Zoe, who asks, reads and decides
  middle         the file report.tf on her laptop
  right          the assistant (inner) and the list of checks (outer)
  below          the database in the middle, the report tool at the left, a stranger from the internet at the right.
                 A line to the database is an open door. No line: the door is closed

The hotel of the film is not in the diagram. The results come from redo/brief/runs/d65. Places: see d38_stage.py.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d65.stage.json"
POST = ["post", "pl", "pc", "pd"]
ALL = POST + ["zoe", "ai", "list", "tool", "world", "db"]
THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "report.tf", "opts": {"on": "laptop"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pc": {"kind": "LinkPoint", "at": [-2, 0], "phone": [-3, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "zoe": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Zoe", "opts": person("Zoe")},
    "ai": {"kind": "Person", "at": [-2, 10], "phone": [-3, 8], "name": "Assistant", "tag": "over", "opts": {"role": "bot", "face": "left"}},
    "list": {"kind": "Form", "at": [2, 13], "phone": [0, 10], "name": "Checks", "opts": {"scale": 1.35, "rows": [{}, {}, {}]}},
    "tool": {"kind": "Server", "at": [1, -12], "phone": [1, -10], "name": "Report tool", "opts": {"units": 2, "a": 48, "mat": "blue"}},
    "world": {"kind": "Person", "at": [12, -1], "phone": [10, -1], "name": "A stranger", "opts": {"role": "user", "face": "left", "hold": "laptop", "shirt": "#8A8F98"}},
    "db": {"kind": "Cylinder", "at": [12, -12], "phone": [10, -10], "name": "Database", "opts": {"rx": 26, "h": 26, "icon": "database"}},
}
LINKS = {"ask": ["zoe", "pl", "both"], "write": ["ai", "pc", "both"], "check": ["pd", "list", "both"], "good": ["tool", "db"], "open": ["world", "db"]}
SLOTS = {
    "zoe": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, 92], "phone": [0, 101]},
    "list": {"wide": [210, 20], "phone": [140, 27]},
    "tool": {"wide": [-160, 172], "phone": [-126, 175]},
    "world": {"wide": [160, 197], "phone": [126, 175]},
    "db": {"wide": [0, 236], "phone": [0, 208]},
}
R = lambda *a: {"rows": [{"label": x, **({"mark": m} if m else {})} for x, m in a]}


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
    step("One rule opens two ways", [
        beat("Zoe asks the assistant for a rule, so the report tool can reach the database.", None,
             ["zoe"], [("ask", "req")], [("zoe", "one rule", "sand")], off=["good", "open"]),
        beat("The assistant writes the file report.tf, with the source 0.0.0.0/0.", "The assistant writes the file report dot T F, with four zeros as the source.",
             ["ai"], [("write", "mine")], [("post", "source 0.0.0.0/0", "danger")], off=["good", "open"]),
        beat("The report tool gets in, and Zoe sees a full report.", None,
             ["tool"], [("good", "req")], [("tool", "it gets in", "mint")], off=["open"]),
        beat("But a stranger on the internet can use the same open door.", None,
             ["world"], [("open", "poison")], [("world", "each address", "danger")]),
    ], ("warn", "The trap", "A result that works does not show who else can come in."), off=["check"]),

    step("The model does not know the address", [
        beat("The question has a port, but it has no address of the report tool.", None,
             ["zoe"], [("ask", "req")], [("zoe", "no address", "danger")]),
        beat("Ten answers of small models came back, and none had the correct address.", None,
             ["ai"], [("write", "mine")], [("post", "0 of 10 correct", "danger")]),
        beat("Two of the ten opened the port for all addresses.", None,
             ["post"], [], [("post", "2 of 10: 0.0.0.0/0", "danger")]),
        beat("The model does not ask her, so she must look at the gap.", None,
             ["zoe"], [], [("zoe", "look at the gap", "mint")]),
    ], ("insight", "Key idea", "The model writes what is likely. So it fills a gap in your question with a guess."), off=["check", "good", "open"]),

    step("Form and scan are green", [
        beat("The check of the form reads the names and the values: valid.", None,
             ["list"], [("check", "req")], [("list", "form: valid", "mint")], list=R(("form", "ok"), ("scan", None), ("team", None))),
        beat("The scan compares the file with known faults: five passed, zero failed.", None,
             ["list"], [("check", "req")], [("list", "0 failed", "mint")], list=R(("form", "ok"), ("scan", "ok"), ("team", None))),
        beat("The scan knows the ports 22, 3389 and 80, but not 5432.", "The scan knows the ports twenty-two, thirty-three eighty-nine and eighty, but not the port of the database.",
             ["list"], [], [("list", "5432: no check", "danger")]),
        beat("So this rule still opens the database for a stranger.", None,
             ["world"], [("open", "poison")], [("world", "open for all", "danger")]),
    ], ("insight", "Key idea", "A check proves only the question that it asks."), off=["write"]),

    step("Her own rule stops the draft", [
        beat("Zoe writes a rule as code: port 5432 never opens for all addresses.", "Zoe writes a rule as code: the port of the database never opens for all addresses.",
             ["zoe"], [("ask", "req")], [("zoe", "a rule, as code", "sand")], list=R(("form", "ok"), ("scan", "ok"), ("team", None))),
        beat("The rule reads the plan as data, and it finds the open port.", None,
             ["list"], [("check", "req")], [("list", "DENY, exit 1", "danger")], list=R(("form", "ok"), ("scan", "ok"), ("team", "bad"))),
        beat("A pipeline stops here, so the door stays closed for the stranger.", None,
             ["world"], [], [("world", "the door is closed", "mint")], off=["open", "good"]),
    ], ("tip", "Do this", "Write one fact of your team as a check, and test it with a bad file."), off=["write"]),

    step("Better context, better draft", [
        beat("Zoe adds the address, the plan and the message of her rule.", None,
             ["zoe"], [("ask", "req")], [("zoe", "3 facts, 1 limit", "mint")]),
        beat("The second draft has the correct address, 203.0.113.25/32.", "The second draft has the correct address, for one computer only.",
             ["ai"], [("write", "mine")], [("post", "one address", "mint")]),
        beat("Now only one computer fits this source.", None,
             ["tool"], [], [("tool", "one computer", "mint")]),
        beat("All three checks are green, but her rule read two firewall rules.", None,
             ["list"], [("check", "req")], [("list", "2 rules read", "sand")], list=R(("form", "ok"), ("scan", "ok"), ("team", "ok"))),
    ], ("insight", "Key idea", "Context is all the text that the model reads for one answer."), off=["good", "open"]),

    step("A person sees the second door", [
        beat("Zoe reads the change, and she asks who can come in now.", None,
             ["zoe"], [("ask", "back", 0, "back")], [("zoe", "who gets in?", "sand")], list=R(("form", "ok"), ("scan", "ok"), ("team", "ok"))),
        beat("She finds a rule for port 22, and nobody asked for it.", "She finds a rule for port twenty-two, and nobody asked for it.",
             ["post"], [], [("post", "port 22: not wanted", "danger")]),
        beat("The third draft has one rule, and only the report tool gets in.", None,
             ["tool"], [("ask", "req"), ("good", "req", 1200)], [("post", "one rule, one address", "mint"), ("tool", "it gets in", "mint")]),
        beat("In the pipeline, the checks must be green before the merge.", None,
             ["list"], [("check", "req")], [("list", "required checks", "mint")]),
    ], ("tip", "Do this", "Ask what the change opens, and what nobody asked for."), off=["write", "open"]),

    step("When, dos and don’ts", [
        beat("For a small script on her own laptop, Zoe reads it and runs it.", None,
             ["zoe"], [("ask", "req")], [("zoe", "read it, run it", "mint")]),
        beat("For a server, a network or data, she uses the checks and a review.", None,
             ["list"], [("check", "req")], [("list", "and a review", "sand")], list=R(("form", "ok"), ("scan", "ok"), ("team", "ok"))),
        beat("Now the report tool gets in, and the stranger finds a closed door.", None,
             ["tool", "world"], [("good", "req")], [("tool", "one address", "mint"), ("world", "closed", "mint")]),
        beat("And no password goes into a question to the assistant.", None,
             ["ai"], [("ask", "req")], [("zoe", "no secrets", "mint")]),
    ], ("tip", "Do this", "Take one change of an assistant, and ask who else can use it now."), off=["open"]),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Zoe is at the left, and the file report.tf is in the middle. The assistant and the list of checks are at the right. "
           "Below, the report tool and a stranger stand at the two sides of the database.",
    "legend": [["a question or a check", "req"], ["a written file", "mine"], ["a stranger", "poison"]],
    "view": {"wide": [-275, -136, 550, 392], "phone": [-207, -170, 414, 400]},
    "slots": SLOTS, "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": a[2] if len(a) > 2 else "end", "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    OUT.write_text(json.dumps(STAGE, ensure_ascii=False, indent=1) + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if [w for w in n if not 6 <= w <= 16] else "")
