"""The lesson diagram of d05, "Pipes and small tools": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d05_stage.py      writes redo/content/stage/d05.stage.json (only the object `stage`); then run d05.py

The map is a square on one point, the same places in each step:
  left     Alice at her laptop: her screen gets the last output and the messages
  top      the file that goes in: access.log, or events.jsonl (in step 6: the web server)
  right    the first tool: awk, or jq (in step 1: the school, in step 4: a file for the output, in step 6: the attacker)
  bottom   the next tools: wc, or sort and uniq
  middle   her list on paper (in step 6: her script)
The way of the lines: file, first tool, next tools, Alice. The error output goes from the file directly to Alice.

The juice factory belongs to the film only. All numbers come from redo/brief/runs/d05. Places: see d20_stage.py.
"""
import json
import pathlib

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d05.stage.json"
ALICE = {"role": "engineer", "cut": "long", "hair": "#8A4B2E", "shirt": "#8E78A8", "face": "right", "hold": "laptop"}
THINGS = {
    "alice": {"kind": "Person", "at": [-7, -7], "phone": [-5, -5], "name": "Alice", "opts": ALICE},
    "log": {"kind": "Cabinet", "at": [-7, 7], "phone": [-5, 5], "name": "access.log", "tag": "over", "opts": {"open": 1}},
    "web": {"kind": "Server", "at": [-7, 7], "phone": [-5, 5], "name": "Web server", "tag": "over", "opts": {"units": 2}},
    "first": {"kind": "Funnel", "at": [7, 7], "phone": [5, 5], "name": "awk"},
    "bad": {"kind": "Person", "at": [7, 7], "phone": [5, 5], "name": "Attacker", "opts": {"role": "user", "cut": "short", "hair": "#2B2B2B", "shirt": "#5A5F68", "wears": "hoodie", "face": "left", "hold": "laptop"}},
    "school": {"kind": "Person", "at": [7, 7], "phone": [5, 5], "name": "A school", "opts": {"role": "teacher", "cut": "bob", "hair": "#6B4A32", "shirt": "#5E8C7A", "face": "left"}},
    "count": {"kind": "Form", "at": [7, -7], "phone": [5, -5], "name": "sort and uniq", "opts": {"scale": 1.35, "rows": [{"label": "sort", "mark": "ok"}, {"label": "uniq", "mark": "ok"}]}},
    "file": {"kind": "Form", "at": [7, 7], "phone": [5, 5], "name": "top10.txt", "opts": {"rows": [{}, {}, {}]}},
    "paper": {"kind": "Form", "at": [0, 0], "phone": [0, 0], "name": "Her list", "opts": {"rows": [{}, {}, {}]}},
}
LINKS = {"say": ["log", "alice"], "read": ["log", "first"], "pipe": ["first", "count"], "out": ["count", "alice"], "save": ["count", "file"], "keep": ["log", "file"], "rule": ["alice", "web"], "try": ["bad", "web"]}
SLOTS = {
    "alice": {"wide": [-196, 86], "phone": [-140, 86]},
    "top": {"wide": [0, -160], "phone": [0, -140]},
    "right": {"wide": [196, 78], "phone": [140, 76]},
    "count": {"wide": [0, 206], "phone": [0, 178]},
    "mid": {"wide": [0, 86], "phone": [0, 86]},
}


def beat(say, voice=None, mark=(), move=(), notes=(), dim=(), off=(), add=(), **sets):
    return {"say": say, "voice": voice, "mark": list(mark), "move": [list(m) for m in move], "notes": [list(n) for n in notes],
            "dim": list(dim), "add": list(add), "set": sets, "off": list(off)}


