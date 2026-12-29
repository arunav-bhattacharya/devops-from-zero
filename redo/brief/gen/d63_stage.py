"""The stage of lesson d63, "The software supply chain": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d63_stage.py      writes redo/content/stage/d63.stage.json (only the object `stage`)

The film tells the story (videos/story/d63/STORYBOARD.md). The stage shows what goes into the image, what is written about it, and who looks at it.
The jar of jam belongs to the film only.

The map, the same places in each step:
  middle        the image greenleaf as a stack: the code of Helen, the parts from other people, the base
  top left      Helen with her laptop
  bottom left   the stranger, the file with the versions, the list of parts, the keys, or the cluster behind its check
  bottom right  the package store, the scanner, or the registry

A place is [u, v]: x = 14(u + v), y = 7(u - v). Each link ends at the point `foot` under the stack and stays on one axis.
The outputs are measured (redo/brief/runs/d63).
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d63.stage.json"
OLD, NEW, BAD, OK = "slab", "blue", "orange", "green"
NAMES = ["app.py", "textfix", "other parts", "Linux, Python"]


def tower(*mats):
    """The layers from the top to the bottom."""
    return {"layers": [{"name": n, "mat": m, "tone": "plain"} for n, m in zip(NAMES, mats)]}


GREY, POISON, GOOD = tower(NEW, OLD, OLD, OLD), tower(NEW, BAD, OLD, OLD), tower(NEW, OK, OLD, OLD)
W, P = 13, 10
THINGS = {
    "foot": {"kind": "LinkPoint", "at": [0, 0], "phone": [0, 0]},
    "image": {"kind": "Stack", "at": [-7, 7], "phone": [-7, 7], "name": "Image greenleaf", "tag": "over", "opts": {"hu": 34, "hv": 34, "t": 10, "gap": 20, **GREY}},
    "helen": {"kind": "Person", "at": [-W, 0], "phone": [-P, 0], "name": "Helen", "opts": person("Helen", hold="laptop")},
    "store": {"kind": "Shelf", "at": [W, 0], "phone": [P, 0], "name": "Package store"},
    "man": {"kind": "Person", "at": [0, -W], "phone": [0, -P], "name": "Stranger", "opts": {"role": "user", "cut": "short", "hair": "#4A4A50", "shirt": "#8A8D94", "wears": "jumper", "skin": "mid", "face": "right", "hold": "laptop"}},
    "list": {"kind": "Docs", "at": [0, -W], "phone": [0, -P], "name": "List of parts"},
    "scan": {"kind": "Lens", "at": [W, 0], "phone": [9, 0], "name": "Scanner"},
    "lock": {"kind": "Form", "at": [0, -W], "phone": [0, -P], "name": "requirements", "opts": {"rows": [{}, {}, {}]}},
    "labels": {"kind": "Container", "at": [W, 0], "phone": [P, 0], "name": "Image labels", "opts": {"mat": "slab"}},
    "key": {"kind": "Key", "at": [0, -W], "phone": [0, -P], "name": "Private key"},
    "registry": {"kind": "Cabinet", "at": [W, 0], "phone": [P, 0], "name": "Registry", "opts": {"mat": "green"}},
    "gate": {"kind": "Gate", "at": [0, -7], "phone": [0, -5], "name": "", "opts": {"state": "closed"}},
    "node": {"kind": "Server", "at": [0, -14], "phone": [0, -10], "name": "Cluster"},
}
LINKS = {"cmd": ["helen", "foot"], "ask": ["lock", "foot"], "pkg": ["store", "foot"], "leak": ["foot", "man"], "list": ["foot", "list"], "scan": ["foot", "scan"], "sign": ["key", "foot"], "push": ["foot", "registry"], "run": ["foot", "gate"], "in": ["gate", "node"]}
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
    step("The build takes a poisoned part", ["image", "helen", "store", "man"], ["cmd", "pkg", "leak"], [
        beat("Helen builds the shop, and the build gets its parts from a store.", None,
             ["store"], [("cmd", "req"), ("pkg", "mine", 700)], [("right", "textfix 3.2.0", "sand")], ("man",), (), (), ["leak"]),
        beat("One part is poisoned, and it now stands in the image.", None,
             ["image"], [("pkg", "poison")], [("right", "textfix 3.2.0", "danger")], ("man",), (), (), ["leak"], image=POISON),
        beat("The part still does its job, so the test of the shop passes.", None,
             ["image"], [], [("image", "Ran 1 test: OK", "sand")], ("man",), (), (), ["leak"]),
        beat("In the live shop, it also sends each address to a stranger.", None,
             ["man"], [("leak", "poison")], [("low", "a copy of each address", "danger")]),
    ], ("warn", "The trap", "Your own code is clean, and the test says OK.")),

    step("Fixed versions close the way", ["image", "helen", "store", "lock"], ["cmd", "pkg", "ask"], [
        beat("Only app.py belongs to Helen, and 99 parts come from other people.", "Only app dot P Y belongs to Helen, and ninety-nine parts come from other people.",
             ["image"], [], [("image", "1 file and 99 parts", "sand")], image=GREY),
        beat("Her file says: any version 3, so the build takes the newest one.", "Her file says, any version three, so the build takes the newest one.",
             ["store"], [("ask", "req"), ("pkg", "poison", 700)], [("low", "textfix==3.*", "danger"), ("right", "3.2.0 is the newest", "danger")], image=POISON),
        beat("Now a list names each part with its exact version and its hash.", None,
             ["lock"], [("cmd", "req")], [("low", "textfix==3.1.0", "mint")]),
        beat("The build gets the good version, and it refuses a changed file.", None,
             ["image"], [("pkg", "mine")], [("right", "textfix 3.1.0", "mint"), ("low", "textfix==3.1.0", "mint")], image=GOOD),
    ], ("tip", "Do this", "Write the exact version and the hash of each part into Git.")),

    step("A list for each image", ["image", "helen", "list", "labels"], ["cmd", "list"], [
        beat("Helen starts syft for the image of three days ago.", None,
             ["image"], [("cmd", "req")], [("image", "greenleaf:1.4.0", "sand")]),
        beat("Syft reads the image and writes a list of its parts, the SBOM.", "Sift reads the image and writes a list of its parts, the S bom.",
             ["list"], [("list", "mine")], [("low", "99 parts", "sand"), ("image", "greenleaf:1.4.0", "sand")]),
        beat("One line of the list names the poisoned part and its version.", None,
             ["list"], [], [("low", "textfix@3.2.0", "danger")]),
        beat("With four lists, one search finds the two bad images.", None,
             ["labels"], [], [("low", "2 of 4 images", "danger"), ("right", "it has the part too", "danger")], labels={"mat": "orange"}),
    ], ("insight", "Key idea", "With a list for each image, a warning is only a search."), image=POISON),

    step("What the scanner knows", ["image", "helen", "list", "scan"], ["cmd", "list", "scan"], [
        beat("The scanner gets the list, and it does not need the image.", None,
             ["scan"], [("list", "mine", 0, "back"), ("scan", "mine", 800)], [("right", "trivy", "sand")]),
        beat("It finds a known fault in Flask, with a repair.", None,
             ["scan"], [], [("right", "Flask: take 3.1.3", "mint")]),
        beat("It says nothing about textfix, although this part is poisoned.", None,
             ["image"], [], [("image", "textfix: no message", "danger"), ("right", "Flask: take 3.1.3", "mint")]),
        beat("So Helen waits seven days before she takes a new version.", None,
             ["helen"], [("cmd", "req")], [("helen", "wait 7 days", "violet")]),
    ], ("warn", "The limit", "A clean scan means: no known fault."), image=POISON),

    step("A seal for one exact image", ["image", "helen", "key", "registry"], ["cmd", "sign", "push"], [
        beat("Helen pushes the good image, and she gets its digest.", None,
             ["registry"], [("push", "mine")], [("right", "sha256:...", "sand")], registry={"open": 2}),
        beat("Cosign signs this digest with the private key.", None,
             ["key"], [("cmd", "req"), ("sign", "msg", 700)], [("low", "it stays with Helen", "sand"), ("right", "sha256:...", "sand")]),
        beat("The signature goes into the registry, beside the image.", None,
             ["registry"], [("push", "msg")], [("right", "image and signature", "mint")]),
        beat("The poisoned image can also get a correct signature.", None,
             ["image"], [], [("image", "signed, and still bad", "danger")], image=POISON),
    ], ("insight", "Key idea", "The signature says who. The list of parts says what."), image=GOOD),

    step("The cluster looks for the seal", ["image", "helen", "registry", "gate", "node"], ["cmd", "push", "run", "in"], [
        beat("Kyverno stands at the entrance of the cluster, with the public key.", None,
             ["gate"], [], [("low", "only signed images", "sand")]),
        beat("A strange image has no signature, so no Pod starts.", None,
             ["gate"], [("run", "poison")], [("low", "denied the request", "danger"), ("image", "greenleaf:1.4.2", "danger")], image=tower(BAD, BAD, BAD, OLD)),
        beat("The shop has the signature of Helen, so it comes in.", None,
             ["node"], [("run", "mine"), ("in", "mine", 900)], [("low", "pod/shop created", "mint"), ("image", "greenleaf:1.4.1", "mint")], image=GOOD, gate={"state": "open"}),
        beat("The Pod now names the image with its digest.", None,
             ["node"], [], [("low", "1.4.1@sha256:...", "mint")]),
    ], ("insight", "Key idea", "A check that each Pod must pass is better than a good intention."), image=GOOD),

    step("How much do you need?", ["image", "helen", "list", "registry"], ["cmd", "list", "push"], [
        beat("For a small tool of your own, fixed versions and a scan are enough.", None,
             ["image"], [("cmd", "req")], [("helen", "fixed versions", "mint")], ("list", "registry")),
        beat("If customers trust you with data, keep a list for each version.", None,
             ["list"], [("list", "mine")], [("low", "one list for each image", "mint"), ("helen", "fixed versions", "mint")], ("registry",)),
        beat("If many people can start images, sign them, and let the cluster check.", None,
             ["registry"], [("push", "mine")], [("right", "signed", "mint"), ("low", "one list for each image", "mint")]),
    ], ("tip", "Do this", "Make the list of one image that you run today."), image=GOOD),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. The image greenleaf stands in the middle as a stack: the code of Helen, the part textfix, the other parts, and the base. Helen with her laptop is at the top left. "
           "The stranger, the file with the versions, the list of parts, the private key, or the cluster behind its check is at the bottom left. The package store, a second image, the scanner or the registry is at the bottom right.",
    "legend": [["a command", "req"], ["files", "mine"], ["a signature", "msg"], ["a problem", "poison"]],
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
