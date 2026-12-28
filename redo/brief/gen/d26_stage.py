"""The lesson diagram of d26, "When does a step run?": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d26_stage.py      writes redo/content/stage/d26.stage.json (only the object `stage`)

The map, the same places in each step:
  left top       Sam with his laptop
  middle         GitHub, which starts the jobs and hands the values on
  right top      the job build
  left below     the job version (from part 4 on)
  right below    the job deploy (in part 6: the test server)
  bottom         the phone of Sam, which gets a line from the job deploy (in part 6: the job for the shop)

The stairwell is not in the diagram. The results come from redo/brief/runs/d26. Places: see d38_stage.py.
"""
import json
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d26.stage.json"
POST = ["post", "pz", "pm", "pl", "pt"]
LINK = ["sam", "bl", "vl", "dl", "ring", "next"]
ALL = POST + ["sam", "build", "version", "deploy", "shop", "phone"]
RACK = {"units": 3, "a": 48}

THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "GitHub", "tag": "over", "opts": {"on": "store"}},
    "pz": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pm": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "pl": {"kind": "LinkPoint", "at": [-1, 0], "phone": [-1, 0]},
    "pt": {"kind": "LinkPoint", "at": [0, 1], "phone": [0, 1]},
    "sam": {"kind": "Person", "at": [-13, -2], "phone": [-11, 0], "name": "Sam", "opts": person("Sam", hold="laptop")},
    "build": {"kind": "Server", "at": [2, 12], "phone": [0, 10], "name": "build", "opts": RACK},
    "version": {"kind": "Server", "at": [-1, -12], "phone": [-1, -10], "name": "version", "opts": RACK},
    "deploy": {"kind": "Server", "at": [12, 1], "phone": [9, 1], "name": "deploy", "opts": RACK},
    "shop": {"kind": "Server", "at": [12, -12], "phone": [9, -10], "name": "shop", "opts": RACK},
    "phone": {"kind": "Telephone", "at": [12, -12], "phone": [9, -10], "name": "Phone of Sam"},
}
LINKS = {"sam": ["sam", "pz"], "bl": ["pm", "build", "both"], "vl": ["pl", "version", "both"], "dl": ["pt", "deploy", "both"], "ring": ["deploy", "phone"], "next": ["deploy", "shop"]}
SLOTS = {
    "sam": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, -104], "phone": [0, -110]},
    "build": {"wide": [210, 20], "phone": [150, 24]},
    "version": {"wide": [-178, 160], "phone": [-118, 146]},
    "deploy": {"wide": [178, 160], "phone": [124, 146]},
    "low": {"wide": [0, 265], "phone": [0, 252]},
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
    return {"title": title, "show": [t for t in ALL if t not in hide], "set": sets, "links": {i: "hide" for i in hide if i in LINK}, "beats": out, "callout": list(rule)}


