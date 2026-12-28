"""The lesson diagram of d02, "Set up your laptop": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d02_stage.py      writes redo/content/stage/d02.stage.json (only the object `stage`)

The map, the same places in each step:
  left           Mia, who types the commands and gets the answers
  middle         the shell on her laptop
  right          the PATH, the list of folders (part 3: the internet with the tools; part 6: GitHub)
  below left     the folder /usr/bin of Apple (parts 5 and 6: the folder of the project)
  below right    the folder of Homebrew (part 4: the engine of Docker; part 5: the virtual environment)
An open drawer means: the shell looks into this folder now, or finds the tool there.

The flat of the film is not in the diagram. All numbers come from redo/brief/runs/d02. Places: see d38_stage.py.
"""
import json
import pathlib

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d02.stage.json"

MIA = {"role": "engineer", "cut": "long", "hair": "#5A3A26", "shirt": "#C98B5E", "face": "right", "hold": "none"}
POST = ["post", "pl", "pd", "p1", "p2"]
THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "Shell", "opts": {"on": "laptop"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "mia": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Mia", "opts": MIA},
    "list": {"kind": "Form", "at": [2, 13], "phone": [0, 10], "name": "PATH", "opts": {"scale": 1.35, "rows": [{"label": "apple"}]}},
    "net": {"kind": "Server", "at": [2, 12], "phone": [0, 10], "name": "Internet", "opts": {"units": 3, "a": 56, "mat": "purple"}},
    "hub": {"kind": "Server", "at": [2, 12], "phone": [0, 10], "name": "GitHub", "opts": {"units": 3, "a": 56, "mat": "purple"}},
    "apple": {"kind": "Cabinet", "at": [1, -11], "phone": [1, -10], "name": "Folder of Apple"},
    "brew": {"kind": "Cabinet", "at": [11, -1], "phone": [10, -1], "name": "Folder of Homebrew", "opts": {"mat": "green"}},
    "proj": {"kind": "Cabinet", "at": [1, -11], "phone": [1, -10], "name": "hello-devops"},
    "venv": {"kind": "Cabinet", "at": [11, -1], "phone": [10, -1], "name": "Folder .venv", "opts": {"mat": "green"}},
    "engine": {"kind": "ClusterNode", "at": [11, -1], "phone": [10, -1], "name": "Docker engine"},
}
LINKS = {
    "mia": ["mia", "pl", "both"], "list": ["pd", "list", "both"], "net": ["net", "pd"], "hub": ["pd", "hub"], "apple": ["p1", "apple", "both"], "brew": ["p2", "brew", "both"],
    "proj": ["p1", "proj", "both"], "venv": ["p2", "venv", "both"], "engine": ["p2", "engine", "both"],
}
SLOTS = {
    "mia": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "right": {"wide": [210, 20], "phone": [140, 27]},
    "left2": {"wide": [-140, 194], "phone": [-126, 190]},
    "right2": {"wide": [140, 194], "phone": [126, 190]},
}
OLD = {"rows": [{"label": "apple"}]}
NEW = {"rows": [{"label": "brew", "mark": "ok"}, {"label": "apple"}]}
VENV = {"rows": [{"label": ".venv", "mark": "ok"}, {"label": "brew"}, {"label": "apple"}]}
ENGINE = lambda pods, off=False: {"pods": pods, "kubelet": False, "off": off}


def beat(say, voice=None, mark=(), move=(), notes=(), off=(), **sets):
    b = {"say": say}
    if voice:
        b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes])
    b["set"], b["off"] = sets, list(off)
    return b


