"""The lesson diagram of d24, "Your first GitHub Actions workflow": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d24_stage.py      writes redo/content/stage/d24.stage.json (only the object `stage`)

The map, the same places in each step:
  left           Victor with his laptop. The file discount.py is there from the start
  middle         the repository on GitHub
  right          the workflow file (inner) and the run with its steps (outer). Part 1 has the colleague in the outer place
  below          two runners: runner 1 does the red run, runner 2 is the new machine of the green run.
                 Part 1 has the folder "clean" in the place of runner 1, because no machine is there yet

The cupboard of the film is not in the diagram. The results come from redo/brief/runs/d24. Places: see d38_stage.py.
"""
import json
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d24.stage.json"
POST = ["post", "pl", "pc", "pd", "p1", "p2"]
LINK = ["victor", "flow", "run", "mate", "clean", "r1", "r2"]
ALL = POST + LINK
RACK = {"units": 3, "a": 48}

THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "Repository", "opts": {"on": "store"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pc": {"kind": "LinkPoint", "at": [-2, 0], "phone": [-3, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "victor": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Victor", "opts": person("Victor", hold="laptop")},
    "flow": {"kind": "Form", "at": [-2, 10], "phone": [-3, 8], "name": "ci.yml", "tag": "over", "opts": {"scale": 1.1, "rows": [{}, {}, {}]}},
    "run": {"kind": "Form", "at": [2, 13], "phone": [0, 10], "name": "Run", "opts": {"scale": 1.35, "rows": [{}, {}]}},
    "mate": {"kind": "Person", "at": [2, 13], "phone": [0, 10], "name": "Colleague", "opts": person("Tom", face="left", hold="laptop")},
    "clean": {"kind": "Cabinet", "at": [1, -11], "phone": [1, -10], "name": "Folder clean"},
    "r1": {"kind": "Server", "at": [1, -11], "phone": [1, -10], "name": "Runner 1", "opts": RACK},
    "r2": {"kind": "Server", "at": [11, -1], "phone": [10, -1], "name": "Runner 2", "opts": RACK},
}
LINKS = {"victor": ["victor", "pl"], "flow": ["pc", "flow"], "run": ["pd", "run"], "mate": ["pd", "mate"], "clean": ["p1", "clean"], "r1": ["p1", "r1", "both"], "r2": ["p2", "r2", "both"]}
SLOTS = {
    "victor": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "run": {"wide": [210, 20], "phone": [140, 27]},
    "clean": {"wide": [-140, 194], "phone": [-126, 190]},
    "r1": {"wide": [-140, 166], "phone": [-126, 162]},
    "r2": {"wide": [140, 166], "phone": [126, 162]},
}
NONE = {"rows": [{}, {}]}


