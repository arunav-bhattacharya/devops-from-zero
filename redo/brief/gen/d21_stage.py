"""The stage of lesson d21, "One file for all containers": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d21_stage.py      writes redo/content/stage/d21.stage.json (only the object `stage`)

The film tells the story (videos/story/d21/STORYBOARD.md). The stage shows where each part runs and what moves between the parts.
The orchestra belongs to the film only.

The map is a square on one point, the same places in each step (the same places as in d20):
  left     Kate with her laptop
  top      the container web (the app)
  right    the container redis
  bottom   the volume nailbox_orders
  middle   (a little to the left) what the part is about: the file, the time, the check (a gate), Docker Engine, other servers

A place is [u, v]: x = 14(u + v), y = 7(u - v). Each link stays on one axis. The outputs are measured (redo/brief/runs/d21).
"""
import json
import pathlib

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d21.stage.json"
KATE = {"role": "engineer", "cut": "long", "hair": "#C2A27E", "shirt": "#4C5B7A", "wears": "jumper", "glasses": True, "skin": "light", "face": "right", "hold": "laptop"}
MID = {"at": [-3, -3], "phone": [-2, -2]}   # left of the centre, so that its name does not stand on a link
THINGS = {
    "kate": {"kind": "Person", "at": [-7, -7], "phone": [-5, -5], "name": "Kate", "opts": KATE},
    "app": {"kind": "Container", "at": [-7, 7], "phone": [-5, 5], "name": "web", "tag": "over", "opts": {"mat": "blue"}},
    "redis": {"kind": "Container", "at": [7, 7], "phone": [5, 5], "name": "redis", "opts": {"mat": "orange"}},
    "vol": {"kind": "Cabinet", "at": [7, -7], "phone": [5, -5], "name": "Volume nailbox_orders", "opts": {"mat": "green"}},
    "file": {"kind": "Docs", **MID, "name": "compose.yaml"},
    "time": {"kind": "Hourglass", **MID, "name": "Eight seconds"},
    "check": {"kind": "Gate", **MID, "name": "Health check", "opts": {"state": "closed"}},
    "engine": {"kind": "Server", **MID, "name": "Docker Engine", "opts": {"units": 1, "a": 36}},
    "many": {"kind": "Server", "at": [0, 0], "phone": [0, 0], "name": "Many servers", "opts": {"units": 2, "a": 40, "mat": "purple"}},
}
LINKS = {"kate": ["kate", "app"], "net": ["app", "redis"], "mount": ["redis", "vol"], "vol": ["kate", "vol"]}
SLOTS = {
    "kate": {"wide": [-196, 86], "phone": [-140, 86]},
    "app": {"wide": [0, -160], "phone": [0, -140]},
    "redis": {"wide": [196, 78], "phone": [140, 76]},
    "vol": {"wide": [0, 220], "phone": [0, 192]},
    "mid": {"wide": [-84, 74], "phone": [-56, 80]},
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


STEPS = [
    step("Started, and not there", ["kate", "app", "redis", "vol"], ["kate", "net", "mount"], [
        beat("Kate gives one command, and Docker starts the two containers.", None,
             ["app", "redis"], [("kate", "req")], [("app", "Started", "mint"), ("redis", "Started", "mint")]),
        beat("Redis begins to read two million orders from its volume.", None,
             ["redis"], [("mount", "mine", 0, "back")], [("redis", "it reads its data", "sand")], vol={"open": 2}),
        beat("The app asks Redis for the catalogue, and it gets no good answer.", None,
             ["app"], [("net", "req"), ("net", "back", 1300, "back")], [("app", "no good answer", "danger")]),
        beat("So the app ends, and the browser of the customer finds no page.", None,
             ["app"], [], [("app", "Exited (1)", "danger")], ("app",), off=["net"]),
    ], ("warn", "The trap", "Docker says Started when the program starts, not when it can answer.")),

    step("One file, two services", ["kate", "app", "redis", "vol", "file"], ["net", "mount"], [
        beat("The file has one entry for each container: the services web and redis.", None,
             ["file"], [], [("app", "service web", "sand"), ("redis", "service redis", "sand")]),
        beat("The volume is in the file too, with the name orders.", None,
             ["vol"], [("mount", "mine")], [("vol", "orders:/data", "sand")]),
        beat("The network is not in the file, because Compose makes it by itself.", None,
             ["app", "redis"], [("net", "req")], [("mid", "nailbox_default", "violet")]),
        beat("In this network, the app finds Redis by the name of its service.", None,
             ["redis"], [("net", "req"), ("net", "back", 1300, "back")], [("app", "REDIS_HOST: redis", "mint")]),
    ], ("insight", "Key idea", "The file says what must be there. Compose finds the commands.")),

    step("Up, look, down", ["kate", "app", "redis", "vol", "file"], ["kate", "net", "mount"], [
        beat("With up, Compose makes each thing of the file that is not there yet.", None,
             ["file"], [("kate", "req")], [("kate", "docker compose up -d", "sand")]),
        beat("With ps, Kate sees the state of the two containers.", "With P S, Kate sees the state of the two containers.",
             ["app", "redis"], [("kate", "back", 0, "back")], [("kate", "docker compose ps", "sand"), ("app", "Up", "mint"), ("redis", "Up", "mint")]),
        beat("With down, the two containers and the network go away.", None,
             ["kate"], [("kate", "req")], [("kate", "docker compose down", "sand"), ("app", "removed", "danger"), ("redis", "removed", "danger")], ("app", "redis"), off=["net", "mount"]),
        beat("The volume stays, so the next start finds all orders again.", None,
             ["vol"], [], [("vol", "the orders are here", "mint")], ("app", "redis"), off=["net", "mount"], vol={"open": 2}),
    ], ("tip", "Do this", "After a change in the file, type up again. Compose replaces only what changed.")),

    step("Started is not ready", ["kate", "app", "redis", "vol", "time"], ["net", "mount"], [
        beat("The short form of depends_on waits until the container of Redis runs.", "The short form of depends on waits until the container of Redis runs.",
             ["redis"], [], [("redis", "the container runs", "mint")], ("app",), off=["net"]),
        beat("Redis runs in less than a second, but it still reads its orders.", None,
             ["time"], [("mount", "mine", 0, "back")], [("redis", "not ready", "danger")], ("app",), off=["net"], vol={"open": 2}),
        beat("The app starts now, asks too early, and ends.", None,
             ["app"], [("net", "req"), ("net", "back", 1200, "back")], [("app", "Exited (1)", "danger")]),
        beat("About seven seconds later Redis is ready, and nobody asks any more.", None,
             ["redis"], [], [("redis", "ready", "mint")], ("app",), off=["net"]),
    ], ("insight", "Key idea", "Started and ready are two moments. More data makes the gap larger.")),

    step("The health check", ["kate", "app", "redis", "vol", "check"], ["net", "mount"], [
        beat("Docker runs a small check in the container of Redis, each two seconds.", None,
             ["check"], [], [("redis", "ping, then grep", "sand")], ("app",), off=["net"]),
        beat("Redis still loads, so the check ends with 1, and the app must wait.", "Redis still loads, so the check ends with one, and the app must wait.",
             ["check"], [("mount", "mine", 0, "back")], [("mid", "1: starting", "danger")], ("app",), off=["net"], vol={"open": 2}),
        beat("Then Redis answers PONG, and the check ends with 0.", "Then Redis answers pong, and the check ends with zero.",
             ["check"], [], [("mid", "0: healthy", "mint")], ("app",), off=["net"], check={"state": "open"}),
        beat("Only now Compose starts the app, and the app gets its catalogue.", None,
             ["app"], [("net", "req"), ("net", "back", 1300, "back")], [("app", "tools: 3, orders: 2000000", "mint")]),
    ], ("tip", "Do this", "Write a check that reads the answer, and wait for service_healthy.")),

    step("Stop and restart", ["kate", "app", "redis", "vol", "engine"], ["kate", "net", "mount", "vol"], [
        beat("Redis stops in the middle of the day, and the page says: no database.", None,
             ["redis"], [("kate", "back", 0, "back")], [("redis", "Exited (0)", "danger"), ("app", "no database at redis", "danger")], ("redis",), off=["net", "mount", "vol"]),
        beat("Docker Engine starts the container again, because the file has a restart policy.", None,
             ["engine"], [("mount", "mine", 800, "back")], [("redis", "started again", "mint")], off=["net", "vol"]),
        beat("The app did not end, so its next question gets an answer.", None,
             ["app"], [("net", "req"), ("net", "back", 1200, "back")], [("app", "orders: 2000000", "mint")], off=["vol"]),
        beat("But down with the option -v also deletes the volume, with all orders.", "But down with the option minus V also deletes the volume, with all orders.",
             ["vol"], [("vol", "req")], [("vol", "deleted", "danger"), ("app", "removed", "danger"), ("redis", "removed", "danger")], ("app", "redis", "vol"), (), ("engine",), off=["kate", "net", "mount"], vol={"open": 0}),
    ], ("warn", "The limit", "The start order helps only at the start. Later, the app must ask again."), vol={"open": 2}),

    step("When Compose is enough", ["kate", "app", "redis", "vol"], ["kate", "net", "mount"], [
        beat("One container with no database needs only one docker run command.", None,
             ["app"], [("kate", "req")], [("app", "docker run", "sand")], ("redis", "vol"), off=["net", "mount"]),
        beat("Two or more containers on one computer are the normal case for Compose.", None,
             ["app", "redis"], [("net", "req"), ("mount", "mine", 900)], [("app", "one project", "mint")]),
        beat("But when this computer dies, the full project stops with it.", None,
             ["app", "redis"], [], [("app", "stopped", "danger"), ("redis", "stopped", "danger"), ("vol", "one disk", "danger")], ("app", "redis", "vol"), off=["net", "mount"]),
        beat("An app that must stay open then needs many servers, and a system such as Kubernetes.", None,
             ["many"], [], [], ("app", "redis", "vol"), ("many",), off=["kate", "net", "mount"]),
    ], ("tip", "Do this", "Use Compose for each project with two or more containers on one computer.")),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Kate with her laptop is at the left. The container web is at the top, the container redis is at the right, "
           "and the volume nailbox_orders is at the bottom. The thing in the middle changes: the file, the time, the health check, Docker Engine.",
    "legend": [["a command or a question", "req"], ["orders", "mine"], ["an answer", "back"]],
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
