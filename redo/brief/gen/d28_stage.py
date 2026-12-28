"""The lesson diagram of d28, "What Gradle does": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d28_stage.py      writes redo/content/stage/d28.stage.json (only the object `stage`)

The map, the same places in each step:
  left           Leo, who types the commands (in step 1 for one sentence: Nina)
  middle         Gradle on the laptop, with its version
  right          the wrapper (inner, a signpost that names one version) and the build script (outer, line 1 and line 2)
  below          two folders: the code and the results. An open drawer means: Gradle uses this folder now

The carpenter of the film is not in the diagram. The results come from redo/brief/runs/d28. Places: see d38_stage.py.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d28.stage.json"
LEO, NINA = person("Leo"), person("Nina")
POST = ["post", "pl", "pc", "pd", "p1", "p2"]
ALL = POST + ["leo", "nina", "wrap", "script", "code", "out"]
LINK = ["leo", "wrap", "script", "code", "out"]

THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "Gradle", "opts": {"on": "laptop"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pc": {"kind": "LinkPoint", "at": [-2, 0], "phone": [-3, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "leo": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Leo", "opts": LEO},
    "nina": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Nina", "opts": NINA},
    "wrap": {"kind": "Signpost", "at": [-2, 10], "phone": [-3, 8], "name": "Wrapper", "tag": "over", "opts": {"arms": [{"dir": "-V", "on": True}]}},
    "script": {"kind": "Form", "at": [2, 13], "phone": [0, 10], "name": "Build script", "opts": {"scale": 1.35, "rows": [{}, {}]}},
    "code": {"kind": "Cabinet", "at": [1, -11], "phone": [1, -10], "name": "Code and tests"},
    "out": {"kind": "Cabinet", "at": [11, -1], "phone": [10, -1], "name": "Results", "opts": {"mat": "green"}},
}
LINKS = {
    "leo": ["leo", "pl"], "wrap": ["wrap", "pc"], "script": ["script", "pd"], "code": ["code", "p1"], "out": ["p2", "out"],
}
SLOTS = {
    "leo": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "script": {"wide": [210, 20], "phone": [140, 27]},
    "code": {"wide": [-140, 194], "phone": [-126, 190]},
    "out": {"wide": [140, 194], "phone": [126, 190]},
}


def lines(two):
    """The build script as a list with its first two lines."""
    return {"rows": [{"label": "line 1", "mark": "ok"}, {"label": "line 2", "mark": "ok" if two else "bad"}]}


def beat(say, voice=None, mark=(), move=(), notes=(), add=(), remove=(), **sets):
    b = {"say": say}
    if voice:
        b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes], add=list(add), remove=list(remove))
    b["set"] = sets
    return b


def step(title, beats, rule, hide=(), **sets):
    hide = tuple(hide) + ("nina",)
    out, links = [], [i for i in LINK if i not in hide]
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": [t for t in ALL if t not in hide], "set": sets, "links": {i: "hide" for i in hide if i in LINKS}, "beats": out, "callout": list(rule)}


SHUT = {"open": 0}
STEPS = [
    step("One build, two results", [
        beat("Leo types gradle build, and his laptop has Gradle 9.8.2.", "Leo types gradle build, and his laptop has Gradle nine point eight.",
             ["leo"], [("leo", "req")], [("post", "version 9.8.2", "sand")]),
        beat("Gradle reads the build script first, and it stops at line 2.", "Gradle reads the build script first, and it stops at line two.",
             ["script"], [("script", "back")], [("script", "stops at line 2", "danger")], script=lines(False)),
        beat("So no task runs, and the folder with the results stays empty.", None,
             ["out"], [], [("out", "no app.jar", "danger")]),
        beat("On the laptop of Nina, Gradle 8.14.3 accepts the same line.", "On the laptop of Nina, Gradle eight point fourteen accepts the same line.",
             ["nina"], [("leo", "req"), ("script", "back", 1200)], [("post", "version 8.14.3", "mint"), ("script", "the same file", "mint"), ("out", "app.jar is there", "mint")], ("nina",), ("leo",), script=lines(True), out={"open": 1}),
    ], ("warn", "The trap", "The same file can fail with one Gradle and work with another one."),
        hide=("wrap",), script=lines(True)),

    step("The wrapper", [
        beat("Nina puts the wrapper into the project: four small files.", None,
             ["wrap"], [], [("post", "gradlew", "violet")]),
        beat("Now Leo types gradlew build, and the wrapper names the version.", "Now Leo types gradle W build, and the wrapper names the version.",
             ["wrap"], [("leo", "req"), ("wrap", "msg", 1200)], [("post", "gets version 8.14.3", "violet")]),
        beat("This Gradle accepts line 2, so the build goes on.", "This Gradle accepts line two, so the build goes on.",
             ["script"], [("script", "back")], [("script", "line 2 is good", "mint")]),
        beat("The first results are there, on the same laptop as before.", None,
             ["out"], [("code", "back", 0), ("out", "write", 1200)], [("out", "app.jar is there", "mint")], out={"open": 1}),
    ], ("tip", "Do this", "Type gradlew. Then the project chooses the version, and not your laptop."),
        script=lines(True)),

    step("Script, plugin and task", [
        beat("The build script describes the project, and it has no work in it.", None,
             ["script"], [("script", "back")], [("script", "describes the app", "sand")]),
        beat("Its line 1 brings the plugin java, and the plugin brings 15 tasks.", "Its line one brings the plugin java, and the plugin brings fifteen tasks.",
             ["post"], [("script", "msg")], [("post", "11 tasks, now 26", "violet")]),
        beat("A task has inputs, for example the code of the app.", None,
             ["code"], [("code", "back")], [("code", "inputs", "sand")], code={"open": 1}),
        beat("It also has outputs, for example the class files.", None,
             ["out"], [("out", "write")], [("out", "outputs", "mint")], out={"open": 1}),
    ], ("insight", "Key idea", "The script describes, the plugin brings the tasks, and a task does the work."),
        script=lines(True)),

    step("The order of the tasks", [
        beat("Leo asks for one task, build, with the option dry run.", None,
             ["leo"], [("leo", "req")], [("post", "build --dry-run", "sand")]),
        beat("Gradle looks which tasks build needs, and it makes the plan.", None,
             ["post"], [("script", "back")], [("post", "the task graph", "violet")]),
        beat("The class files come first, and then the jar and the tests.", None,
             ["post"], [], [("post", "compile, jar, test", "violet")]),
        beat("With a dry run, Gradle shows only the plan and makes no files.", None,
             ["out"], [], [("out", "nothing new", "sand")]),
    ], ("insight", "Key idea", "You ask for the last task. Gradle finds all the tasks before it."),
        script=lines(True)),

    step("What Gradle skips", [
        beat("In the first build, four tasks work, and Gradle keeps the fingerprints.", None,
             ["post"], [("leo", "req"), ("code", "back", 1000), ("out", "write", 2000)], [("post", "4 executed", "violet")], out={"open": 1}),
        beat("Leo changes nothing, so the second build skips the four tasks.", None,
             ["post"], [("leo", "req")], [("post", "4 up to date", "mint")], out=SHUT),
        beat("Then he changes only a test in the folder with the code.", None,
             ["code"], [], [("code", "a new test", "sand")], code={"open": 1}),
        beat("Two tasks run: compile the tests, and start them.", None,
             ["post"], [("leo", "req"), ("code", "back", 1000), ("out", "write", 2000)], [("post", "2 executed, 2 up to date", "mint")], out={"open": 1}),
    ], ("insight", "Key idea", "The same inputs and the same outputs: the task has nothing to do."),
        script=lines(True)),

    step("The way to a new version", [
        beat("Gradle reads the script before each command, also when no task works.", None,
             ["script"], [("leo", "req"), ("script", "back", 1200)], [("script", "read each time", "sand")]),
        beat("So Leo repairs line 2 first, and then the two versions accept it.", "So Leo repairs line two first, and then the two versions accept it.",
             ["script"], [], [("script", "java { ... }", "mint")]),
        beat("Then the wrapper gets the new version, 9.8.2.", "Then the wrapper gets the new version, nine point eight.",
             ["wrap"], [("leo", "req"), ("wrap", "msg", 1200)], [("post", "gets version 9.8.2", "violet")]),
        beat("The build is green, and Leo opens a pull request with the two lines.", None,
             ["out"], [("code", "back", 0), ("out", "write", 1200)], [("out", "app.jar is there", "mint")], out={"open": 1}),
    ], ("tip", "Do this", "Repair the script with the old version, and then change the version."),
        script=lines(True)),

    step("When, dos and don’ts", [
        beat("For one file with no library, the compiler alone is enough.", None,
             ["code"], [], [("code", "one file: javac", "sand")], code={"open": 1}),
        beat("Libraries, tests and a team need a build tool, such as Gradle.", None,
             ["post"], [("leo", "req")], [("post", "gradlew build", "violet")]),
        beat("A new person clones the project, and gets its Gradle from the wrapper.", None,
             ["wrap"], [("wrap", "msg")], [("post", "the version of the project", "mint")]),
        beat("So the first build on a new laptop is green.", None,
             ["out"], [("code", "back", 0), ("out", "write", 1200)], [("out", "app.jar is there", "mint")], out={"open": 1}),
    ], ("tip", "Do this", "Look into one of your projects: is the file gradlew there?"),
        script=lines(True)),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Leo is at the left, and Gradle is on the laptop in the middle. The wrapper and the build script are "
           "at the right. The two folders with the code and the results are below.",
    "legend": [["a command", "req"], ["Gradle reads", "back"], ["a version or a plugin", "msg"], ["results", "write"]],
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
