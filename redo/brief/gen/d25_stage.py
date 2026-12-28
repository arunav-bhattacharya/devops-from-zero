"""The lesson diagram of d25, "A CI pipeline that people wait for": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d25_stage.py      writes redo/content/stage/d25.stage.json (only the object `stage`)

The map, the same places in each step:
  left           Zoe with her laptop
  middle         the pull request 21 on GitHub
  right          the branch main, with the four checks of its rule in part 6
  below          a diamond: lint at the left, the tests at the right, the build at the bottom, which gets a line from both.
                 Part 1 has the one old job in the place of lint. Parts 4 and 5 have the store of GitHub in the place of the build

The inspection of the car is not in the diagram. The results come from redo/brief/runs/d25. Places: see d38_stage.py.
"""
import json
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d25.stage.json"
POST = ["post", "pz", "pm", "pl", "pt"]
LINK = ["zoe", "main", "old", "lint", "tests", "test", "lb", "tb", "vb", "ls", "ts"]
ALL = POST + ["zoe", "main", "old", "lint", "tests", "test", "test2", "build", "store"]
RACK = {"units": 3, "a": 48}

THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "Pull request", "tag": "over", "opts": {"on": "store"}},
    "pz": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pm": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "pl": {"kind": "LinkPoint", "at": [-1, 0], "phone": [-1, 0]},
    "pt": {"kind": "LinkPoint", "at": [0, 1], "phone": [0, 1]},
    "zoe": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Zoe", "opts": person("Zoe", hold="laptop")},
    "main": {"kind": "Form", "at": [2, 13], "phone": [0, 11], "name": "main", "opts": {"scale": 1.35, "rows": [{}, {}]}},
    "old": {"kind": "Server", "at": [-1, -12], "phone": [-1, -10], "name": "One job", "opts": RACK},
    "lint": {"kind": "Server", "at": [-1, -12], "phone": [-1, -10], "name": "lint", "opts": RACK},
    "tests": {"kind": "Server", "at": [12, 1], "phone": [10, 1], "name": "test", "opts": RACK},
    "test": {"kind": "Server", "at": [12, 1], "phone": [10, 1], "name": "test (3.13)", "opts": RACK},
    "test2": {"kind": "Server", "at": [6, 6], "phone": [5, 5], "name": "test (3.14)", "tag": "over", "opts": RACK},
    "build": {"kind": "Server", "at": [12, -12], "phone": [10, -10], "name": "build", "opts": RACK},
    "store": {"kind": "Cabinet", "at": [12, -12], "phone": [10, -10], "name": "Store of GitHub"},
}
LINKS = {"zoe": ["zoe", "pz"], "main": ["pm", "main"], "old": ["pl", "old", "both"], "lint": ["pl", "lint", "both"], "tests": ["pt", "tests", "both"], "test": ["pt", "test", "both"],
         "lb": ["lint", "build"], "tb": ["tests", "build"], "vb": ["test", "build"], "ls": ["store", "lint"], "ts": ["store", "tests", "both"]}
SLOTS = {
    "zoe": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, -104], "phone": [0, -110]},
    "main": {"wide": [210, 20], "phone": [150, 24]},
    "lint": {"wide": [-178, 160], "phone": [-118, 146]},
    "test": {"wide": [178, 160], "phone": [124, 146]},
    "store": {"wide": [122, 226], "phone": [118, 214]},
    "low": {"wide": [0, 254], "phone": [0, 252]},
}
NONE = {"rows": [{}, {}]}


def checks(*marks):
    return {"rows": [{"label": n, **({"mark": m} if m else {})} for n, m in zip(("lint", "test", "build"), marks)]}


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
    return {"title": title, "show": [t for t in ALL if t not in hide], "set": sets, "links": {i: "hide" for i in hide if i in LINK}, "beats": out, "callout": list(rule)}


