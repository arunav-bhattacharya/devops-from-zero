"""The lesson diagram of d14, "A server with no open door": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d14_stage.py      writes redo/content/stage/d14.stage.json (only the object `stage`)

The map, the same places in each step:
  centre              the server
  left               Emma with her laptop
  left, front         Session Manager, between Emma and the server
  left, back          the internet: the stranger
  right, back         what the server gets: the image, the bucket with the app files
  right, front        what looks after the server: the load balancer, the script of the first start, the alarm
  right               the end of this way: the second copy, the price, the role, the list of rules for the way in, the mailbox

The house of the film is not in the diagram. A place is [u, v]: x = 14(u + v), y = 7(u - v). Each link stays on one axis.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d14.stage.json"
THIEF = {"role": "person", "cut": "short", "hair": "#4A4E57", "shirt": "#5D626C", "legs": "#3C4049", "skin": "mid", "wears": "hoodie", "glasses": "sun", "hold": "laptop", "face": "right"}
LEFT = {"at": [-8, -8], "phone": [-5, -5]}
SM = {"at": [0, -8], "phone": [0, -5]}
NET = {"at": [-8, 0], "phone": [-5, 0]}
GET = {"at": [0, 8], "phone": [0, 5]}
CARE = {"at": [8, 0], "phone": [5, 0]}
RIGHT = {"at": [8, 8], "phone": [5, 5]}
THINGS = {
    "server": {"kind": "Server", "at": [0, 0], "phone": [0, 0], "name": "Server", "opts": {"units": 4, "a": 50, "mat": "purple"}},
    "emma": {"kind": "Person", **LEFT, "name": "Emma", "opts": person("Emma", hold="laptop")},
    "sm": {"kind": "Gate", **SM, "name": "Session Manager", "opts": {"state": "closed"}},
    "thief": {"kind": "Person", **NET, "name": "Stranger", "tag": "over", "opts": THIEF},
    "image": {"kind": "Cylinder", **GET, "name": "Image", "tag": "over", "opts": {"rx": 28, "h": 26, "icon": False}},
    "bucket": {"kind": "Cabinet", **GET, "name": "Bucket", "tag": "over"},
    "lb": {"kind": "Signpost", **CARE, "name": "Load balancer", "opts": {"arms": [{"dir": "V", "on": True}]}},
    "script": {"kind": "Form", **CARE, "name": "first-start.sh"},
    "alarm": {"kind": "Bell", **CARE, "name": "Alarm"},
    "box": {"kind": "Container", **CARE, "name": "Container service"},
    "copy": {"kind": "Server", **RIGHT, "name": "Second copy", "opts": {"units": 3, "a": 44, "mat": "purple"}},
    "price": {"kind": "Coins", **RIGHT, "name": "Price"},
    "role": {"kind": "RideCard", **RIGHT, "name": "Role", "opts": {"name": "role"}},
    "rules": {"kind": "Form", **RIGHT, "name": "Way in"},
    "mail": {"kind": "PostBox", **RIGHT, "name": "Mailbox"},
}
LINKS = {"ask": ["emma", "sm"], "line": ["server", "sm"], "guess": ["thief", "server"], "image": ["image", "server"], "files": ["bucket", "server"],
         "lb": ["lb", "server"], "lbcopy": ["lb", "copy"], "script": ["script", "server"], "cpu": ["server", "alarm"], "mail": ["alarm", "mail"]}
SLOTS = {
    "left": {"wide": [-226, -78], "phone": [-146, -66]},
    "sm": {"wide": [-150, 138], "phone": [-108, 134]},
    "net": {"wide": [-170, -138], "phone": [-108, -118]},
    "get": {"wide": [170, -138], "phone": [108, -118]},
    "care": {"wide": [150, 138], "phone": [108, 134]},
    "right": {"wide": [226, -78], "phone": [146, -66]},
    "low": {"wide": [0, 172], "phone": [0, 156]},
}


def beat(say, voice=None, mark=(), move=(), notes=(), dim=(), add=(), remove=(), off=(), **sets):
    return {"say": say, "voice": voice, "mark": list(mark), "move": [list(m) for m in move], "notes": [list(n) for n in notes],
            "dim": list(dim), "add": list(add), "remove": list(remove), "set": sets, "off": list(off)}


def step(title, show, links, beats, rule):
    out = []
    for b in beats:
        used, off = {m[0] for m in b["move"]}, b.pop("off")
        b["links"] = {i: "hide" if i in off else "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": show, "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


OPEN, SHUT = {"state": "open"}, {"state": "closed"}
STEPS = [
    step("Port 22 is open, and one guess is right", ["server", "emma", "thief", "lb", "copy"], ["guess", "lb", "lbcopy"], [
        beat("Emma opens port 22 for all addresses, and forgets it.", "Emma opens port twenty-two for all addresses, and forgets it.", ["emma"], [], [("left", "port 22 open", "danger"), ("low", "a public address", "danger")], ("copy",), off=["lbcopy"]),
        beat("A stranger tries many passwords, and the one of the user test is right.", None, ["thief"], [("guess", "req")], [("net", "test / test", "danger")], ("copy",), off=["lbcopy"]),
        beat("Emma deletes the rule, but the strange program still uses the processor.", None, ["server"], [], [("left", "rule deleted", "mint"), ("low", "the program still runs", "danger")], ("copy",), off=["guess", "lbcopy"]),
        beat("So the load balancer sends all customers to the second copy.", None, ["copy"], [("lbcopy", "req")], [("right", "customers are here", "mint"), ("low", "build this one new", "sand")], ("thief",), off=["guess", "lb"]),
    ], ("warn", "The trap", "A closed port throws nobody out who is on the server already.")),

    step("A rented server has a size, an image and a price", ["server", "emma", "image", "price"], ["image"], [
        beat("Emma rents a small server with two processors.", None, ["server"], [], [("low", "size: t4g.micro", "sand")], ("image", "price")),
        beat("Its disk is a copy of an image with Ubuntu.", None, ["image"], [("image", "req")], [("get", "Ubuntu 24.04", "sand")], ("price",)),
        beat("She pays about one cent for each hour that the server runs.", None, ["price"], [], [("right", "1 cent for 1 hour", "sand")]),
        beat("When she stops it, the disk still costs money.", None, ["price"], [], [("low", "stopped, not deleted", "danger"), ("right", "the disk costs", "danger")]),
    ], ("insight", "Key idea", "Only terminate ends all costs of a server.")),

    step("The server calls out, and Emma uses this line", ["server", "emma", "sm", "thief", "bucket", "role"], ["guess", "line", "ask", "files"], [
        beat("The security group has no rule for the way in, so the stranger gets no answer.", None, ["thief"], [("guess", "req")], [("net", "no port answers", "mint")], ("bucket", "role", "emma", "sm"), off=["line", "ask", "files"]),
        beat("The agent on the server calls Session Manager, and the line stays open.", None, ["server"], [("line", "req")], [("low", "the agent calls out", "mint")], ("bucket", "role", "thief"), off=["guess", "ask", "files"]),
        beat("Emma asks for a session, and AWS checks her right.", "Emma asks for a session, and A W S checks her right.", ["sm"], [("ask", "req")], [("sm", "who are you?", "sand")], ("bucket", "role", "thief"), off=["guess", "files"], sm=OPEN),
        beat("The role of the server also opens the bucket with the app files.", None, ["role"], [("files", "back")], [("right", "a role, no key", "mint"), ("get", "read only", "sand")], ("thief",), off=["guess"], sm=OPEN),
    ], ("insight", "Key idea", "The server and Emma both call AWS. No call comes in, so no port is open.")),

    step("The script of the first start does the work", ["server", "emma", "script", "bucket", "role"], ["script", "files"], [
        beat("Emma gives the server a script for its first start.", None, ["script"], [("script", "req")], [("care", "user data", "sand")], ("bucket",), off=["files"]),
        beat("The script installs the packages and gets the app files from the bucket.", None, ["bucket"], [("files", "back")], [("get", "app files", "mint"), ("right", "with this role", "sand")]),
        beat("With one wrong word, it stops, and no app is there.", None, ["server"], [], [("low", "gunicron: exit code 100", "danger")], ("bucket",), off=["files"]),
        beat("AWS still says running, so Emma reads the log of the first start.", "A W S still says running, so Emma reads the log of the first start.", ["emma"], [], [("left", "read the log", "mint"), ("low", "running, but no app", "danger")], ("bucket",), off=["files"]),
    ], ("tip", "Do this", "Run the script in a container before you pay for a server.")),

    step("A session brings a prompt or a port", ["server", "emma", "sm", "thief", "rules"], ["ask", "line"], [
        beat("Emma starts a session, and gets a prompt on the server.", None, ["emma"], [("ask", "req")], [("left", "you: ssm-user", "mint")], ("thief",), sm=OPEN),
        beat("On the server, systemd starts the app again after a crash.", "On the server, system D starts the app again after a crash.", ["server"], [], [("low", "active after 2 seconds", "mint")], ("thief",), sm=OPEN),
        beat("A second session brings port 8000 to her laptop.", "A second session brings port eight thousand to her laptop.", ["emma"], [("ask", "req"), ("ask", "back", 900, "back")], [("left", "localhost:8000", "mint")], ("thief",), sm=OPEN),
        beat("When she closes it, the way is gone, and no rule stays open.", None, ["sm"], [], [("sm", "closed", "mint"), ("right", "no rule", "mint")], ("thief",), sm=SHUT),
    ], ("insight", "Key idea", "A rule stays until somebody deletes it. A session ends.")),

    step("The alarm sends an email, and cleanup counts to zero", ["server", "emma", "alarm", "mail"], ["cpu", "mail"], [
        beat("The alarm gets one number for each five minutes from the processor.", None, ["alarm"], [("cpu", "req")], [("care", "more than 70 percent?", "sand")], ("mail",)),
        beat("When two numbers are too high, it writes to the mailbox, and Emma gets an email.", None, ["mail"], [("mail", "req")], [("right", "ALARM", "danger")]),
        beat("Emma tests this way by hand, before she needs it.", None, ["emma"], [("mail", "req")], [("left", "a test by hand", "mint"), ("right", "the email comes", "mint")]),
        beat("Then the cleanup deletes the server and all other parts.", None, ["emma"], [], [("left", "4 x zero", "mint")], ("alarm", "mail"), (), ("server",), off=["cpu", "mail"]),
    ], ("warn", "The trap", "An email address that nobody confirmed gets no alarm.")),

    step("Do you need a server?", ["server", "emma", "box", "thief", "rules"], ["guess"], [
        beat("For one small web app, a container service is enough.", None, ["box"], [], [("care", "no server to update", "mint")], ("server", "thief"), off=["guess"]),
        beat("Take a server when a program needs the full computer.", None, ["server"], [], [("low", "updates, disk, users", "sand")], ("thief", "box"), off=["guess"]),
        beat("Look for a rule that opens port 22 to all addresses.", "Look for a rule that opens port twenty-two to all addresses.", ["thief"], [("guess", "req")], [("right", "port 22, for all", "danger")], ("box",)),
        beat("If nobody needs this rule today, delete it.", None, ["emma"], [], [("left", "rule deleted", "mint"), ("right", "empty", "mint"), ("net", "no answer", "mint")], ("box",), off=["guess"]),
    ], ("tip", "Do this", "Look into each region, and also for rules with all ports.")),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. The server is in the middle. Emma with her laptop is at the left, and Session Manager stands between her and the server. "
           "A stranger is at the left behind. At the right are the things that the server gets and the things that look after it, for example the bucket and the alarm.",
    "legend": [["a request", "req"], ["an answer", "back"]],
    "view": {"wide": [-320, -200, 640, 410], "phone": [-207, -180, 414, 370]},
    "slots": SLOTS, "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": "end", "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    OUT.write_text(json.dumps(STAGE, ensure_ascii=False, indent=1) + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if [w for w in n if not 6 <= w <= 16] else "")