V = "1.4.0-ci.0eaf411"
OLD = ["version", "vl", "shop", "next"]
STEPS = [
    step("The deploy fails, and the phone is quiet", [
        beat("Sam starts the deploy in the evening, and GitHub starts the jobs.", None,
             ["post"], [("sam", "req"), ("bl", "msg", 1300)], [("sam", "gh workflow run", "sand")]),
        beat("Build packs the shop, and then the job deploy starts it on the server.", None,
             ["deploy"], [("bl", "write", 0, "back"), ("dl", "msg", 1300)], [("build", "the package", "mint"), ("deploy", "the new version", "sand")]),
        beat("The new version does not start, so this step is red.", None,
             ["deploy"], [], [("build", "the package", "mint"), ("deploy", "Deploy: red", "danger")]),
        beat("The step for the alarm is on the same machine, but GitHub skips it.", None,
             ["phone"], [], [("deploy", "Ring the alarm: skipped", "danger"), ("low", "no sound", "danger")]),
    ], ("warn", "The trap", "A grey step can be correct, or it can be an alarm that never rings."), hide=OLD),

    step("Each step begins with a question", [
        beat("Before each step on this machine, GitHub asks a question.", None,
             ["deploy"], [("dl", "msg")], [("deploy", "may this step run?", "violet")]),
        beat("With no condition, the question is: was all good until now?", None,
             ["deploy"], [], [("deploy", "success()", "violet")]),
        beat("The alarm has its own condition, but success stands in front of it.", None,
             ["deploy"], [], [("post", "success() && ...", "violet"), ("deploy", "outcome == 'failure'", "sand")]),
        beat("After a red step, this is never true, so nothing goes to the phone.", None,
             ["phone"], [], [("post", "success() && ...", "danger"), ("deploy", "outcome == 'failure'", "sand"), ("low", "no sound", "danger")]),
    ], ("insight", "Key idea", "GitHub adds success() to a condition with no status function."), hide=OLD),

    step("With failure(), the alarm rings", [
        beat("Sam writes failure into the condition, and pushes the file.", None,
             ["sam"], [("sam", "req")], [("sam", "failure() && ...", "violet")]),
        beat("Then he breaks a deploy on purpose, on a test server.", None,
             ["deploy"], [("sam", "req"), ("dl", "msg", 1300)], [("deploy", "Deploy: red", "danger")]),
        beat("Now the alarm asks its own question, and the answer is yes.", None,
             ["phone"], [("ring", "write")], [("deploy", "Deploy: red", "danger"), ("low", "The deploy failed", "mint")], phone={"state": "ring"}),
        beat("After a good deploy, the alarm is skipped, and now this is right.", None,
             ["deploy"], [], [("deploy", "Deploy: green", "mint"), ("low", "quiet, and correct", "mint")], phone={"state": "down"}),
    ], ("tip", "Do this", "Make the deploy fail one time, and wait for the sound."), hide=OLD),

    step("A step writes its value into a file", [
        beat("A new job makes a name for each deploy: the version.", None,
             ["version"], [("vl", "msg")], [("version", "Make the version", "violet")]),
        beat("Its step writes one line into the file GITHUB_OUTPUT.", "Its step writes one line into the file GitHub output.",
             ["version"], [], [("version", "version=" + V, "violet")]),
        beat("The step has the id make, so others can find its output.", None,
             ["version"], [], [("version", "steps.make.outputs.version", "violet")]),
        beat("A value that is only in the log helps a person, but no other step.", None,
             ["sam"], [("vl", "write", 0, "back")], [("sam", "reads the log", "sand"), ("version", "steps.make.outputs.version", "violet")]),
    ], ("insight", "Key idea", "A step output is a line with a name and a value."), hide=["shop", "next", "ring", "phone"]),

    step("GitHub hands the version to the next jobs", [
        beat("The job gives the version to GitHub, and its machine goes away.", None,
             ["post"], [("vl", "write", 0, "back")], [("post", V, "violet")]),
        beat("Build and deploy name this job in needs, so they get the value.", None,
             ["build", "deploy"], [("bl", "mine"), ("dl", "mine")], [("post", V, "violet"), ("build", "has it", "mint"), ("deploy", "has it", "mint")]),
        beat("GitHub puts it into the text of a step before the shell starts.", None,
             ["deploy"], [], [("deploy", "./deploy.sh \"$VERSION\"", "violet")]),
        beat("This time, the alarm on the phone names the version.", None,
             ["phone"], [("ring", "write")], [("deploy", "Deploy: red", "danger"), ("low", V + " did not start", "mint")], phone={"state": "ring"}),
    ], ("warn", "The trap", "Without the name in needs, the value is empty, and no error comes."), hide=["shop", "next"]),

    step("One file for the setup, one for the deploy", [
        beat("Build gets Python and the tools, and two other jobs do the same.", None,
             ["build"], [("bl", "msg")], [("build", "three copies", "sand")]),
        beat("Now a composite action has these lines, and each job needs one line.", None,
             ["build"], [], [("build", "one line: uses", "mint")]),
        beat("A reusable workflow has the deploy, and two jobs call it.", None,
             ["deploy", "shop"], [("dl", "msg"), ("next", "msg", 1300)], [("post", "deploy-to.yml", "violet"), ("deploy", "server: test", "violet"), ("low", "server: shop", "violet")]),
        beat("The version fails on the test server, so GitHub skips the shop.", None,
             ["deploy"], [("dl", "write", 0, "back")], [("post", "deploy-to.yml", "violet"), ("deploy", "red", "danger"), ("low", "skipped, still open", "sand")]),
    ], ("insight", "Key idea", "Repeat steps: a composite action. Repeat a job: a reusable workflow."),
        hide=["ring", "phone"], deploy={"name": "test-server"}),

    step("How much of this do you need?", [
        beat("You want to know tomorrow that a run failed? Read the email of GitHub.", None,
             ["sam"], [], [("sam", "an email", "sand")]),
        beat("Somebody must get up at night? Then use an alarm with failure.", None,
             ["phone"], [("ring", "write")], [("deploy", "failure()", "violet"), ("low", "the alarm rings", "mint")], phone={"state": "ring"}),
        beat("Two jobs need the same value? Then use an output and needs.", None,
             ["version"], [("vl", "write", 0, "back"), ("dl", "mine", 1300)], [("version", "outputs", "violet"), ("deploy", "needs", "violet"), ("low", "quiet again", "sand")], phone={"state": "down"}),
    ], ("tip", "Do this", "Find each condition with the word failure. Is it there as a function?"), hide=["shop", "next"]),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Sam with a laptop is at the left, and GitHub is in the middle. Around it are the machines of three jobs: "
           "build at the right, version at the left below, and deploy at the right below. The phone of Sam is at the bottom.",
    "legend": [["a start by Sam", "req"], ["the start of a job", "msg"], ["a value or a package", "mine"], ["a result or an alarm", "write"]],
    "view": {"wide": [-275, -136, 550, 422], "phone": [-207, -150, 414, 426]},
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
