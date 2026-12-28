"""The stage of lesson d64, "Secrets, access and policies": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d64_stage.py      writes redo/content/stage/d64.stage.json (only the object `stage`)

The film tells the story (videos/story/d64/STORYBOARD.md). The stage shows who sends what to whom, and where it stops. The lost house key belongs to the film only.

The map, the same places in each step:
  top left       Daniel with his laptop
  bottom left    the person who comes from outside: a stranger, or the helper
  middle         what each order must pass: the code in Git, the sign-in of the database, then the entrance of the cluster
  bottom right   the thing behind it: the database, then the server with the shop
  top right      the Secret, from part 3 on

A place is [u, v]: x = 14(u + v), y = 7(u - v). Each link ends at the point `foot` in the middle and stays on one axis. The outputs are measured (redo/brief/runs/d64).
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d64.stage.json"
W, P = 13, 10
NAMES = ["Apr 2026", "Dec 2025", "Oct 2025", "first commit"]


def commits(last):
    return {"layers": [{"name": n, "mat": "slab" if i < 3 else last, "tone": "plain"} for i, n in enumerate(NAMES)]}


def pods(s):
    """o = the shop with the old password, n = with the new one, w = a Pod of the helper, x = gone"""
    return {"pods": [{"o": "on", "n": "new", "w": "plan", "x": "lost"}[c] for c in s], "kubelet": True}


OTHER = {"role": "user", "cut": "short", "hair": "#4A4A50", "shirt": "#8A8D94", "wears": "jumper", "skin": "mid", "face": "right", "hold": "laptop"}
THINGS = {
    "foot": {"kind": "LinkPoint", "at": [0, 0], "phone": [0, 0]},
    "git": {"kind": "Stack", "at": [-7, 7], "phone": [-7, 7], "name": "Code in Git", "tag": "over", "opts": {"hu": 34, "hv": 34, "t": 10, "gap": 20, **commits("slab")}},
    "door": {"kind": "Gate", "at": [0, 0], "phone": [0, 0], "name": "Sign-in", "opts": {"state": "closed"}},
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "Entrance", "opts": {"on": "api"}},
    "daniel": {"kind": "Person", "at": [-W, 0], "phone": [-P, 0], "name": "Daniel", "opts": person("Daniel", hold="laptop")},
    "man": {"kind": "Person", "at": [0, -W], "phone": [0, -P], "name": "Stranger", "opts": OTHER},
    "helper": {"kind": "Person", "at": [0, -W], "phone": [0, -P], "name": "Helper", "opts": {**OTHER, "hair": "#2B2523", "shirt": "#5A7A99", "wears": "shirt", "beard": True}},
    "db": {"kind": "Cylinder", "at": [W, 0], "phone": [P, 0], "name": "Database"},
    "node": {"kind": "ClusterNode", "at": [11, 0], "phone": [9, 0], "name": "Server"},
    "safe": {"kind": "Vault", "at": [0, 11], "phone": [0, 9], "name": "Secret", "tag": "over"},
}
LINKS = {"cmd": ["daniel", "foot"], "ask": ["man", "foot"], "help": ["helper", "foot"], "db": ["foot", "db"], "run": ["foot", "node"], "box": ["foot", "safe"]}
SLOTS = {
    "daniel": {"wide": [-182, 4], "phone": [-140, 25]},
    "low": {"wide": [-182, 176], "phone": [-140, 155]},
    "right": {"wide": [182, 176], "phone": [140, 155]},
    "node": {"wide": [160, 176], "phone": [128, 155]},
    "safe": {"wide": [160, 4], "phone": [128, 14]},
    "mid": {"wide": [0, 92], "phone": [0, 92]},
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
    step("The first commit still has the password", ["git", "daniel", "man", "db"], ["cmd", "ask", "db"], [
        beat("Daniel searches the code of today, and he finds no password.", None,
             ["git"], [("cmd", "req")], [("daniel", "today: no password", "mint")]),
        beat("Then he searches the history, and the first commit has it.", None,
             ["git"], [("cmd", "req")], [("mid", "olive-pot-...", "danger")], git=commits("orange")),
        beat("Each copy of the code has this history, on each laptop.", None,
             ["man"], [("ask", "poison", 0, "back")], [("low", "a copy from last year", "danger"), ("mid", "olive-pot-...", "danger")]),
        beat("With this password, a stranger signs in and changes the prices.", None,
             ["db"], [("db", "poison")], [("right", "olive tree: 1 euro", "danger"), ("low", "a copy from last year", "danger")]),
    ], ("warn", "The trap", "The line is gone from the code, and the password still works.")),

    step("The old password ends at the database", ["door", "daniel", "man", "db"], ["cmd", "ask", "db"], [
        beat("Daniel gives the database a new, random password.", None,
             ["daniel"], [("cmd", "mine"), ("db", "mine", 800)], [("daniel", "a new password", "mint")], door={"state": "open"}),
        beat("The script also ends each session that is still open.", None,
             ["db"], [], [("right", "open sessions ended", "mint")]),
        beat("The stranger tries the old password, and the door stays closed.", None,
             ["door"], [("ask", "poison")], [("low", "authentication failed", "mint")], door={"state": "closed"}),
        beat("Daniel comes in with the new one and repairs the prices.", None,
             ["db"], [("cmd", "mine"), ("db", "mine", 800)], [("right", "olive tree: 89 euros", "mint"), ("low", "authentication failed", "mint")], door={"state": "open"}),
    ], ("insight", "Key idea", "Only a change at the database ends a password.")),

    step("The shop reads its Secret at the start", ["post", "daniel", "safe", "node"], ["cmd", "box", "run"], [
        beat("The shop still signs in with the old password, so it has no prices.", None,
             ["node"], [], [("node", "No price now", "danger")]),
        beat("Daniel puts the new password into the Secret of the cluster.", None,
             ["safe"], [("cmd", "mine"), ("box", "mine", 800)], [("safe", "the new password", "mint"), ("node", "No price now", "danger")]),
        beat("Nothing changes yet, because a running program does not look again.", None,
             ["node"], [], [("node", "still: No price now", "danger")]),
        beat("After a new start, the shop reads the new password.", None,
             ["node"], [("cmd", "req"), ("box", "mine", 700, "back"), ("run", "mine", 1400)], [("node", "olive tree: 89 euros", "mint")], node=pods("nn")),
    ], ("tip", "Do this", "After a new password, start each program that uses it."), node=pods("oo")),

    step("The role says what the helper can do", ["post", "daniel", "helper", "safe", "node"], ["cmd", "help", "box", "run"], [
        beat("Daniel sends a role and a role binding for the helper.", None,
             ["daniel"], [("cmd", "mine")], [("daniel", "helper.yaml", "violet")]),
        beat("Can the helper start Pods? The cluster says yes.", None,
             ["helper"], [("help", "req")], [("low", "create pods: yes", "mint")]),
        beat("Can the helper read Secrets? The cluster says no.", None,
             ["safe"], [("help", "req")], [("low", "get secrets: no", "mint"), ("safe", "closed", "mint")]),
        beat("The shop has a service account of its own, with no role.", None,
             ["node"], [], [("node", "account shop: no role", "mint")]),
    ], ("insight", "Key idea", "All that no role permits is forbidden."), node=pods("nn")),

    step("A Pod brings the password out", ["post", "daniel", "helper", "safe", "node"], ["cmd", "help", "box", "run"], [
        beat("The helper starts a Pod that asks for the Secret of the shop.", None,
             ["helper"], [("help", "req"), ("run", "req", 800)], [("low", "look.yaml", "sand")], node=pods("nnw")),
        beat("The cluster checks only the right to start Pods, and brings the Secret.", None,
             ["safe"], [("box", "poison", 0, "back"), ("run", "poison", 800)], [("node", "the password is in the Pod", "danger")]),
        beat("The Pod prints the password, and the helper reads the log.", None,
             ["helper"], [("run", "poison", 0, "back"), ("help", "poison", 800, "back")], [("low", "the password in a log", "danger")]),
        beat("In a namespace with no Secret, the same Pod does not start.", None,
             ["node"], [], [("node", "secret not found", "mint")], (), (), ("safe",), ["box"], node=pods("nn")),
    ], ("warn", "The rule", "Who can start Pods in a namespace can read its Secrets."), node=pods("nn")),

    step("The policy reads the full order", ["post", "daniel", "helper", "safe", "node"], ["cmd", "help", "box", "run"], [
        beat("Daniel sends a policy with Audit: the bad Pod starts, and a report has one fail.", None,
             ["post"], [("cmd", "mine"), ("help", "req", 600), ("run", "req", 1200)], [("mid", "report: 1 fail", "sand"), ("daniel", "Audit", "violet")], node=pods("nnw")),
        beat("With Deny, the cluster refuses the same Pod.", None,
             ["post"], [("cmd", "mine"), ("help", "poison", 800)], [("mid", "denied the request", "mint"), ("daniel", "Deny", "violet")], node=pods("nn")),
        beat("The Pods of the shop come from a Deployment, so they still start.", None,
             ["node"], [("box", "mine", 0, "back"), ("run", "mine", 800)], [("node", "the shop runs", "mint"), ("daniel", "Deny", "violet")]),
        beat("A Pod can also read the disk of its server, so a second rule refuses this.", None,
             ["post"], [("help", "poison")], [("mid", "forbidden: Pod Security", "mint"), ("daniel", "Pod Security", "violet"), ("node", "the shop runs", "mint")]),
    ], ("insight", "Key idea", "The role asks what kind of thing it is. The policy reads what is in it."), node=pods("nn")),

    step("Three questions before the Secret", ["post", "daniel", "helper", "safe", "node"], ["cmd", "help", "box", "run"], [
        beat("The cluster asks each person and each program: who are you?", None,
             ["helper"], [("help", "req")], [("low", "Who are you?", "sand")]),
        beat("Then the role answers, and at the end the policy.", None,
             ["post"], [], [("mid", "Can you? Is it good?", "sand"), ("low", "Who are you?", "sand")]),
        beat("Two groups can still read the password, so keep their lists short.", None,
             ["safe"], [("box", "poison", 0, "back")], [("safe", "administrators", "danger"), ("node", "who makes Deployments", "danger")]),
    ], ("tip", "Do this", "Search one repository of your own for a password today."), node=pods("nn")),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Daniel with his laptop is at the top left. A stranger, or the helper, is at the bottom left. In the middle stands the code in Git as a stack of commits, the sign-in of the database, or the entrance of the cluster. "
           "The database, or the server with the shop, is at the bottom right. The Secret stands as a safe at the top right.",
    "legend": [["an order", "req"], ["the good way", "mine"], ["a problem", "poison"]],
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
