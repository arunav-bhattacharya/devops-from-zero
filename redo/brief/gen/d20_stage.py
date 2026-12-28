"""The stage of lesson d20, "Where the data of a container lives": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d20_stage.py      writes redo/content/stage/d20.stage.json (only the object `stage`)

The film tells the story (videos/story/d20/STORYBOARD.md). The stage shows where each part is and what moves between the parts.
The locker and the safe belong to the film only.

The map is a square on one point, the same places in each step:
  left     Nina with her laptop (her folder gets the copies)
  top      the container nailbox
  right    the container redis (in steps 1 and 2: the image; in step 7 for one sentence: the rented database)
  bottom   the volume nailbox-data
  middle   the bin for removed containers (in step 4: the list of names of the network)
The way of an order: Nina, nailbox, redis, volume. The way back of a backup: volume, Nina.

A place is [u, v]: x = 14(u + v), y = 7(u - v). Each link stays on one axis. The outputs are measured (redo/brief/runs/d20).
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d20.stage.json"
NINA = person("Nina", hold="laptop")
THINGS = {
    "nina": {"kind": "Person", "at": [-7, -7], "phone": [-5, -5], "name": "Nina", "opts": NINA},
    "app": {"kind": "Container", "at": [-7, 7], "phone": [-5, 5], "name": "nailbox", "tag": "over", "opts": {"mat": "blue"}},
    "redis": {"kind": "Container", "at": [7, 7], "phone": [5, 5], "name": "redis", "opts": {"mat": "orange"}},
    "image": {"kind": "BigBox", "at": [6, 7], "phone": [4, 5], "name": "Image", "opts": {"label": 0}},
    "vol": {"kind": "Cabinet", "at": [7, -7], "phone": [5, -5], "name": "Volume nailbox-data", "opts": {"mat": "green"}},
    "bin": {"kind": "Bin", "at": [0, 0], "phone": [0, 0], "name": "Removed"},
    "names": {"kind": "Signpost", "at": [0, 0], "phone": [0, 0], "name": "List of names", "opts": {"arms": [{"dir": "V", "on": True}, {"dir": "-U"}]}},
    "cloud": {"kind": "Server", "at": [5, 7], "phone": [3, 5], "name": "Rented database", "opts": {"units": 2, "a": 56, "mat": "purple"}},
}
LINKS = {"nina": ["nina", "app"], "net": ["app", "redis"], "mount": ["redis", "vol"], "copy": ["vol", "nina"], "from": ["image", "app"], "make": ["nina", "vol"], "out": ["app", "nina"]}
SLOTS = {
    "nina": {"wide": [-196, 86], "phone": [-140, 86]},
    "app": {"wide": [0, -160], "phone": [0, -140]},
    "redis": {"wide": [196, 78], "phone": [140, 76]},
    "image": {"wide": [182, 71], "phone": [126, 69]},
    "vol": {"wide": [0, 220], "phone": [0, 192]},
    "mid": {"wide": [0, 58], "phone": [0, 56]},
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


NEW = {"mat": "green"}
STEPS = [
    step("Restart is not remove", ["nina", "app", "bin", "image"], ["nina", "from"], [
        beat("Nina sends order 1042 to the shop, and the shop writes it to a file.", "Nina sends order ten forty-two to the shop, and the shop writes it to a file.",
             ["app"], [("nina", "mine")], [("app", "order 1042 is in the file", "mint")]),
        beat("She restarts the container, and the file is still there.", None,
             ["app"], [("nina", "req")], [("app", "restart: 1042 is there", "mint")]),
        beat("Then she removes the container, and the file goes away with it.", None,
             ["bin"], [("nina", "req")], [("mid", "1042 is gone too", "danger"), ("app", "removed", "danger")], ("app",)),
        beat("The new container has the same name, but it has no orders.", None,
             ["app"], [("nina", "req"), ("from", "msg", 1000)], [("app", "no orders", "danger")], app=NEW),
    ], ("warn", "The trap", "A restart is no test for an update, because an update removes the container.")),

    step("What only the container has", ["nina", "app", "image"], ["nina", "from", "out"], [
        beat("The container starts from an image, and the layers of the image never change.", None,
             ["image"], [("from", "msg")], [("image", "read-only", "violet")], off=["out"]),
        beat("So each file of the app goes into one thin layer on top.", None,
             ["app"], [], [("app", "writable layer", "sand")], off=["out"]),
        beat("This layer belongs to one container, and it holds the file with the orders.", None,
             ["app"], [], [("app", "/app/orders.txt", "sand")], off=["out"]),
        beat("Before Nina removes the container, she copies the file into her own folder.", None,
             ["nina"], [("out", "mine")], [("nina", "docker cp", "mint")], off=["nina"]),
    ], ("insight", "Key idea", "The writable layer goes away with its container.")),

    step("A volume and its mount", ["nina", "redis", "vol"], ["make", "mount"], [
        beat("Nina makes a volume, and Docker keeps it outside of all containers.", None,
             ["vol"], [("make", "req")], [("vol", "it has a name", "mint")]),
        beat("Then she starts Redis, and the volume gets the folder /data in this container.", "Then she starts Redis, and the volume gets the folder data in this container.",
             ["redis"], [("mount", "msg", 0, "back")], [("redis", "mount: /data", "sand")]),
        beat("Redis writes an order to this folder, and the order lands in the volume.", None,
             ["vol"], [("mount", "mine")], [("vol", "the order is here", "mint")], vol={"open": 2}),
        beat("A file in a different folder stays in the container, and nobody sees an error.", None,
             ["redis"], [], [("redis", "wrong folder: not safe", "danger")]),
    ], ("insight", "Key idea", "A volume is the storage. A mount is its place in one container.")),

    step("Two containers, one network", ["nina", "app", "redis", "names"], ["nina", "net"], [
        beat("The shop looks for its database at localhost, but this is only its own container.", None,
             ["app"], [], [("app", "no database at localhost", "danger")], off=["net"]),
        beat("Nina makes a network, and she puts the two containers into it.", None,
             ["app", "redis"], [("net", "req")], [("app", "in nailbox-net", "sand"), ("redis", "in nailbox-net", "sand")]),
        beat("In this network, Docker has a list with the name and the address of each container.", None,
             ["names"], [], [("mid", "redis = 172.24.0.2", "violet")]),
        beat("Now the shop asks for the name redis, and it finds the database.", None,
             ["redis"], [("net", "req"), ("net", "back", 1400, "back")], [("app", "the database answers", "mint")]),
    ], ("insight", "Key idea", "In a network that you make, the name of a container is its address.")),

    step("Replace the database", ["nina", "app", "redis", "vol", "bin"], ["nina", "net", "mount"], [
        beat("Order 1042 goes through the shop to Redis, and from there into the volume.", "Order ten forty-two goes through the shop to Redis, and from there into the volume.",
             ["vol"], [("nina", "mine"), ("net", "mine", 1100), ("mount", "mine", 2200)], [("vol", "1042 is here", "mint")], vol={"open": 2}),
        beat("Nina removes the container of Redis, and the shop has no database now.", None,
             ["bin"], [], [("app", "no database at redis", "danger")], ("redis",), off=["net", "mount"]),
        beat("But the volume does not go into the bin, and the order is still in it.", None,
             ["vol"], [], [("vol", "1042 is still here", "mint")], ("redis",), off=["net", "mount"]),
        beat("A new Redis gets the same volume and the same name, and the shop continues.", None,
             ["redis"], [("mount", "mine", 0, "back"), ("net", "back", 1300, "back")], [("app", "1042 hammer", "mint"), ("redis", "new container", "mint")], redis=NEW),
    ], ("tip", "Do this", "Keep the volume, the network and the name. Replace only the container.")),

    step("A volume is not a backup", ["nina", "app", "redis", "vol"], ["nina", "net", "mount", "copy", "make"], [
        beat("The volume is on one disk, and a dead disk takes all orders with it.", None,
             ["vol"], [], [("vol", "one disk, one copy", "danger")], off=["make"]),
        beat("Nina stops Redis, and packs the volume into one file in her folder.", None,
             ["nina"], [("copy", "mine")], [("nina", "orders.tgz", "mint"), ("redis", "stopped", "sand")], ("redis",), off=["make"]),
        beat("For a test, she removes the volume and makes a new, empty one.", None,
             ["vol"], [], [("vol", "new, and empty", "sand")], ("redis",), off=["copy"], vol={"open": 0}),
        beat("She unpacks the file into it, starts Redis, and order 1042 is there again.", "She unpacks the file into it, starts Redis, and order ten forty-two is there again.",
             ["vol"], [("make", "mine"), ("mount", "mine", 1500, "back")], [("vol", "1042 is back", "mint"), ("redis", "runs again", "mint")], off=["copy"], vol={"open": 2}),
    ], ("warn", "The limit", "A backup counts only after you got the data back one time."), vol={"open": 2}),

    step("When you need a volume", ["nina", "app", "redis", "vol"], ["nina", "net", "mount"], [
        beat("An app that keeps nothing needs no volume, so you can throw its container away.", None,
             ["app"], [("nina", "req"), ("nina", "back", 1200, "back")], [("app", "keeps nothing", "mint")], ("redis", "vol"), off=["net", "mount"]),
        beat("A database on one computer needs a volume, and a backup on a different computer.", None,
             ["redis", "vol"], [("mount", "mine")], [("vol", "volume and backup", "mint")], off=["net"]),
        beat("When a company lives from the data, many teams rent the database.", None,
             ["cloud"], [], [("vol", "not used", "sand")], ("vol",), ("cloud",), ("redis",), off=["net", "mount"]),
        beat("So the next update of the shop replaces one container, and all 1,042 orders stay.", "So the next update of the shop replaces one container, and all one thousand and forty-two orders stay.",
             ["app"], [("mount", "mine", 0, "back"), ("net", "back", 1200, "back")], [("app", "Nailbox 1.1, orders: 1042", "mint"), ("redis", "not replaced", "sand"), ("vol", "1,042 orders", "mint")], (), ("redis",), ("cloud",), app=NEW),
    ], ("tip", "Do this", "Test each update with a remove, not with a restart."), vol={"open": 2}),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Nina with her laptop is at the left. The container nailbox is at the top, the container redis is at the right, "
           "and the volume nailbox-data is at the bottom. A bin for removed containers is in the middle.",
    "legend": [["a command", "req"], ["an order", "mine"], ["an answer", "back"], ["a start", "msg"]],
    "view": {"wide": [-275, -180, 550, 420], "phone": [-207, -160, 414, 372]},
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
