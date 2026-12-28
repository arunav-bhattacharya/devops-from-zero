"""The lesson diagram of d15, "A script that tells the truth": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d15_stage.py      writes redo/content/stage/d15.stage.json (only the object `stage`)

The map, the same places in each step:
  left           Helen, who starts the script and gets its messages (standard error)
  middle         the script logsum.py: on her laptop, and in part 6 on GitHub
  right          the report (inner, standard output) and the pipeline (outer, it gets only the exit code)
  below          two folders: logs and shop. An open drawer means: the log is in this folder

The clerk of the film is not in the diagram. All numbers come from redo/brief/runs/d15. Places: see d38_stage.py.
"""
import json
import pathlib

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d15.stage.json"

HELEN = {"role": "engineer", "cut": "bob", "hair": "#C3C6CB", "shirt": "#7C93A3", "wears": "cardigan", "glasses": True, "skin": "light", "face": "right", "hold": "none"}
POST = ["post", "pl", "pc", "pd", "p1", "p2"]
ALL = POST + ["helen", "report", "pipe", "logs", "shop"]
LINK = ["helen", "report", "pipe", "logs", "shop"]

THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "logsum.py", "opts": {"on": "laptop"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pc": {"kind": "LinkPoint", "at": [-2, 0], "phone": [-3, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "helen": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Helen", "opts": HELEN},
    "report": {"kind": "Receipt", "at": [-2, 10], "phone": [-3, 8], "name": "Report", "tag": "over", "opts": {"lines": 3}},
    "pipe": {"kind": "Form", "at": [2, 13], "phone": [0, 10], "name": "Pipeline", "opts": {"scale": 1.35, "rows": [{}, {}]}},
    "logs": {"kind": "Cabinet", "at": [1, -11], "phone": [1, -10], "name": "Folder logs"},
    "shop": {"kind": "Cabinet", "at": [11, -1], "phone": [10, -1], "name": "Folder shop"},
}
LINKS = {
    "helen": ["helen", "pl", "both"], "report": ["pc", "report"], "pipe": ["pd", "pipe"], "logs": ["p1", "logs", "both"], "shop": ["p2", "shop", "both"],
}
SLOTS = {
    "helen": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "pipe": {"wide": [210, 20], "phone": [140, 27]},
    "logs": {"wide": [-140, 194], "phone": [-126, 190]},
    "shop": {"wide": [140, 194], "phone": [126, 190]},
}


