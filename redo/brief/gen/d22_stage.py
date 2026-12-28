"""The stage of lesson d22, "An image that is ready for the world": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d22_stage.py      writes redo/content/stage/d22.stage.json (only the object `stage`)

The film tells the story (videos/story/d22/STORYBOARD.md). The stage shows what goes into the image, what stays outside, and who gets it.
The restaurant belongs to the film only.

The map, the same places in each step:
  middle        the image nailbox as a stack of layers, the base below
  top left      Helen with her laptop
  bottom left   the token, or the machine where a container runs
  bottom right  the package store, the first stage, or who gets the image: the stranger, the scan, the registry

A place is [u, v]: x = 14(u + v), y = 7(u - v). Each link ends at the point `foot` under the stack and stays on one axis.
The outputs are measured (redo/brief/runs/d22).
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d22.stage.json"
OLD, NEW, BAD, OK = "slab", "blue", "orange", "green"


def tower(names, mats):
    """The layers from the top to the bottom."""
    return {"layers": [{"name": n, "mat": m, "tone": "plain"} for n, m in zip(names, mats)]}


FIRST = ["rm pip.conf", "libraries", "pip.conf", "base: Python"]
ONE = ["app.py", "libraries", "base: Python"]
W, P = 13, 10
THINGS = {
    "foot": {"kind": "LinkPoint", "at": [0, 0], "phone": [0, 0]},
    "image": {"kind": "Stack", "at": [-7, 7], "phone": [-7, 7], "name": "Image nailbox", "tag": "over", "opts": {"hu": 34, "hv": 34, "t": 10, "gap": 20, **tower(FIRST, [OLD] * 4)}},
    "helen": {"kind": "Person", "at": [-W, 0], "phone": [-P, 0], "name": "Helen", "opts": person("Helen", hold="laptop")},
    "store": {"kind": "Shelf", "at": [W, 0], "phone": [P, 0], "name": "Package store"},
    "stage": {"kind": "Block", "at": [11, 0], "phone": [8, 0], "name": "First stage", "opts": {"mat": "blue", "label": "build"}},
    "key": {"kind": "Key", "at": [0, -W], "phone": [0, -P], "name": "Token"},
    "box": {"kind": "Container", "at": [0, -11], "phone": [0, -P], "name": "Container", "opts": {"mat": "blue"}},
    "server": {"kind": "Server", "at": [0, -W], "phone": [0, -P], "name": "Server"},
    "man": {"kind": "Person", "at": [W, 0], "phone": [9, 0], "name": "Stranger", "opts": {"role": "user", "cut": "short", "hair": "#4A4A50", "shirt": "#8A8D94", "wears": "jumper", "skin": "mid", "face": "left", "hold": "laptop"}},
    "scan": {"kind": "Lens", "at": [W, 0], "phone": [9, 0], "name": "Scan"},
    "registry": {"kind": "Cabinet", "at": [W, 0], "phone": [P, 0], "name": "Registry", "opts": {"mat": "green"}},
}
LINKS = {"cmd": ["helen", "foot"], "pkg": ["store", "foot"], "copy": ["stage", "foot"], "tok": ["key", "foot"], "run": ["foot", "box"], "pull": ["foot", "server"],
         "out": ["foot", "man"], "read": ["foot", "scan"], "push": ["foot", "registry"]}
SLOTS = {
    "helen": {"wide": [-182, 4], "phone": [-140, 25]},
    "low": {"wide": [-182, 176], "phone": [-140, 155]},
    "right": {"wide": [182, 176], "phone": [140, 155]},
    "image": {"wide": [0, 92], "phone": [0, 92]},
}


def beat(say, voice=None, mark=(), move=(), notes=(), dim=(), add=(), remove=(), off=(), **sets):
    return {"say": say, "voice": voice, "mark": list(mark), "move": [list(m) for m in move], "notes": [list(n) for n in notes],
            "dim": list(dim), "add": list(add), "remove": list(remove), "set": sets, "off": list(off)}


def step(title, show, links, beats, rule, **sets):
    out = []
    for b in beats:
        used, off = {m[0] for m in b["move"]}, b.pop("off")
        b["links"] = {i: "hide" if i in off else "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": ["foot", *show], "set": sets, "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


STEPS = [
    step("A token goes into the image", ["image", "helen", "key", "store"], ["cmd", "tok", "pkg"], [
        beat("The build of Helen copies a file with the token into the image.", None,
             ["key"], [("tok", "poison")], [("low", "pip.conf", "sand")], image=tower(FIRST, [OLD, OLD, BAD, OLD])),
        beat("With this token, pip gets a private library from the package store.", None,
             ["store"], [("pkg", "mine")], [("right", "nailbox-prices", "sand"), ("low", "pip.conf", "sand")]),
        beat("A later step deletes the file, and a container does not show it any more.", None,
             ["image"], [("cmd", "req")], [("image", "no such file", "sand")]),
        beat("When the token is public, Helen makes it invalid, and the store refuses it.", None,
             ["store"], [], [("right", "wrong token", "mint"), ("low", "the old token", "danger")]),
    ], ("tip", "Do this", "First make the token invalid. Then look for the reason.")),

    step("A delete only hides", ["image", "helen", "man"], ["cmd", "out"], [
        beat("One layer has the token, and a finished layer never changes.", None,
             ["image"], [("cmd", "req")], [("image", "layer 6 has the file", "danger")]),
        beat("The delete makes one more layer, with a mark that hides the file.", None,
             ["image"], [], [("image", "layer 9 has only a mark", "sand")], image=tower(FIRST, [NEW, OLD, BAD, OLD])),
        beat("The stranger downloads the image, and he gets all layers.", None,
             ["man"], [("out", "poison")], [("right", "10 layers", "sand")]),
        beat("He opens each layer, and he reads the token in one of them.", None,
             ["man"], [], [("right", "nbx-practice-4711", "danger")]),
    ], ("insight", "Key idea", "A container shows the top view. The image has everything below it too."), image=tower(FIRST, [OLD, OLD, BAD, OLD])),

    step("Keep the secret out", ["image", "helen", "key", "store"], ["cmd", "tok", "pkg"], [
        beat("With ARG, no layer has the token, but the history of the image has it.", None,
             ["image"], [("tok", "poison")], [("image", "TOKEN is in the history", "danger")]),
        beat("With a secret mount, Docker lends the file to one step of the build.", None,
             ["key"], [("tok", "mine")], [("low", "only for this step", "mint"), ("image", "a secret mount", "violet")], image=tower(ONE, [OLD, NEW, OLD])),
        beat("In this step, pip gets the private library, so the token works.", None,
             ["store"], [("pkg", "mine")], [("right", "nailbox-prices", "sand"), ("low", "only for this step", "mint")]),
        beat("The image has the library, and the token stays on the laptop.", None,
             ["image"], [], [("image", "no pip.conf", "mint"), ("low", "it stays here", "mint")], image=tower(ONE, [OK] * 3)),
    ], ("insight", "Key idea", "A secret mount leaves nothing in a layer or in the history."), image=tower(ONE, [OLD] * 3)),

    step("Two stages", ["image", "helen", "stage"], ["cmd", "copy"], [
        beat("In the first stage, pip puts all libraries into one folder.", None,
             ["stage"], [("cmd", "req")], [("right", "pip and /libs", "sand")]),
        beat("The second stage starts clean, with nothing but Python.", None,
             ["image"], [], [("image", "a new FROM", "violet")], image=tower(ONE[2:], [NEW])),
        beat("One line copies the folder over, and then the code comes in.", None,
             ["image"], [("copy", "mine")], [("right", "only /libs goes over", "mint")], image=tower(ONE, [NEW] * 3)),
        beat("Only the last stage becomes the image, and the first one stays here.", None,
             ["image"], [], [("image", "nailbox:1.2", "mint"), ("right", "stays on the laptop", "sand")], (), (), (), ["copy"], image=tower(ONE, [OK] * 3)),
    ], ("tip", "Do this", "Copy into the last stage by name, so nothing comes in by accident."), image=tower(ONE[2:], [OLD])),

    step("A normal user", ["image", "helen", "box"], ["cmd", "run"], [
        beat("A container starts from the image, and the app runs as root.", None,
             ["box"], [("run", "msg")], [("low", "uid=0(root)", "danger")]),
        beat("Root can change each file, so an attacker in the app can do it too.", None,
             ["box"], [], [("low", "app.py: changed", "danger")]),
        beat("Helen adds a normal user with a number, and builds again.", None,
             ["image"], [("cmd", "req")], [("image", "USER 10001", "violet")], image=tower(ONE, [OK] * 3)),
        beat("Now the app can read its code, but it cannot change it.", None,
             ["box"], [("run", "msg")], [("low", "Permission denied", "mint"), ("image", "USER 10001", "violet")]),
    ], ("insight", "Key idea", "A program needs only the rights for its own work."), image=tower(ONE, [OLD] * 3)),

    step("Known faults", ["image", "helen", "scan"], ["cmd", "read"], [
        beat("The scan reads each part of the image, and starts no container.", None,
             ["scan"], [("read", "mine")], [("right", "trivy", "sand")]),
        beat("It compares the parts with a list of known faults.", None,
             ["scan"], [], [("right", "3 faults with a repair", "danger")], image=tower(ONE, [OLD, BAD, OLD])),
        beat("All three are in one library, so Helen takes its new version.", None,
             ["image"], [("cmd", "req")], [("image", "Jinja2 3.1.6", "violet"), ("right", "0 faults with a repair", "mint")], image=tower(ONE, [OLD, OK, OLD])),
        beat("The faults in the base have no repair yet, so she builds again later.", None,
             ["image"], [], [("image", "233 with no repair", "sand"), ("right", "0 faults with a repair", "mint")]),
    ], ("warn", "The limit", "A scan does not find a fault that nobody reported."), image=tower(ONE, [OLD] * 3)),

    step("Two processors", ["image", "helen", "server", "registry"], ["cmd", "push", "pull"], [
        beat("This image has orders for the processor of the Mac, and the server cannot read them.", None,
             ["server"], [("pull", "poison")], [("low", "exec format error", "danger")]),
        beat("Helen builds two times, one time for each processor.", None,
             ["image"], [("cmd", "req")], [("image", "arm64 and amd64", "violet")], image=tower(ONE, [NEW] * 3)),
        beat("Both images go to a test registry, with one name.", None,
             ["registry"], [("push", "mine")], [("right", "nailbox:1.2", "mint")], registry={"open": 2}),
        beat("The server gets the image that fits, and the layers have no token.", None,
             ["server"], [("pull", "mine")], [("low", "amd64: it starts", "mint"), ("image", "no pip.conf", "mint")], image=tower(ONE, [OK] * 3)),
    ], ("tip", "Do this", "Open the layers one last time, as a stranger, before the image is public."), image=tower(ONE, [OLD] * 3)),

    step("When you need this", ["image", "helen", "key", "stage"], ["cmd", "tok", "copy", "push"], [
        beat("For a small test on the laptop, one simple stage is enough.", None,
             ["helen"], [("cmd", "req")], [("helen", "one FROM", "sand")], ("key", "stage"), (), (), ["push"]),
        beat("If the build needs a secret, Helen lends it to one step.", None,
             ["key"], [("tok", "mine")], [("low", "secret mount", "mint")], ("stage",), (), (), ["push"]),
        beat("If the build needs tools, they stay in a first stage.", None,
             ["stage"], [("copy", "mine")], [("right", "tools stay here", "mint"), ("low", "secret mount", "mint")], (), (), (), ["push"]),
        beat("If the image goes out, she scans it, and opens its layers first.", None,
             ["registry"], [("push", "mine")], [("right", "scanned and opened", "mint"), ("low", "secret mount", "mint")], (), ("registry",), ("stage",), ["copy"]),
    ], ("insight", "Key idea", "All that ever went into a layer goes out with the image."), image=tower(ONE, [OK] * 3)),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. The image nailbox stands in the middle as a stack of layers, with the base at the bottom. Helen with her laptop is at the top left. "
           "The token, a container or a server is at the bottom left. The package store, the first stage of the build, the stranger, the scan or the registry is at the bottom right.",
    "legend": [["a command", "req"], ["files", "mine"], ["a start", "msg"], ["a problem", "poison"]],
    "view": {"wide": [-279, -166, 558, 396], "phone": [-194, -166, 396, 376]},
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
