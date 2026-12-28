"""The stage of lesson d19, "A Dockerfile that builds in seconds": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d19_stage.py      writes redo/content/stage/d19.stage.json (only the object `stage`)

The film tells the story (videos/story/d19/STORYBOARD.md). The stage shows what Docker makes, keeps and leaves out.
The suitcase belongs to the film only.

The map, the same places in each step:
  middle        the image nailbox as a stack of layers, the base below
  top left      Ines with her laptop
  bottom left   her folder (the build context), or the container that starts from the image
  bottom right  the build cache

A place is [u, v]: x = 14(u + v), y = 7(u - v). Each link ends at the point `foot` under the stack and stays on one axis.
The outputs are measured (redo/brief/runs/d19).
"""
import json
import pathlib

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d19.stage.json"
INES = {"role": "engineer", "cut": "bob", "hair": "#2B2A2C", "shirt": "#7F93AE", "wears": "jumper", "skin": "light", "legs": "#4A4A58", "face": "right", "hold": "laptop"}
OLD, NEW, BAD, OK = "slab", "blue", "orange", "green"


def tower(names, mats, tones=None):
    """The layers from the top to the bottom."""
    tones = tones or ["plain"] * len(names)
    return {"layers": [{"name": n, "mat": m, "tone": t} for n, m, t in zip(names, mats, tones)]}


SLOW = ["libraries", "all files", "folder /app", "base: Python"]
FAST = ["all files", "libraries", "the list", "base: Python"]
THINGS = {
    "foot": {"kind": "LinkPoint", "at": [0, 0], "phone": [0, 0]},
    "image": {"kind": "Stack", "at": [-7, 7], "phone": [-7, 7], "name": "Image nailbox", "tag": "over", "opts": {"hu": 34, "hv": 34, "t": 10, "gap": 20, **tower(SLOW, [OLD] * 4)}},
    "ines": {"kind": "Person", "at": [-13, 0], "phone": [-10, 0], "name": "Ines", "opts": INES},
    "files": {"kind": "Docs", "at": [0, -13], "phone": [0, -10], "name": "Her folder"},
    "box": {"kind": "Container", "at": [0, -13], "phone": [0, -10], "name": "Container", "opts": {"mat": "blue"}},
    "cache": {"kind": "Cabinet", "at": [12, 0], "phone": [10, 0], "name": "Build cache", "opts": {"mat": "green"}},
}
LINKS = {"cmd": ["ines", "foot"], "copy": ["files", "foot"], "run": ["foot", "box"], "keep": ["foot", "cache"]}
SLOTS = {
    "ines": {"wide": [-182, 4], "phone": [-140, 25]},
    "low": {"wide": [-182, 176], "phone": [-140, 155]},
    "cache": {"wide": [168, 205], "phone": [140, 191]},
    "image": {"wide": [0, 92], "phone": [0, 92]},
}


def beat(say, voice=None, mark=(), move=(), notes=(), dim=(), add=(), remove=(), off=(), **sets):
    b = {"say": say, "voice": voice, "mark": list(mark), "move": [list(m) for m in move], "notes": [list(n) for n in notes],
         "dim": list(dim), "add": list(add), "remove": list(remove), "set": sets, "off": list(off)}
    return b