def result(ok):
    return {"rows": [{"label": "code", "mark": "ok"}, {"label": "tests", "mark": "ok" if ok else "bad"}]}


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
    step("It works only on one laptop", [
        beat("Victor has three files for the new page, and his tests are green.", None,
             ["victor"], [], [("victor", "three files", "sand")]),
        beat("He commits and pushes, but Git takes only the two files that it knows.", None,
             ["post"], [("victor", "req")], [("post", "two of three files", "danger")]),
        beat("His colleague gets these two, and the app stops at line one.", None,
             ["mate"], [("mate", "mine")], [("run", "it stops", "danger")]),
        beat("A clone into the empty folder clean shows Victor the same fault.", None,
             ["clean"], [("clean", "mine")], [("victor", "it starts here", "mint"), ("clean", "it stops here", "danger")]),
    ], ("warn", "The trap", "A green test in your folder says nothing about the repository."),
        hide=["flow", "run", "r1", "r2"]),

    step("A machine that knows nothing", [
        beat("Now a machine of GitHub does the work of the folder clean.", None,
             ["r1"], [], [("r1", "a new machine", "sand")]),
        beat("Victor pushes, and the machine gets its files from the repository.", None,
             ["post"], [("victor", "req"), ("r1", "mine", 1300)], [("r1", "files from the push", "mint")]),
        beat("No way goes from his laptop to this machine, so it cannot help.", None,
             ["victor"], [], [("victor", "the file is here", "danger"), ("r1", "no discount.py", "danger")]),
    ], ("insight", "Key idea", "The machine has only what you pushed."),
        hide=["flow", "mate", "clean", "r2"], run=NONE),

    step("The workflow file", [
        beat("The workflow file ci.yml is a part of the repository, in the folder .github/workflows.",
             "The workflow file is a part of the repository, in the folder dot github, workflows.",
             ["flow"], [], [("post", "in .github/workflows", "violet")]),
        beat("Its line on: push tells GitHub which event starts it.", "Its line, on push, tells GitHub which event starts it.",
             ["flow"], [], [("post", "on: push", "violet")]),
        beat("Victor pushes, and this event starts the workflow one time: a run.", None,
             ["run"], [("victor", "req"), ("flow", "msg", 1200), ("run", "msg", 2400)], [("post", "a push", "sand"), ("run", "a run starts", "mint")]),
    ], ("tip", "Do this", "After your first push, look for the run. A wrong folder gives no error."),
        hide=["mate", "clean", "r1", "r2"], run=NONE),

    step("Runner, job, step and action", [
        beat("The line runs-on asks for a runner, and the job test gets it.", None,
             ["flow", "r1"], [("flow", "msg")], [("r1", "job: test", "violet")]),
        beat("The first step is an action: checkout copies the repository to the runner.", None,
             ["r1"], [("r1", "mine")], [("r1", "step 1: get the code", "violet")]),
        beat("The second action gets Python, and then two commands follow.", None,
             ["r1"], [], [("r1", "steps 2, 3 and 4", "violet")]),
        beat("When one step fails, the steps below it do not start.", None,
             ["r1"], [], [("r1", "stop at the first fault", "sand")]),
    ], ("insight", "Key idea", "One job is one machine. Its steps go from top to bottom."),
        hide=["mate", "clean", "r2"], run=NONE),

    step("The first run is red", [
        beat("Victor pushes the workflow file, and runner 1 starts the four steps.", "Victor pushes the workflow file, and runner one starts the four steps.",
             ["r1"], [("victor", "req"), ("flow", "msg", 1000), ("r1", "mine", 2000)], [("r1", "four steps", "violet")]),
        beat("The tests need discount.py, and pytest ends with 2.", "The tests need the discount file, and pytest ends with two.",
             ["r1"], [], [("r1", "exit code 2", "danger")]),
        beat("Two is not zero, so the step is red, and the run too.", None,
             ["run"], [("r1", "write", 0, "back"), ("run", "write", 1200)], [("r1", "exit code 2", "danger"), ("run", "red", "danger")], run=result(False)),
    ], ("insight", "Key idea", "GitHub reads the exit code. It does not read the text."),
        hide=["mate", "clean", "r2"], run=NONE),

    step("Read the log, repair, green", [
        beat("The log of the red step names the cause: no module discount.", None,
             ["run"], [], [("run", "no 'discount'", "danger")]),
        beat("Victor adds the file, commits and pushes again.", None,
             ["victor"], [("victor", "req")], [("victor", "one more file", "mint"), ("post", "three files", "mint")]),
        beat("Runner 2 is a new machine, and it gets all three files.", "Runner two is a new machine, and it gets all three files.",
             ["r2"], [("r2", "mine")], [("r2", "discount.py is here", "mint")]),
        beat("pytest ends with 0, and the run is green.", "Now pytest ends with zero, and the run is green.",
             ["run"], [("r2", "write", 0, "back"), ("run", "write", 1200)], [("r2", "exit code 0", "mint"), ("run", "green", "mint")], run=result(True)),
    ], ("warn", "The trap", "Green says that your tests passed. It does not say more."),
        hide=["mate", "clean"], run=result(False)),

    step("When you need it", [
        beat("For a script that only you use, a clone by hand is enough.", None,
             ["victor"], [], [("victor", "clone and start", "sand")]),
        beat("When other people use your code, let each push start a run.", None,
             ["flow"], [("victor", "req"), ("flow", "msg", 1200)], [("post", "each push", "violet")]),
        beat("A forgotten file then gives a red run, and Victor sees it before the demo.", None,
             ["run"], [("r2", "write", 0, "back"), ("run", "write", 1200)], [("r2", "a file is missing", "danger"), ("run", "red, and in time", "sand")], run=result(False)),
    ], ("tip", "Do this", "Clone your own project into an empty folder, and start the tests."),
        hide=["mate", "clean"], run=result(True)),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Victor with his laptop is at the left, and the repository is in the middle. The workflow file and "
           "the run (at first, the colleague) are at the right. Two runners are below.",
    "legend": [["a push", "req"], ["the files", "mine"], ["the start of a run", "msg"], ["the result", "write"]],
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
