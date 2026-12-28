"""The lesson diagram of d04, "Search in log files": the map of the page in six steps, one for each part.

    python3 redo/brief/gen/d04_stage.py      writes redo/content/stage/d04.stage.json (only the object `stage`)

The map, the same places in each step:
  left           Max, who sends a question (a command) and gets lines back
  middle         payments.log, the large book. The red line in it is the line with the reason
  right          the answer of grep (inner) and the bank (outer; on a phone it is at the bottom)
  below          the drawers with the other logs (an open drawer: find looks there) and the payment service, which writes the log

The beach of the film is not in the diagram. All numbers come from redo/brief/runs/d04. Places: see d38_stage.py.
"""
import json
import pathlib

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d04.stage.json"

MAX = {"role": "engineer", "cut": "short", "beard": True, "hair": "#241D1B", "shirt": "#6484B4", "wears": "jumper", "skin": "deep", "face": "right", "hold": "laptop"}
ALL = ["log", "pl", "pc", "p1", "p2", "max", "answer", "bank", "other", "service"]
LINK = ["max", "answer", "bank", "other", "service"]

THINGS = {
    "log": {"kind": "LogStand", "at": [0, 0], "phone": [0, 0], "name": "payments.log", "opts": {"lines": 8, "red": 7}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pc": {"kind": "LinkPoint", "at": [-2, 0], "phone": [-3, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "max": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Max", "opts": MAX},
    "answer": {"kind": "Receipt", "at": [-2, 10], "phone": [-3, 9], "name": "Answer", "tag": "over", "opts": {"lines": 3}},
    "other": {"kind": "Cabinet", "at": [1, -11], "phone": [1, -10], "name": "Other logs"},
    "service": {"kind": "Server", "at": [11, -1], "phone": [10, -1], "name": "Payment service", "tag": "over", "opts": {"units": 2, "a": 52, "mat": "blue"}},
    "bank": {"kind": "Vault", "at": [11, 7], "phone": [10, -13], "name": "Bank"},
}
LINKS = {
    "max": ["max", "pl", "both"], "answer": ["pc", "answer"], "other": ["p1", "other", "both"], "service": ["service", "p2"], "bank": ["service", "bank", "both"],
}
SLOTS = {
    "max": {"wide": [-210, 20], "phone": [-140, 27]},
    "log": {"wide": [0, 78], "phone": [0, 78]},
    "other": {"wide": [-140, 194], "phone": [-126, 190]},
    "service": {"wide": [140, 150], "phone": [126, 148]},
    "bank": {"wide": [252, 120], "phone": [-42, 262]},
}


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
    step("One line of 48,000", [
        beat("The payment service writes each event into its log.", None,
             ["service"], [("service", "write"), ("service", "write", 1200)], [("log", "48,000 lines", "sand")]),
        beat("At ten in the evening, the bank refuses the login of the service.", None,
             ["bank"], [("bank", "req"), ("bank", "kill", 1200, "back")], [("bank", "key expired", "danger")]),
        beat("The service writes one warning, and then only normal lines.", None,
             ["log"], [("service", "write"), ("service", "write", 1400)], [("service", "all payments stopped", "danger"), ("log", "1 warning", "danger")], log={"red": 7}),
        beat("Max reads screen after screen for two hours, and he does not see it.", None,
             ["max"], [("max", "back", 0, "back"), ("max", "back", 1200, "back")], [("max", "960 screens", "danger")]),
    ], ("warn", "The trap", "A log can have the reason, and nothing in it looks like an error."),
        log={"red": 0}),

    step("What is in a log", [
        beat("Max asks find which logs changed in the last three hours.", None,
             ["other"], [("max", "req"), ("other", "req", 1200)], [("max", "find", "violet")], other={"open": 1}),
        beat("The other logs are old, so he leaves most of them closed.", None,
             ["other"], [("other", "back")], [("other", "9 hours old", "sand")], other={"open": 0}),
        beat("The payment log is new, and wc counts its 48,000 lines.", "The payment log is new, and W C counts its forty-eight thousand lines.",
             ["log"], [("max", "req"), ("max", "back", 1300, "back")], [("max", "wc -l", "violet"), ("log", "48,000 lines", "sand")]),
        beat("With less, he looks at one screen and learns the form of a line.", None,
             ["max", "log"], [("max", "back", 0, "back")], [("max", "less", "violet"), ("log", "time, level, text", "mint")]),
    ], ("tip", "Do this", "Learn three facts first: which file, how large, and the form of a line.")),

    step("Ask with grep", [
        beat("Max sends grep through the log with the word error.", None,
             ["max"], [("max", "req")], [("max", "grep -c -i error", "violet")]),
        beat("The answer is 0, because no line has this word.", "The answer is zero, because no line has this word.",
             ["answer"], [("answer", "empty")], [("log", "no line fits", "danger")], answer={"total": "0", "lines": 1}),
        beat("Then he asks for a value that he knows: order 5521.", "Then he asks for a value that he knows: the order fifty-five twenty-one.",
             ["max"], [("max", "req")], [("max", "order=5521", "violet"), ("log", "48,000 lines", "sand")]),
        beat("Three lines come, and they say: payments stopped.", None,
             ["answer"], [("answer", "mine"), ("answer", "mine", 700), ("answer", "mine", 1400)], [("log", "3 lines fit", "mint")], answer={"total": "3", "lines": 3}),
    ], ("insight", "Key idea", "Start with a value that you know. Its lines give you the next question.")),

    step("Describe a shape", [
        beat("Max does not know the exact text, so he writes one pattern for three words.", None,
             ["max"], [("max", "req")], [("max", "refused, expired, timeout", "violet")]),
        beat("Without the option E, grep looks for the vertical line itself and finds nothing.", None,
             ["answer"], [("answer", "empty")], [("log", "no line fits", "danger")], answer={"total": "0", "lines": 1}),
        beat("With the option E, the line means or, and 3 lines come.", "With the option E, the line means or, and three lines come.",
             ["answer"], [("max", "req"), ("answer", "mine", 1200), ("answer", "mine", 1900), ("answer", "mine", 2600)], [("max", "grep -n -E", "violet"), ("log", "3 lines fit", "mint")], answer={"total": "3", "lines": 3}),
        beat("The third one has the number 44612, and it has the reason.", "The third one is line forty-four thousand six hundred and twelve, and it has the reason.",
             ["log"], [], [("log", "44612: key expired", "mint")]),
    ], ("warn", "The trap", "An empty answer can also mean that the pattern is wrong.")),

    step("The line and its neighbours", [
        beat("The lines around it show the last good payment, two seconds before.", None,
             ["log"], [("max", "req"), ("max", "back", 1200, "back")], [("max", "grep -C 2", "violet"), ("log", "22:00:01 paid", "mint")]),
        beat("Max gets a new key, and the service starts again.", None,
             ["service"], [], [("service", "new key", "mint")]),
        beat("Now the bank says yes, and the service writes new lines.", None,
             ["bank"], [("bank", "req"), ("bank", "back", 1100, "back"), ("service", "write", 2100)], [("bank", "login ok", "mint")]),
        beat("With tail, Max sees each new line, and order 5521 is paid.", "With tail, Max sees each new line, and the order fifty-five twenty-one is paid.",
             ["max"], [("service", "write"), ("max", "back", 900, "back")], [("max", "tail -f", "violet"), ("log", "order=5521 paid", "mint")]),
    ], ("tip", "Do this", "After a repair, let new lines of the log prove it.")),

    step("When, dos and don’ts", [
        beat("For a short log, less and your eyes are enough.", None,
             ["other"], [("max", "req"), ("other", "back", 1000)], [("max", "less", "violet"), ("other", "1 line", "sand")], other={"open": 1}),
        beat("For one large log on one server, ask grep.", None,
             ["log"], [("max", "req"), ("answer", "mine", 1200)], [("max", "grep", "violet"), ("log", "48,000 lines", "sand")], other={"open": 0}, answer={"total": "3", "lines": 3}),
        beat("When you have many servers, send all logs to one place.", None,
             ["service"], [("service", "write")], [("service", "many servers", "sand")]),
        beat("And test an empty answer with a word that is surely there.", None,
             ["answer"], [("max", "req"), ("answer", "empty", 1200)], [("max", "grep -c INFO", "violet"), ("log", "0 is no proof", "danger")], answer={"total": "0", "lines": 1}),
    ], ("tip", "Do this", "Count the lines of one log of your app. Then ask it one question.")),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Max is at the left, and the log of the payments is a large open book in the middle. The answer of grep and the bank "
           "are at the right. The other logs and the payment service are below.",
    "legend": [["a command", "req"], ["lines to read", "back"], ["a line that fits", "mine"], ["a new line in the log", "write"], ["refused", "kill"], ["an empty answer", "empty"]],
    "view": {"wide": [-290, -136, 610, 348], "phone": [-207, -170, 414, 452]},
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