def step(title, show, links, beats, rule, **sets):
    out = []
    for b in beats:
        used, off = {m[0] for m in b["move"]}, b.pop("off")
        b["links"] = {i: "hide" if i in off else "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": ["foot", *show], "set": sets, "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


STEPS = [
    step("Find the slow step", ["image", "ines", "files"], ["cmd", "copy"], [
        beat("Ines changes one word in a file, and starts the build.", None,
             ["ines"], [("cmd", "req")], [("low", "one changed word", "sand")]),
        beat("Her files are in a low layer, so Docker makes this layer again.", None,
             ["image"], [("copy", "mine")], [("low", "one changed word", "sand")], image=tower(SLOW, [OLD, BAD, OLD, OLD])),
        beat("The libraries are above it, so Docker installs all of them again.", None,
             ["image"], [], [("image", "more than 10 seconds", "danger")], image=tower(SLOW, [BAD, BAD, OLD, OLD])),
        beat("The output of the build shows the time of each step, and one step is slow.", None,
             ["ines"], [("cmd", "back", 0, "back")], [("ines", "it is the install", "mint"), ("image", "more than 10 seconds", "danger")]),
    ], ("tip", "Do this", "Read the times in the output before you change a line.")),

    step("The lines of a Dockerfile", ["image", "ines", "files"], ["cmd", "copy"], [
        beat("The line FROM takes a finished image with Python as the base.", None,
             ["image"], [("cmd", "req")], [("image", "FROM", "violet")], image=tower(SLOW, [OLD, OLD, OLD, NEW])),
        beat("WORKDIR makes a folder, and COPY puts the files of Ines into it.", None,
             ["image"], [("copy", "mine")], [("image", "WORKDIR and COPY", "violet")], image=tower(SLOW, [OLD, NEW, NEW, NEW])),
        beat("RUN starts the install during the build, and this makes one more layer.", None,
             ["image"], [], [("image", "RUN", "violet")], image=tower(SLOW, [NEW, NEW, NEW, NEW])),
        beat("CMD only writes down the command that starts the shop later.", None,
             ["image"], [], [("image", "CMD: no new layer", "sand")]),
    ], ("insight", "Key idea", "RUN is for the build, and CMD is for the start of a container.")),

    step("The first build", ["image", "ines", "files"], ["cmd", "copy"], [
        beat("The dot at the end of the command names the folder of Ines.", None,
             ["files"], [("cmd", "req")], [("low", "build context", "violet")]),
        beat("Docker can take files only from this folder, and from no other place.", None,
             ["files"], [("copy", "mine")], [("low", "only these files", "sand")]),
        beat("When all steps are complete, the image gets its name and its version.", None,
             ["image"], [], [("image", "nailbox:1.0", "mint")], image=tower(SLOW, [NEW] * 4)),
        beat("A container starts from the image, and the page shows a wrong word.", None,
             ["box"], [("run", "msg")], [("low", "yuor", "danger"), ("image", "nailbox:1.0", "mint")], (), ("box",), ("files",), ["copy"]),
    ], ("warn", "The trap", "A forgotten dot at the end of the command stops the build with an error.")),

    step("What Docker keeps", ["image", "ines", "cache"], ["cmd", "keep"], [
        beat("Docker keeps the result of each step in the build cache.", None,
             ["cache"], [("keep", "mine")], [("cache", "4 results", "mint")], cache={"open": 2}),
        beat("At the next build, it asks at each step if something is new.", None,
             ["image"], [("cmd", "req")], [("image", "something new?", "violet")]),
        beat("When nothing is new, all results come from the cache in less than a second.", None,
             ["cache"], [("keep", "back", 0, "back")], [("image", "all steps cached", "mint")], image=tower(SLOW, [OK] * 4)),
        beat("One changed file makes its layer new, and each step above can read this file.", None,
             ["image"], [("cmd", "req")], [("image", "2 of 4 steps run again", "danger")], image=tower(SLOW, [BAD, BAD, OK, OK])),
    ], ("insight", "Key idea", "An old result can be wrong after a change below it, so all later steps run again."), cache={"open": 0}),

    step("The right order", ["image", "ines", "cache"], ["cmd", "keep"], [
        beat("Ines puts the list and the libraries below her own files.", None,
             ["image"], [("cmd", "req")], [("image", "files on top", "violet")], image=tower(FAST, [NEW] * 4)),
        beat("Now she changes one word, and only the top layer is new.", None,
             ["image"], [("cmd", "req")], [("image", "1 new layer", "mint")], image=tower(FAST, [NEW, OK, OK, OK])),
        beat("The libraries come from the cache, so the build takes some seconds at most.", None,
             ["cache"], [("keep", "back", 0, "back")], [("cache", "the libraries", "mint"), ("image", "1 new layer", "mint")], cache={"open": 2}),
        beat("A new library changes the list, so the install runs again, and this is correct.", None,
             ["image"], [("cmd", "req")], [("image", "the list is new", "sand")], image=tower(FAST, [NEW, NEW, NEW, OK])),
    ], ("tip", "Do this", "Copy the list, install the libraries, and copy the code last."), image=tower(FAST, [OLD] * 4)),

    step("What stays out", ["image", "ines", "files"], ["cmd", "copy"], [
        beat("The last step copies the full folder, also a file with a password.", None,
             ["files"], [("copy", "poison")], [("low", ".env with a password", "danger")], image=tower(FAST, [BAD, OK, OK, OK])),
        beat("The file .dockerignore names the things that must not go into the image.", "The file dot dockerignore names the things that must not go into the image.",
             ["files"], [("cmd", "mine")], [("low", ".env stays here", "mint")]),
        beat("Ines builds again, and the new top layer has no password in it.", None,
             ["image"], [("copy", "mine")], [("low", ".env stays here", "mint"), ("image", "nailbox:1.1", "mint")], image=tower(FAST, [NEW, OK, OK, OK])),
        beat("A container starts from the new image, and each word on the page is correct.", None,
             ["box"], [("run", "msg")], [("low", "the page is correct", "mint"), ("image", "nailbox:1.1", "mint")], (), ("box",), ("files",), ["copy"]),
    ], ("warn", "The limit", "The old image still has the password. Delete it, and change the password."), image=tower(FAST, [OK] * 4)),

    step("When to write a Dockerfile", ["image", "ines", "cache"], ["cmd", "keep"], [
        beat("For a finished program, Ines takes its finished image, and she builds nothing.", None,
             ["ines"], [], [("ines", "no Dockerfile", "sand")], ("image", "cache")),
        beat("For her own shop, she writes a Dockerfile and keeps it beside the code.", None,
             ["image"], [("cmd", "req")], [("image", "one Dockerfile", "mint"), ("ines", "her own shop", "sand")]),
        beat("Each change of the page makes only the top layer new.", None,
             ["image"], [("cmd", "req"), ("keep", "back", 900, "back")], [("image", "1 new layer", "mint")], image=tower(FAST, [NEW, OK, OK, OK])),
        beat("So twenty changes in a day cost her some seconds each.", None,
             ["ines"], [("cmd", "back", 0, "back")], [("ines", "no long wait", "mint")]),
    ], ("insight", "Key idea", "The things that change often come last."), image=tower(FAST, [OK] * 4)),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. The image nailbox stands in the middle as a stack of four layers, with the base at the bottom. Ines with her laptop is at the top left. "
           "Her folder, or the container, is at the bottom left. The build cache is at the bottom right.",
    "legend": [["a command", "req"], ["files, or a result", "mine"], ["an answer", "back"], ["a start", "msg"]],
    "view": {"wide": [-279, -166, 550, 396], "phone": [-198, -166, 414, 376]},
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
