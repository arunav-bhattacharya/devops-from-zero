"""The lesson diagram of d29, "Which version of a library do you get?": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d29_stage.py      writes redo/content/stage/d29.stage.json (only the object `stage`)

The map, the same places in each step:
  left           Emma, who types the commands
  middle         Gradle on the laptop
  right          the library for bag labels (inner, a parcel) and the build file (outer)
  below          two lists: the libraries to compile, and the libraries to run. An open drawer means: Gradle uses this list now

The cake and the pie of the film are not in the diagram. The results come from redo/brief/runs/d29. Places: as in d28_stage.py.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d29.stage.json"
ALL = ["post", "pl", "pc", "pd", "p1", "p2", "emma", "lib", "file", "comp", "run"]
LINK = ["emma", "lib", "file", "comp", "run"]

THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "Gradle", "opts": {"on": "laptop"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pc": {"kind": "LinkPoint", "at": [-2, 0], "phone": [-3, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "emma": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Emma", "opts": person("Emma")},
    "lib": {"kind": "Parcel", "at": [-2, 10], "phone": [-3, 8], "name": "Label library", "tag": "over"},
    "file": {"kind": "Form", "at": [2, 13], "phone": [0, 10], "name": "Build file", "opts": {"scale": 1.35, "rows": [{}, {}]}},
    "comp": {"kind": "Cabinet", "at": [1, -11], "phone": [1, -10], "name": "List to compile"},
    "run": {"kind": "Cabinet", "at": [11, -1], "phone": [10, -1], "name": "List to run", "opts": {"mat": "green"}},
}
LINKS = {
    "emma": ["emma", "pl"], "lib": ["lib", "pc"], "file": ["file", "pd"], "comp": ["p1", "comp"], "run": ["p2", "run"],
}
SLOTS = {
    "emma": {"wide": [-210, 20], "phone": [-140, 27]},
    "lib": {"wide": [112, -152], "phone": [92, -150]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "file": {"wide": [210, 20], "phone": [140, 27]},
    "comp": {"wide": [-140, 194], "phone": [-126, 190]},
    "run": {"wide": [140, 194], "phone": [126, 190]},
}


def beat(say, voice=None, mark=(), move=(), notes=(), **sets):
    b = {"say": say}
    if voice:
        b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes])
    b["set"] = sets
    return b


def step(title, beats, rule):
    out = []
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in LINK}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": ALL, "set": {}, "links": {}, "beats": out, "callout": list(rule)}


OPEN, SHUT = {"open": 1}, {"open": 0}
STEPS = [
    step("Green build, no invoice", [
        beat("This morning, one new line came into the build file: bag labels.", None,
             ["file"], [("file", "back")], [("file", "+ bag-labels", "sand")]),
        beat("The build is green, because the compiler finds each function in its list.", None,
             ["comp"], [("emma", "req"), ("comp", "write", 1200)], [("comp", "build is green", "mint")], comp=OPEN),
        beat("Then the app runs with its own list, and the bag labels work.", None,
             ["run"], [("run", "write")], [("run", "labels work", "mint")], comp=SHUT, run=OPEN),
        beat("But the invoice calls the function load, and this list does not have it.", None,
             ["run"], [], [("run", "no function load", "danger")]),
    ], ("warn", "The trap", "A green build says that the code compiles. It does not say that each page works.")),

    step("A library brings a library", [
        beat("The build file asks for two libraries, and one of them is pdfbox 2.0.35.", "The build file asks for two libraries, and one of them is P D F Box, version two.",
             ["file"], [("file", "back")], [("file", "pdfbox 2.0.35", "sand")]),
        beat("The library for bag labels has a list of its own.", None,
             ["lib"], [], [("lib", "a list of its own", "sand")]),
        beat("Its list says: pdfbox 3.0.5, and Gradle reads this too.", "Its list says: P D F Box, version three, and Gradle reads this too.",
             ["lib"], [("lib", "msg")], [("lib", "needs pdfbox 3.0.5", "violet")]),
        beat("So two versions of one library come to Gradle.", None,
             ["post"], [("file", "back"), ("lib", "msg", 600)], [("post", "2.0.35 and 3.0.5", "sand")]),
    ], ("insight", "Key idea", "You write one line, and you can get many libraries.")),

    step("The highest version wins", [
        beat("Gradle compares the two numbers for the run, and takes the highest.", None,
             ["post"], [("file", "back"), ("lib", "msg", 600)], [("post", "3.0.5 wins", "violet")]),
        beat("The app gets 3.0.5, and no warning comes.", "The app gets version three, and no warning comes.",
             ["run"], [("run", "write")], [("run", "pdfbox 3.0.5", "violet")], run=OPEN),
        beat("Emma asks for the report, and the arrow shows the change.", None,
             ["emma"], [("emma", "req")], [("post", "2.0.35 -> 3.0.5", "violet")]),
        beat("The second report names the library that asked for it.", None,
             ["lib"], [("emma", "req")], [("lib", "asked for 3.0.5", "violet")]),
    ], ("tip", "Do this", "Look for the arrow. Before it is your request, after it is your version.")),

    step("Two lists: compile and run", [
        beat("Gradle makes one list for the compiler, and one list for the run.", None,
             ["comp", "run"], [("comp", "write"), ("run", "write", 600)], [("comp", "for the compiler", "sand"), ("run", "for the app", "sand")], comp=OPEN, run=OPEN),
        beat("The label library uses pdfbox only inside, so it is private.", "The label library uses P D F Box only inside, so it is private.",
             ["lib"], [], [("lib", "private", "sand")]),
        beat("For this reason, the first list still has 2.0.35.", "For this reason, the first list still has version two.",
             ["comp"], [("file", "back"), ("comp", "write", 1000)], [("comp", "pdfbox 2.0.35", "danger")]),
        beat("Only the second list has 3.0.5, so the compiler sees no fault.", "Only the second list has version three, so the compiler sees no fault.",
             ["run"], [("lib", "msg"), ("run", "write", 1000)], [("run", "pdfbox 3.0.5", "violet")]),
    ], ("insight", "Key idea", "The compiler reads one list, and the app runs with the other one.")),

    step("Choose one version", [
        beat("Emma writes 3.0.5 into her own build file.", "Emma writes version three into her own build file.",
             ["file"], [], [("file", "pdfbox 3.0.5", "mint")]),
        beat("Now the two lists have the same version.", None,
             ["comp", "run"], [("comp", "write"), ("run", "write", 600)], [("comp", "pdfbox 3.0.5", "mint"), ("run", "pdfbox 3.0.5", "mint")], comp=OPEN, run=OPEN),
        beat("The compiler does not find the function load, and the build stops.", None,
             ["comp"], [("emma", "req")], [("comp", "load is not there", "danger")]),
        beat("Emma changes this call and adds a test, and all is green.", None,
             ["emma"], [("emma", "req"), ("comp", "write", 900), ("run", "write", 1500)], [("comp", "code fits", "mint"), ("run", "the invoice works", "mint")]),
    ], ("tip", "Do this", "Write the version that you run. Then the compiler checks your code with it.")),

    step("One list for two projects", [
        beat("Now the build has two projects, and each one has a build file.", None,
             ["file"], [("file", "back")], [("file", "two projects", "sand")]),
        beat("The version goes into one file, the catalog, and the two read it.", None,
             ["file"], [("file", "back")], [("file", "one catalog", "mint")]),
        beat("But the catalog is only a request, as a line in a build file is.", None,
             ["post"], [], [("post", "a request", "sand")]),
        beat("If a library asks for a higher version, the app still gets the higher one.", None,
             ["lib"], [("lib", "msg"), ("run", "write", 1200)], [("lib", "asks for a higher one", "violet"), ("run", "the highest wins", "violet")], run=OPEN),
    ], ("insight", "Key idea", "The catalog gives one place for the version. The report shows the result.")),

    step("When, dos and don’ts", [
        beat("For one project with few libraries, a line in the build file is enough.", None,
             ["file"], [("file", "back")], [("file", "one line", "sand")]),
        beat("After each new library, read the report for the run.", None,
             ["post"], [("emma", "req")], [("post", "look for an arrow", "violet")]),
        beat("Test each important function with the list of the app.", None,
             ["run"], [("run", "write")], [("run", "a test in the app", "mint")], run=OPEN),
        beat("Do not write a range, because the next build can get a new version.", None,
             ["file"], [], [("file", "not 3.+", "danger")]),
    ], ("tip", "Do this", "Run the report in one of your projects. Who asked for the higher version?")),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Emma is at the left, and Gradle is on the laptop in the middle. The library for bag labels and the build file "
           "are at the right. The two lists, to compile and to run, are below.",
    "legend": [["a command", "req"], ["Gradle reads", "back"], ["a library brings a library", "msg"], ["Gradle writes a list", "write"]],
    "view": {"wide": [-275, -172, 550, 384], "phone": [-207, -186, 414, 396]},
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