VER = ["test", "test2", "vb"]
NEW = ["lint", "tests", "build", "store", "lb", "tb", "ls", "ts"] + VER
STEPS = [
    step("The result comes after the merge", [
        beat("Zoe pushes a change, and one job on one machine does all the checks.", None,
             ["old"], [("zoe", "req"), ("old", "msg", 1300)], [("lint", "image, tests, style", "sand")]),
        beat("The job needs 25 minutes, and the style check is its last step.", "The job needs twenty-five minutes, and the style check is its last step.",
             ["old"], [], [("lint", "25 minutes", "danger")]),
        beat("Nothing stops the merge, so the change is in main before the answer.", None,
             ["main"], [("main", "req")], [("main", "merged", "sand")]),
        beat("Then the job is red, and main has the fault already.", None,
             ["main"], [("old", "write", 0, "back")], [("lint", "red, and too late", "danger"), ("main", "the fault is here", "danger")]),
    ], ("warn", "The trap", "A red result does not take a merge back."), hide=NEW),

    step("Quick checks first, and the build waits", [
        beat("Now the change starts two jobs at the same time: lint and test.", None,
             ["lint", "tests"], [("zoe", "req"), ("lint", "msg", 1300), ("tests", "msg", 1300)], [("lint", "the style", "violet"), ("test", "the tests", "violet")]),
        beat("Build needs both, so it waits at the bottom.", None,
             ["build"], [], [("low", "needs: lint, test", "sand")]),
        beat("Lint finds an import that nothing uses, and it answers first.", None,
             ["lint"], [("lint", "write", 0, "back")], [("lint", "red: app.py, line 1", "danger")]),
        beat("So build does not start, and nobody pays for the slow work.", None,
             ["build"], [], [("lint", "red: app.py, line 1", "danger"), ("low", "skipped", "sand")]),
    ], ("tip", "Do this", "Put the check that needs seconds in front of the check that needs minutes."),
        hide=["old", "store", "ls", "ts", "main"] + VER),

    step("One job text, two versions of Python", [
        beat("The matrix makes two jobs from the one text of the job test.", None,
             ["test", "test2"], [("test", "msg")], [("test", "one text, two jobs", "violet")]),
        beat("The laptop of Zoe has Python 3.14, and the server has 3.13.", "The laptop of Zoe has Python three point fourteen, and the server has three point thirteen.",
             ["zoe"], [], [("zoe", "Python 3.14", "sand")]),
        beat("A function that only 3.14 has makes the other job red.", "A function that only three fourteen has makes the other job red.",
             ["test"], [("test", "write", 0, "back")], [("zoe", "green here", "sand"), ("test", "no uuid7 in 3.13", "danger")]),
    ], ("insight", "Key idea", "Test the version that your server has."),
        hide=["old", "store", "ls", "ts", "main", "tests", "tb"]),

    step("The tools come from a store", [
        beat("Each machine is new, so it downloads pytest and ruff in each run.", None,
             ["lint", "tests"], [], [("lint", "no tools", "sand"), ("test", "no tools", "sand")]),
        beat("At the end of the first run, GitHub keeps these files in its store.", None,
             ["store"], [("ts", "write", 0, "back")], [("store", "saved under a key", "violet")]),
        beat("The next run takes them from there, if the key is the same.", None,
             ["store"], [("ls", "mine"), ("ts", "mine")], [("lint", "cache restored", "mint"), ("test", "cache restored", "mint")]),
        beat("A new version in the list of the tools gives a new key.", None,
             ["store"], [], [("store", "new list, new key", "sand")]),
    ], ("insight", "Key idea", "A cache only saves time. The job must also work with no cache."),
        hide=["old", "build", "lb", "tb", "main"] + VER),

    step("The report stays, the machine goes", [
        beat("The tests write a report, but the machine goes away after the job.", None,
             ["tests"], [], [("test", "junit.xml", "sand")]),
        beat("A last step gives the report to the store of GitHub: an artifact.", None,
             ["store"], [("ts", "write", 0, "back")], [("store", "report-3.13, report-3.14", "violet")]),
        beat("Its condition starts this step also after a red test.", None,
             ["tests"], [("ts", "write", 0, "back")], [("test", "red, and still a report", "sand")]),
        beat("Zoe downloads the two reports and reads them on her laptop.", None,
             ["zoe"], [], [("zoe", "gh run download", "mint")]),
    ], ("warn", "The trap", "With no condition, the report is missing when a test is red."),
        hide=["old", "build", "lb", "tb", "main"] + VER),

    step("The rule on main reads the checks", [
        beat("Zoe makes a test red on purpose, so build is skipped.", None,
             ["tests"], [("zoe", "req"), ("tests", "write", 1200, "back")], [("test", "red", "danger"), ("low", "skipped", "sand")]),
        beat("A rule that asks only for build permits this merge.", None,
             ["main"], [("main", "req")], [("main", "merge: open", "danger")], main=checks("", "", "ok")),
        beat("Now the rule names all the checks, and the red tests stop the merge.", None,
             ["main"], [], [("main", "merge: closed", "mint")], main=checks("ok", "bad", "ok")),
        beat("She repairs the fault, all checks are green, and the change goes into main.", None,
             ["main"], [("zoe", "req"), ("main", "req", 1600)], [("main", "merged", "mint"), ("test", "green", "mint"), ("low", "green", "mint")], main=checks("ok", "ok", "ok")),
    ], ("warn", "The trap", "GitHub counts a skipped check as passed."),
        hide=["old", "store", "ls", "ts"] + VER, main=NONE),

    step("How much of this do you need?", [
        beat("You work alone with quick checks? Then one job is enough, style first.", None,
             ["lint"], [("lint", "msg")], [("lint", "one job", "sand")]),
        beat("Your team merges before the result? Then use three jobs and the rule.", None,
             ["main"], [("tests", "msg"), ("main", "req", 1200)], [("lint", "quick, so first", "sand"), ("main", "the rule", "violet"), ("low", "needs", "violet")]),
        beat("On the day of the release, main is green, and Zoe can send it.", None,
             ["main"], [], [("main", "green", "mint")], main=checks("ok", "ok", "ok")),
    ], ("tip", "Do this", "Look at your last ten merges. Which ones came before the result?"),
        hide=["old", "store", "ls", "ts"] + VER, main=NONE),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Zoe with her laptop is at the left, the pull request is in the middle, and the branch main is at the "
           "right. Below them are the machines of the pipeline: lint at the left, the tests at the right, and the build at the bottom.",
    "legend": [["a change", "req"], ["the start of a job", "msg"], ["files from the store", "mine"], ["a result", "write"]],
    "view": {"wide": [-275, -136, 550, 412], "phone": [-207, -150, 414, 426]},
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