def step(title, show, beats, rule, **sets):
    links, out = [i for i in show if i in LINKS], []
    for b in beats:
        used, off = {m[0] for m in b["move"]}, b.pop("off")
        b["links"] = {i: "hide" if i in off else "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": POST + show, "set": sets, "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


STEPS = [
    step("Done, but not found", ["mia", "list", "apple", "brew"], [
        beat("The setup script puts the tool gh into the folder of Homebrew.", "The setup script puts the tool G H into the folder of Homebrew.",
             ["brew"], [], [("right2", "gh is here", "mint")], off=["brew"], brew={"open": 1}),
        beat("Mia types gh, and the shell looks at its list of folders.", "Mia types G H, and the shell looks at its list of folders.",
             ["list"], [("mia", "req"), ("list", "back", 1100, "back")], [("right", "only old folders", "sand")], off=["brew"]),
        beat("The folder of Homebrew is not on this list, so the shell never looks there.", None,
             ["apple"], [("apple", "back", 0, "back")], [("left2", "no gh here", "danger")], off=["brew"], apple={"open": 1}),
        beat("Then it answers with an error, and the tool is still on the disk.", None,
             ["mia"], [("mia", "msg", 0, "back")], [("mia", "not found", "danger")], off=["brew"], apple={"open": 0}),
    ], ("warn", "The trap", "The word done means that the files are on the disk. It does not mean that your shell finds them."),
        list=OLD),

    step("How the shell finds a tool", ["mia", "list", "apple", "brew"], [
        beat("Each new window gets its own copy of the list when it starts.", None,
             ["list"], [("list", "back", 0, "back")], [("post", "a new window", "sand")], off=["brew"]),
        beat("One line of Homebrew puts its folder at the start of the list.", None,
             ["list"], [("mia", "req"), ("list", "req", 1100)], [("right", "a new first folder", "mint")], list=NEW),
        beat("Now the shell looks there first, and gh answers with its version.", "Now the shell looks there first, and G H answers with its version.",
             ["brew"], [("brew", "back", 0, "back"), ("mia", "msg", 1300, "back")], [("right2", "gh is here", "mint"), ("mia", "gh 2.105.0", "mint")], brew={"open": 1}),
        beat("The name git is in the two folders, and the first one wins.", None,
             ["brew", "apple"], [("brew", "back", 0, "back")], [("right2", "git 2.56.0 starts", "mint"), ("left2", "git 2.54.0 waits", "sand")]),
    ], ("insight", "Key idea", "The shell goes through the list in order, and it takes the first tool with the name."),
        list=OLD),

    step("Install and check", ["mia", "net", "apple", "brew"], [
        beat("Mia types one line, brew install, with the names of four tools.", None,
             ["mia"], [("mia", "req")], [("post", "brew install", "violet")], off=["apple"]),
        beat("Homebrew gets the tools from the internet and puts them into its folder.", None,
             ["brew"], [("net", "mine"), ("brew", "mine", 1200)], [("right2", "4 new tools", "mint")], off=["apple"], brew={"open": 1}),
        beat("Then she asks each tool for its version, one after the other.", None,
             ["mia"], [("mia", "req"), ("brew", "back", 1000, "back")], [("post", "--version", "violet")], off=["apple"]),
        beat("Each answer proves that the shell finds the tool and can start it.", None,
             ["mia"], [("mia", "msg", 0, "back")], [("mia", "4 answers", "mint")], off=["apple"]),
    ], ("tip", "Do this", "Check each tool directly after you install it.")),

    step("Docker works too", ["mia", "net", "apple", "engine"], [
        beat("The shell finds the command docker in its folder, and docker answers with its version.", None,
             ["mia"], [("mia", "req"), ("apple", "back", 1000, "back"), ("mia", "msg", 2000, "back")], [("mia", "Docker 29.5.3", "mint"), ("left2", "docker is here", "mint")], off=["net"], apple={"open": 1}),
        beat("But the engine is off, so no container can start.", None,
             ["engine"], [("engine", "req")], [("right2", "the engine is off", "danger"), ("mia", "failed to connect", "danger")], off=["net"]),
        beat("Mia opens Docker Desktop, and the engine starts on a small Linux computer.", None,
             ["engine"], [("engine", "req")], [("right2", "it runs on Linux", "mint"), ("mia", "tries again", "sand")], off=["net"], engine=ENGINE([])),
        beat("Docker gets Redis, a small database, from the internet, and starts it in a container.", None,
             ["engine"], [("net", "mine"), ("engine", "mine", 900), ("engine", "back", 1900, "back"), ("mia", "msg", 2700, "back")], [("right2", "a container with Redis", "mint"), ("mia", "Redis 8.10.3", "mint")], engine=ENGINE(["new"])),
    ], ("insight", "Key idea", "When a version says too little, give the tool one small, real job."),
        engine=ENGINE([], True), apple={"name": "Folder of docker"}),

    step("Your first project", ["mia", "list", "proj", "venv"], [
        beat("Mia puts five files into the folder of her project.", None,
             ["proj"], [("proj", "mine")], [("left2", "5 files", "sand")], off=["venv"], proj={"open": 1}),
        beat("Then she makes a virtual environment, a folder for the packages of this project.", None,
             ["venv"], [("mia", "req"), ("venv", "mine", 1000)], [("right2", "Flask and pytest", "mint")], venv={"open": 1}),
        beat("When she switches it on, this folder goes to the start of the list.", None,
             ["list"], [("list", "req")], [("right", ".venv is first", "mint")], list=VENV),
        beat("So the shell finds pytest, and the three tests pass.", "So the shell finds pie test, and the three tests pass.",
             ["mia"], [("venv", "back", 0, "back"), ("mia", "msg", 1200, "back")], [("mia", "3 passed", "mint")]),
    ], ("insight", "Key idea", "A virtual environment is one more folder on the same list."),
        list=NEW),

    step("On GitHub", ["mia", "hub", "proj", "brew"], [
        beat("Git saves the five files as one commit, on the laptop of Mia.", None,
             ["proj"], [("mia", "req"), ("proj", "write", 1000)], [("left2", "the first commit", "mint")], off=["brew"]),
        beat("Then she types gh, the tool that the shell did not find in the morning.", "Then she types G H, the tool that the shell did not find in the morning.",
             ["brew"], [("mia", "req"), ("brew", "back", 1000, "back")], [("right2", "gh is here", "mint")], brew={"open": 1}),
        beat("It makes an empty repository on GitHub, and saves its address as the remote.", None,
             ["hub"], [("hub", "req")], [("right", "new, and empty", "sand"), ("post", "the remote is origin", "violet")]),
        beat("The push sends the commit there, and now two places have the history.", None,
             ["hub", "proj"], [("proj", "write", 0, "back"), ("hub", "write", 1100)], [("right", "the first commit", "mint")]),
    ], ("insight", "Key idea", "A remote is the saved address of a second copy."),
        proj={"open": 1}),

    step("Dos and don’ts", ["mia", "list", "apple", "brew"], [
        beat("After the next setup, Mia opens a new window, and it has the new list.", None,
             ["list"], [("list", "back", 0, "back")], [("post", "a new window", "mint")]),
        beat("She asks each tool for its version, and she reads the number.", None,
             ["brew"], [("mia", "req"), ("brew", "back", 1000, "back")], [("right2", "each tool answers", "mint")], brew={"open": 1}),
        beat("If a tool is not found, she looks for its file before she installs again.", None,
             ["mia"], [("mia", "msg", 0, "back")], [("mia", "is the file there?", "sand")]),
        beat("Then she repairs the list, because the list is the usual cause.", None,
             ["list"], [("mia", "req"), ("list", "req", 1000)], [("right", "repair this first", "mint")]),
    ], ("tip", "Do this", "Type the version command of each tool that you use. Write down each one with no answer."),
        list=NEW),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Mia is at the left, and the shell of her laptop is in the middle. The list of folders, the PATH, is "
           "at the right. The folder of Apple and the folder of Homebrew are below.",
    "legend": [["a command", "req"], ["a look or an answer", "back"], ["files", "mine"], ["a message", "msg"], ["a commit", "write"]],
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
