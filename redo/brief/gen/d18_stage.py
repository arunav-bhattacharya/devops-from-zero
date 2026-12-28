"""The stage of lesson d18, "Images, layers and versions": the map of the page in six steps, one for each part.

    python3 redo/brief/gen/d18_stage.py      writes redo/content/stage/d18.stage.json (only the object `stage`)

The film tells the story (videos/story/d18/STORYBOARD.md). The stage shows where each image is, and what moves between the places.
The office door belongs to the film only.

The map is a cross, the same places in each step:
  middle        the registry (in the part about layers: the image as a stack of layers)
  top left      Nina with her laptop
  bottom left   the image that she made (in the part about layers: the files of the shop)
  top right     server 1
  bottom right  server 2

A place is [u, v]: x = 14(u + v), y = 7(u - v). Each link stays on one axis. The outputs are measured (redo/brief/runs/d18).
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d18.stage.json"


def tower(*layers):
    """The layers from the top to the bottom: (name, material, tone)."""
    return {"layers": [{"name": n, "mat": m, "tone": t} for n, m, t in layers]}


BASE = [("app.py", "slab", "plain"), ("folder /app", "slab", "plain"), ("base: Python", "slab", "plain")]
MON = tower(("price rule", "slab", "plain"), *BASE)
STACK = {"hu": 34, "hv": 34, "t": 10, "gap": 20}
THINGS = {
    "foot": {"kind": "LinkPoint", "at": [0, 0], "phone": [0, 0]},
    "stack": {"kind": "Stack", "at": [-7, 7], "phone": [-7, 7], "name": "Image nailbox", "tag": "over", "opts": {**STACK, **MON}},
    "nina": {"kind": "Person", "at": [-12, 0], "phone": [-10, 0], "name": "Nina", "opts": person("Nina", hold="laptop")},
    "image": {"kind": "BigBox", "at": [0, -12], "phone": [0, -10], "name": "Image", "opts": {"label": 0}},
    "files": {"kind": "Docs", "at": [0, -12], "phone": [0, -10], "name": "Files of the shop"},
    "reg": {"kind": "Cabinet", "at": [0, 0], "phone": [0, 0], "name": "Registry", "opts": {"mat": "purple"}},
    "s1": {"kind": "Server", "at": [0, 12], "phone": [0, 10], "name": "Server 1", "opts": {"units": 2, "a": 44}},
    "s2": {"kind": "Server", "at": [12, 0], "phone": [10, 0], "name": "Server 2", "opts": {"units": 2, "a": 44}},
}
LINKS = {"ask": ["nina", "reg"], "push": ["image", "reg"], "one": ["reg", "s1"], "two": ["reg", "s2"], "build": ["nina", "foot"], "copy": ["files", "foot"], "ship": ["foot", "s2"]}
SLOTS = {
    "nina": {"wide": [-168, 6], "phone": [-140, 20]},
    "image": {"wide": [-168, 196], "phone": [-140, 180]},
    "reg": {"wide": [0, 92], "phone": [0, 88]},
    "s1": {"wide": [168, -168], "phone": [140, -152]},
    "s2": {"wide": [168, 196], "phone": [140, 180]},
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
    return {"title": title, "show": show, "set": sets, "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


ALL, ROADS = ["nina", "image", "reg", "s1", "s2"], ["ask", "push", "one", "two"]
STEPS = [
    step("Two prices, one name", ALL, ROADS, [
        beat("On Monday, Nina sends an image to the registry, and server 1 gets it.", "On Monday, Nina sends an image to the registry, and server one gets it.",
             ["s1"], [("push", "mine"), ("one", "mine", 1300)], [("image", "latest: 79 euros", "violet"), ("s1", "79 euros", "sand")], ("s2",)),
        beat("On Thursday, she sends a new image with the same name.", None,
             ["image"], [("push", "mine")], [("image", "latest: 89 euros", "violet")], ("s2",)),
        beat("The new server 2 gets the new image, and server 1 starts the old one again.", "The new server two gets the new image, and server one starts the old one again.",
             ["s2"], [("two", "mine")], [("s2", "89 euros", "sand"), ("s1", "79 euros", "sand")]),
        beat("Both servers say the same name, but a customer sees two prices.", None,
             ["s1", "s2"], [], [("s1", "latest: 79 euros", "danger"), ("s2", "latest: 89 euros", "danger")]),
    ], ("warn", "The trap", "The same name on two servers does not prove the same content.")),

    step("What is in an image", ["foot", "stack", "nina", "files", "s2"], ["build", "copy", "ship"], [
        beat("Each step of the build that changes files adds one layer to the image.", None,
             ["stack"], [("build", "req"), ("copy", "mine", 900)], [("nina", "docker build", "sand")]),
        beat("Then Nina copies photos into the image, and the next step deletes them.", None,
             ["stack"], [("build", "req")], [("nina", "RUN rm photos.zip", "sand")],
             stack=tower(("it hides them", "slab", "plain"), ("photos: 20 MB", "orange", "danger"), ("the shop", "slab", "plain"), ("base: Python", "slab", "plain"))),
        beat("The photos are only hidden, so they go with the image to each server.", None,
             ["s2"], [("ship", "mine")], [("s2", "20 MB for nothing", "danger")]),
        beat("A clean build has no such layer, and a new price changes only the top layer.", None,
             ["stack"], [("ship", "mine")], [("s2", "only 219 bytes travel", "mint"), ("nina", "docker build", "sand")], stack=tower(("new price rule", "green", "mint"), *BASE)),
    ], ("insight", "Key idea", "A later step cannot make a layer smaller. It can only hide a file.")),

    step("A tag is a label", ALL, ROADS, [
        beat("The tag latest is a label in the registry, and today it names the old image.", None,
             ["reg"], [("push", "mine")], [("reg", "latest: 79 euros", "sand"), ("image", "79 euros", "sand")], ("s1", "s2")),
        beat("Nina pushes a new image with this tag, and the label moves.", None,
             ["reg"], [("push", "mine")], [("reg", "latest: 89 euros", "violet"), ("image", "89 euros", "violet")], ("s1", "s2")),
        beat("Server 2 does not have the name, so it asks the registry.", "Server two does not have the name, so it asks the registry.",
             ["s2"], [("two", "back", 0, "back"), ("two", "mine", 1200)], [("s2", "89 euros", "mint")], ("s1",)),
        beat("Server 1 has the name already, so it does not ask at all.", "Server one has the name already, so it does not ask at all.",
             ["s1"], [], [("s1", "79 euros, no question", "danger"), ("s2", "89 euros", "mint")], off=["one"]),
    ], ("insight", "Key idea", "docker run asks the registry only when the name is missing.")),

    step("What a digest is", ALL, ROADS, [
        beat("Docker calculates a number from the content of the image: the digest.", None,
             ["image"], [("push", "mine")], [("image", "sha256:@NEW@...", "mint")], ("s1", "s2")),
        beat("One changed digit in one file gives a different digest.", None,
             ["image"], [], [("image", "sha256:@OLD@...", "sand")], ("s1", "s2")),
        beat("Now Nina asks the two servers for the digest, and not for the name.", None,
             ["nina"], [], [("nina", "docker images --digests", "sand"), ("image", "sha256:@NEW@...", "mint")]),
        beat("The digests are different, and this is the proof for the two prices.", None,
             ["s1", "s2"], [], [("s1", "latest is @OLD@...", "danger"), ("s2", "latest is @NEW@...", "danger")]),
    ], ("insight", "Key idea", "A digest comes from the content, so it cannot move to other content.")),

    step("The same content on each server", ALL, ROADS, [
        beat("The new image gets the version 1.1, and the push prints its digest.", "The new image gets the version one dot one, and the push prints its digest.",
             ["reg"], [("push", "mine")], [("reg", "1.1 is @NEW@...", "mint")]),
        beat("Nina starts server 1 with this digest, and it gets the one missing layer.", "Nina starts server one with this digest, and it gets the one missing layer.",
             ["s1"], [("one", "back", 0, "back"), ("one", "mine", 1200)], [("s1", "@@NEW@...: 89 euros", "mint")]),
        beat("Server 2 starts with the same digest, so the two prices are equal.", "Server two starts with the same digest, so the two prices are equal.",
             ["s2"], [("two", "back", 0, "back")], [("s1", "@@NEW@...: 89 euros", "mint"), ("s2", "@@NEW@...: 89 euros", "mint")]),
        beat("For the way back, she keeps the old digest in a file in Git.", None,
             ["nina"], [], [("nina", "old: @OLD@...", "sand")]),
    ], ("tip", "Do this", "Write the digest of each version down. It is your way back.")),

    step("When a tag is enough", ALL, ROADS, [
        beat("For a test on her own laptop, Nina uses only the tag.", None,
             ["nina"], [], [("nina", "a test: a tag", "sand")], ("reg", "s1", "s2"), off=ROADS),
        beat("For each release, she makes a new version and never pushes it two times.", None,
             ["image"], [("push", "mine")], [("image", "1.1, then 1.2", "violet")], ("s1", "s2")),
        beat("The servers with customers start the image with its digest.", None,
             ["s1", "s2"], [("one", "mine"), ("two", "mine")], [("s1", "the same digest", "mint"), ("s2", "the same digest", "mint")]),
        beat("So Alice sees one price, and each new server has the same content.", None,
             ["s1", "s2"], [], [("s1", "89 euros", "mint"), ("s2", "89 euros", "mint")]),
    ], ("tip", "Do this", "Write a version for people, and the digest for the servers.")),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. The registry is in the middle. Nina with her laptop is at the top left, and her image is at the bottom left. "
           "Server 1 is at the top right, and server 2 is at the bottom right. In the step about layers, the image stands in the middle as a stack of layers.",
    "legend": [["a command", "req"], ["layers of an image", "mine"], ["a question to the registry", "back"]],
    "view": {"wide": [-275, -200, 550, 424], "phone": [-207, -184, 414, 390]},
    "slots": SLOTS,
    "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": "end", "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    log = (OUT.parents[2] / "brief/runs/d18/film1.log").read_text()
    import re
    d = list(dict.fromkeys(re.findall(r"Digest: sha256:(\w{4})", log)))   # the old digest, then the new one
    OUT.write_text(json.dumps(STAGE, ensure_ascii=False, indent=1).replace("@OLD@", d[0]).replace("@NEW@", d[1]) + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if [w for w in n if not 6 <= w <= 16] else "")