def run(code, ok):
    """The pipeline as a list with two rows: the start, and the step with the exit code."""
    return {"rows": [{"label": "start", "mark": "ok"}, {"label": f"exit {code}", "mark": "ok" if ok else "bad"}]}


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
    step("Green, and wrong", [
        beat("A teammate moves the log of the shop from the folder logs to the folder shop.", None,
             ["shop"], [], [("shop", "the log is here now", "sand")], logs={"open": 0}, shop={"open": 1}),
        beat("Each morning, the script looks in the folder logs and finds no file.", None,
             ["logs"], [("logs", "back", 0)], [("logs", "no such file", "danger")]),
        beat("It hides this error, and it writes a report with zero server errors.", None,
             ["report"], [("report", "mine")], [("post", "it says zero", "danger")], report={"total": "0"}),
        beat("The pipeline gets the exit code 0, so it is green for two weeks.", "The pipeline gets the exit code zero, so it is green for two weeks.",
             ["pipe"], [("pipe", "write")], [("pipe", "0, but wrong", "danger")], pipe=run(0, True)),
    ], ("warn", "The trap", "A script that hides its error looks the same as a script that works."),
        logs={"open": 1}),

    step("What an exit code is", [
        beat("Helen starts the script by hand, and the report shows the same zero.", None,
             ["helen"], [("helen", "req"), ("report", "mine", 1200)], [("post", "it says zero", "danger")], report={"total": "0"}),
        beat("When the script ends, it gives back one number: the exit code.", None,
             ["post"], [("pipe", "write")], [("post", "exit code 0", "violet")]),
        beat("The pipeline reads only this number, and it does not read the report.", None,
             ["pipe"], [], [("pipe", "reads one number", "sand")], pipe=run(0, True)),
        beat("Zero makes the step green, and each other number makes it red.", None,
             ["pipe"], [], [("pipe", "0 green, 2 red", "sand")], pipe={"rows": [{"label": "exit 0", "mark": "ok"}, {"label": "exit 2", "mark": "bad"}]}),
    ], ("insight", "Key idea", "The exit code is the only thing that a pipeline reads."),
        shop={"open": 1}),

    step("Errors by name", [
        beat("Helen removes the lines that hid the error, and starts the script again.", None,
             ["helen"], [("helen", "req")], [("post", "no try, no pass", "sand")]),
        beat("The script finds no file, and an exception stops it with 1.", "The script finds no file, and an exception stops it with one.",
             ["logs"], [("logs", "back", 0), ("pipe", "write", 1300)], [("logs", "no such file", "danger"), ("post", "exit code 1", "danger")], pipe=run(1, False)),
        beat("Then she catches this one error by its name.", None,
             ["post"], [], [("post", "only this one", "violet")]),
        beat("Now the script sends her one clear message, and it ends with 2.", "Now the script sends her one clear message, and it ends with two.",
             ["helen", "pipe"], [("helen", "msg", 0, "back"), ("pipe", "write", 1300)], [("helen", "no such file", "sand"), ("post", "exit code 2", "mint")], pipe=run(2, False)),
    ], ("tip", "Do this", "Catch the errors that you expect. Let each other error stop the script."),
        shop={"open": 1}),

    step("Two ways out", [
        beat("The report goes out on standard output, to a person or to a file.", None,
             ["report"], [("report", "mine")], [("post", "for the result", "violet")]),
        beat("A message goes out on standard error, to the screen of Helen.", None,
             ["helen"], [("helen", "msg", 0, "back")], [("post", "for messages", "sand")]),
        beat("With the lost file, Helen gets the message, and the report stays empty.", None,
             ["helen", "report"], [("logs", "back", 0), ("helen", "msg", 1200, "back")], [("logs", "no such file", "danger"), ("helen", "no such file", "sand"), ("post", "the report is empty", "mint")]),
    ], ("insight", "Key idea", "The result goes one way, and the messages go the other way."),
        shop={"open": 1}, pipe=run(2, False)),

    step("The report with a limit", [
        beat("Now Helen gives the path as an argument, and the script reads the folder shop.", None,
             ["shop"], [("helen", "req"), ("shop", "back", 1200, "back")], [("shop", "238 requests", "mint")]),
        beat("It counts 11 server errors in 238 requests, and this is 4.6 percent.", "It counts eleven server errors in two hundred and thirty-eight requests, and this is four point six percent.",
             ["report"], [("report", "mine")], [("post", "4.6 percent", "violet")], report={"total": "11"}),
        beat("The limit is 1 percent, so the script ends with 1.", "The limit is one percent, so the script ends with one.",
             ["pipe"], [("helen", "msg", 0, "back"), ("pipe", "write", 1200)], [("post", "limit 1 percent", "danger"), ("helen", "above the limit", "sand")], pipe=run(1, False)),
        beat("With a limit of 5 percent, the same report ends with 0.", "With a limit of five percent, the same report ends with zero.",
             ["pipe"], [("pipe", "write")], [("post", "limit 5 percent", "mint"), ("helen", "no message", "mint")], pipe=run(0, True)),
    ], ("insight", "Key idea", "The numbers are facts. The limit is a decision of the team."),
        shop={"open": 1}),

    step("In the pipeline", [
        beat("On GitHub, the script is one step, with the same command as on the laptop.", None,
             ["post"], [], [("post", "one step on GitHub", "sand")]),
        beat("With the wrong path, the script ends with 2, and the step is red.", "With the wrong path, the script ends with two, and the step is red.",
             ["pipe"], [("logs", "back", 0), ("pipe", "write", 1200)], [("logs", "no such file", "danger"), ("post", "exit code 2", "mint")], pipe=run(2, False)),
        beat("Then a pipe to jq comes, and only the code of jq counts: 0.", "Then a pipe to J Q comes, and only the code of J Q counts: zero.",
             ["pipe"], [("pipe", "write")], [("post", "2, then 0 from jq", "danger")], pipe=run(0, True)),
        beat("With pipefail, the step sees the failure of the script again.", "With pipe fail, the step sees the failure of the script again.",
             ["pipe"], [("pipe", "write")], [("post", "pipefail: 2", "mint")], pipe=run(2, False)),
    ], ("warn", "The trap", "A pipe gives you the exit code of its last program."),
        shop={"open": 1}, post={"on": "api", "name": "logsum.py"}),

    step("When, dos and don’ts", [
        beat("For one question on one day, one line with awk is enough.", None,
             ["helen", "shop"], [("helen", "req"), ("shop", "back", 1200, "back")], [("post", "one line, one time", "sand")]),
        beat("For a report on each day, Helen needs the script with its three exit codes.", None,
             ["post"], [("report", "mine"), ("pipe", "write", 1000)], [("post", "0, 1 or 2", "violet")], report={"total": "11"}, pipe=run(1, False)),
        beat("When the log moves again, the step is red on the next morning.", None,
             ["pipe"], [("shop", "back", 0), ("pipe", "write", 1200)], [("shop", "no such file", "danger"), ("post", "exit code 2", "mint")], shop={"open": 0}, pipe=run(2, False), report={"total": ""}),
        beat("The message names the lost file, so Helen repairs the path on the same day.", None,
             ["helen"], [("helen", "msg", 0, "back")], [("helen", "no such file", "sand")]),
    ], ("tip", "Do this", "Start your script with a wrong path, and read its exit code."),
        shop={"open": 1}),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Helen is at the left, and the script logsum.py is in the middle. The report and the pipeline are "
           "at the right. The two folders logs and shop are below.",
    "legend": [["a command", "req"], ["a look for the log", "back"], ["the report", "mine"], ["a message", "msg"], ["the exit code", "write"]],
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