def step(title, show, links, beats, rule, **sets):
    out = []
    for b in beats:
        used, off = {m[0] for m in b["move"]}, b.pop("off")
        b["links"] = {i: "hide" if i in off else "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": show, "set": sets, "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


def tools(*rows):
    return {"rows": [{"label": r.strip("!"), "mark": "bad" if r.endswith("!") else "ok"} for r in rows]}


WC = {"name": "wc", "rows": [{"label": "wc", "mark": "ok"}]}
WAY = ["alice", "log", "first", "count"]
FLOW = ["read", "pipe", "out"]
STEPS = [
    step("One address in two places", ["alice", "log", "paper", "school"], ["say"], [
        beat("The log of the shop has 1,900 lines with an error.", "The log of the shop has nineteen hundred lines with an error.",
             ["log"], [], [("top", "1,900 errors", "sand")]),
        beat("Alice copies them, and counts each address by hand on her list.", None,
             ["alice"], [("say", "mine")], [("alice", "a full morning", "sand")]),
        beat("The attacker stands in two places in the list, each time with 206.", "The attacker stands in two places in the list, each time with two hundred and six.",
             ["paper"], [], [("mid", "206 and 206", "danger")], paper={"rows": [{"mark": "bad"}, {}, {"mark": "bad"}]}),
        beat("So the school is at the top with 238, and she blocks the wrong address.", "So the school is at the top with two hundred and thirty-eight, and she blocks the wrong address.",
             ["school"], [], [("mid", "school: 238", "danger"), ("right", "cannot order", "danger")]),
    ], ("warn", "The trap", "A wrong total looks like a right total.")),

    step("Lines go from tool to tool", WAY, FLOW, [
        beat("The tool awk reads the log and looks at the status in each line.", None,
             ["first"], [("read", "mine")], [("top", "12,400 lines", "sand")]),
        beat("It lets only the addresses with an error through.", None,
             ["first"], [], [("right", "400 or more", "violet")]),
        beat("The pipe carries these addresses to the next tool, wc.", "The pipe carries these addresses to the next tool, the W C command.",
             ["count"], [("pipe", "mine")], [("count", "1,900 lines come in", "sand")]),
        beat("Only the last output comes to the screen of Alice: one number.", None,
             ["alice"], [("out", "mine")], [("alice", "1900", "mint")]),
    ], ("insight", "Key idea", "A pipe gives the output of one tool to the next tool."), count=WC),

    step("First sort, then count", WAY, FLOW, [
        beat("Without sort, uniq compares each line only with the line before it.", "Without sort, unique compares each line only with the line before it.",
             ["count"], [("pipe", "mine")], [("count", "sort is missing", "danger")], count=tools("uniq!")),
        beat("So the attacker comes out two times, as on the list of Alice.", None,
             ["alice"], [("out", "mine")], [("alice", "206 and 206", "danger")]),
        beat("With sort in front, equal addresses stand together, and the count is right.", None,
             ["count"], [("pipe", "mine")], [("count", "equal lines together", "mint"), ("alice", "counts again", "sand")], count=tools("sort", "uniq")),
        beat("A second sort puts the largest number first, and head keeps ten lines.", None,
             ["alice"], [("out", "mine")], [("count", "159 lines, then 10", "sand"), ("alice", "attacker: 412", "mint")], count=tools("sort", "uniq", "sort", "head")),
    ], ("tip", "Do this", "Write sort in front of uniq, each time.")),

    step("Two ways out", ["alice", "log", "count", "file"], ["say", "save", "keep"], [
        beat("With the sign >, the ten lines go into a file, not to the screen.", "With the sign greater than, the ten lines go into a file, not to the screen.",
             ["file"], [("save", "mine")], [("right", "ten lines", "mint"), ("alice", "an empty screen", "sand")], off=["say", "keep"]),
        beat("Then Alice adds the log of the day before, but she cannot read it.", None,
             ["log"], [], [("top", "permission denied", "danger")], off=["say", "keep"], log={"open": 0, "name": "access.log.1"}),
        beat("The message goes directly to her screen, and no tool counts it.", None,
             ["alice"], [("say", "msg")], [("alice", "a message", "danger")], off=["keep"]),
        beat("With 2>, the message goes into a file, and she reads it later.", "With a two and the sign greater than, the message goes into a file, and she reads it later.",
             ["file"], [("keep", "msg")], [("right", "one message", "sand"), ("alice", "a clean screen", "mint")], off=["say", "save"], file={"name": "problems.txt", "rows": [{"mark": "bad"}]}),
    ], ("insight", "Key idea", "The result goes through the pipe. A message does not."), count={"name": "awk, sort, uniq, head", **tools("awk", "sort", "uniq", "head")}),

    step("Values with names", WAY, FLOW, [
        beat("The events of the shop are JSON: each value has a name.", None,
             ["log"], [("read", "mine")], [("top", "address, customer", "sand")]),
        beat("The tool jq keeps the events of one address, and takes the customer out.", "The tool J Q keeps the events of one address, and takes the customer out.",
             ["first"], [("pipe", "mine")], [("right", "select, .customer", "violet")]),
        beat("Behind the address of the school are 200 customers.", "Behind the address of the school are two hundred customers.",
             ["alice"], [("out", "mine")], [("alice", "school: 200", "mint")]),
        beat("Behind the address of the attacker is not one customer.", None,
             ["alice"], [("out", "mine")], [("alice", "attacker: 0", "danger")]),
    ], ("insight", "Key idea", "awk finds a value by its place. jq finds it by its name."),
        log={"name": "events.jsonl"}, first={"name": "jq"}, count={"name": "sort, uniq, wc", **tools("sort", "uniq", "wc")}),

    step("Block the correct address", ["alice", "web", "bad"], ["rule", "try"], [
        beat("Alice blocks the address in nginx, the web server that takes each request first.", None,
             ["alice"], [("rule", "req")], [("alice", "deny 203.0.113.66", "violet")]),
        beat("After a reload, the server refuses each request from this address.", None,
             ["web"], [("try", "msg")], [("top", "status 403", "mint"), ("right", "gets no page", "danger")]),
        beat("Then she saves her line in a small script for the full team.", None,
             ["paper"], [], [("mid", "one line, saved", "mint")], add=["paper"], paper={"name": "top-errors.sh", "rows": [{}, {}]}),
    ], ("warn", "The limit", "An attacker can come back with a different address."), paper={"name": "top-errors.sh", "rows": [{}, {}]}),

    step("When, dos and don’ts", WAY, FLOW, [
        beat("For twenty lines, Alice opens the file and reads it with her eyes.", None,
             ["alice"], [], [("top", "20 lines", "sand")], ("first", "count"), off=FLOW),
        beat("For 12,400 lines, she adds one tool at a time and looks at its output.", "For twelve thousand four hundred lines, she adds one tool at a time and looks at its output.",
             ["first"], [("read", "mine"), ("pipe", "mine", 1500)], [("top", "12,400 lines", "sand")]),
        beat("The ten addresses come in less than one second, with the attacker at the top.", None,
             ["alice"], [("out", "mine")], [("alice", "attacker: 412", "mint")]),
    ], ("tip", "Do this", "Ask one log a question that begins with “how many”."), count=tools("sort", "uniq", "sort", "head")),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Alice with her laptop is at the left. The log is at the top, the tool awk is at the right, "
           "and the tools sort and uniq are at the bottom. A list on paper is in the middle.",
    "legend": [["lines", "mine"], ["a message or a request", "msg"], ["a change", "req"]],
    "view": {"wide": [-275, -180, 550, 410], "phone": [-207, -160, 414, 362]},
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
