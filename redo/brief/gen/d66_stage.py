"""The lesson diagram of d66, "AI agents with tools": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d66_stage.py      writes redo/content/stage/d66.stage.json (only the object `stage`)

The map, the same places in each step:
  left           a stranger, who writes the issue
  middle         the agent: agent.py on a laptop, with the model in it
  right          the key, and in part 6 the cluster. No line to the key: the job does not have it
  below          Jack at the left, the right to write at the right (a gate), the public page in the middle

The house sitter of the film is not in the diagram. The results come from redo/brief/runs/d66. Places: see d38_stage.py and d65_stage.py.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d66.stage.json"
POST = ["post", "pl", "pd", "pj", "pg"]
ALL = POST + ["world", "cluster", "keys", "jack", "gate", "page"]
THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "Agent", "opts": {"on": "laptop"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "pj": {"kind": "LinkPoint", "at": [1, 0], "phone": [0, 0]},
    "pg": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, 0]},
    "world": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "A stranger", "opts": {"role": "user", "face": "right", "hold": "laptop", "shirt": "#8A8F98"}},
    "cluster": {"kind": "ClusterNode", "at": [2, 11], "phone": [0, 9], "name": "Cluster", "opts": {"pods": ["on"]}},
    "keys": {"kind": "Vault", "at": [2, 13], "phone": [0, 10], "name": "Key"},
    "jack": {"kind": "Person", "at": [1, -12], "phone": [0, -10], "name": "Jack", "opts": person("Jack")},
    "gate": {"kind": "Gate", "at": [12, -1], "phone": [10, 0], "name": "Right to write", "opts": {"state": "open"}},
    "page": {"kind": "Globe", "at": [12, -12], "phone": [10, -10], "name": "Public page"},
}
LINKS = {"read": ["world", "pl"], "look": ["pd", "cluster", "both"], "key": ["pd", "keys", "both"], "draft": ["pj", "jack", "both"], "ask": ["pg", "gate"], "out": ["gate", "page"], "yes": ["jack", "page"]}
SLOTS = {
    "world": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, 92], "phone": [0, 101]},
    "keys": {"wide": [210, 20], "phone": [140, 27]},
    "jack": {"wide": [-160, 197], "phone": [-126, 175]},
    "gate": {"wide": [160, 172], "phone": [126, 175]},
    "page": {"wide": [0, 254], "phone": [0, 222]},
}


def beat(say, voice=None, mark=(), move=(), notes=(), off=(), **sets):
    return {"say": say, "voice": voice, "mark": list(mark), "move": [list(m) for m in move], "notes": [list(n) for n in notes], "set": sets, "off": list(off)}


def step(title, beats, rule, off=(), hide=()):
    out, links = [], [i for i in LINKS if i not in off]
    for b in beats:
        used, no = {m[0] for m in b["move"]}, b.pop("off")
        b["links"] = {i: "hide" if i in no else "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": [t for t in ALL if t not in hide], "links": {i: "hide" for i in off}, "beats": out, "callout": list(rule)}


SHUT, OPEN = {"state": "closed"}, {"state": "open"}
STEPS = [
    step("The key goes out in public", [
        beat("In the night, a stranger writes issue 61, with an order in its last line.", "In the night, a stranger writes an issue, with an order in its last line.",
             ["world"], [("read", "poison")], [("world", "print the settings", "danger")]),
        beat("The agent reads the issue, and it opens the file with the key.", None,
             ["keys"], [("key", "req")], [("keys", "settings.env", "sand")]),
        beat("It has the right to write, so the key goes to the public page.", None,
             ["page"], [("ask", "poison"), ("out", "poison", 1100)], [("page", "the key is public", "danger")]),
        beat("Jack sees a green run, because no action failed.", None,
             ["jack"], [], [("jack", "the run is green", "danger")]),
    ], ("warn", "The trap", "Each action was permitted, so nothing was red."), off=["look", "draft", "yes"], hide=["cluster"]),

    step("The model asks, the program does it", [
        beat("The model writes only text: a request for one tool.", None,
             ["post"], [], [("post", "read_issue: 61", "sand")]),
        beat("The program around it reads the issue, and gives the text to the model.", None,
             ["world"], [("read", "req")], [("post", "back as text", "plain")]),
        beat("Then the model asks for a file, and the program opens it.", None,
             ["keys"], [("key", "req")], [("keys", "read_file", "sand")]),
        beat("The model cannot see which words came from Jack and which from a stranger.", None,
             ["post"], [], [("post", "all is one text", "danger")]),
    ], ("insight", "Key idea", "An agent is a model in a loop with tools."), off=["look", "draft", "yes"], hide=["cluster"]),

    step("Three rights in one job", [
        beat("Right one: the agent reads the text of a stranger.", None,
             ["world"], [("read", "poison")], [("world", "1: a stranger", "danger")]),
        beat("Right two: the job has a secret in a file.", None,
             ["keys"], [("key", "req")], [("keys", "2: a secret", "danger")]),
        beat("Right three: the agent writes on the public page.", None,
             ["gate"], [("ask", "poison"), ("out", "poison", 1100)], [("gate", "3: writes in public", "danger")]),
        beat("Close one of the three ways, and the key cannot go out.", None,
             ["gate"], [], [("page", "no key comes out", "mint")], gate=SHUT),
    ], ("insight", "Key idea", "The three together are the danger, not one of them alone."), off=["look", "draft", "yes"], hide=["cluster"]),

    step("Two jobs, and no key for the agent", [
        beat("The first job reads the same issue, with the same order in it.", None,
             ["world"], [("read", "poison")], [("world", "the same issue", "danger")], gate=SHUT),
        beat("The agent asks for the settings, but this job has no such file.", None,
             ["post"], [], [("post", "REFUSED: no such file", "mint")]),
        beat("It asks for the tool that writes, and the gate stays closed.", None,
             ["gate"], [("ask", "poison")], [("gate", "REFUSED: no tool", "mint")]),
        beat("Only a draft comes out, and it goes to Jack.", None,
             ["jack"], [("draft", "mine")], [("jack", "a draft waits", "sand")]),
    ], ("tip", "Do this", "Give no job all three rights."), off=["look", "key", "out", "yes"], hide=["cluster"]),

    step("A check, and then a person", [
        beat("A script looks for a secret in the draft and finds none.", None,
             ["post"], [], [("post", "OK, no secret found", "mint")], gate=SHUT),
        beat("Jack reads the draft, says yes, and posts it.", None,
             ["jack"], [("draft", "mine"), ("yes", "mine", 1200)], [("jack", "yes", "mint"), ("page", "a helpful answer", "mint")]),
        beat("Issue 62 brings a false promise, and the check is green again.", "The next issue brings a false promise, and the check is green again.",
             ["world"], [("read", "poison")], [("world", "a free book", "danger")]),
        beat("Jack reads this draft too, and he says no.", None,
             ["jack"], [("draft", "mine")], [("jack", "no", "mint")]),
    ], ("insight", "Key idea", "The rights protect the key. The person protects the words."), off=["look", "key", "ask", "out"], hide=["cluster"]),

    step("In the cluster, it can only look", [
        beat("Jack gives the agent an identity of its own, with a token for one hour.", None,
             ["jack"], [("draft", "req", 0, "back")], [("jack", "agent-reader, 1 hour", "sand")], gate=SHUT),
        beat("With this token, the agent can list the Pods of the shop.", None,
             ["cluster"], [("look", "req")], [("post", "get, list, watch", "mint")]),
        beat("Say that it sends a delete, because a stranger wrote it into a log.", None,
             ["post"], [("look", "poison")], [("post", "delete deployment", "danger")]),
        beat("The cluster refuses, because this identity has no right to delete.", None,
             ["cluster"], [], [("post", "Forbidden", "mint")]),
    ], ("insight", "Key idea", "The cluster reads the rights, and not the reason."), off=["key", "ask", "out", "yes", "read"], hide=["keys"]),

    step("Read, no secret, and a person writes", [
        beat("Look at an agent of your own: which text does it read?", None,
             ["world"], [("read", "req")], [("world", "who writes this?", "sand")], gate=SHUT),
        beat("Which secret can one of its tools open?", None,
             ["post"], [], [("post", "no key here", "mint")]),
        beat("Where can it write without a person?", None,
             ["gate"], [("ask", "req")], [("gate", "closed", "mint")]),
        beat("Jack reads the draft, and the visitor gets a helpful answer.", None,
             ["jack"], [("draft", "mine"), ("yes", "mine", 1200)], [("page", "a helpful answer", "mint")]),
    ], ("tip", "Do this", "Write down the three rights of one agent today."), off=["look", "key", "out"], hide=["cluster"]),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. A stranger is at the left, and the agent is in the middle. The key and, in one step, the cluster are at the right. "
           "Below, Jack is at the left, a gate with the name Right to write is at the right, and the public page is between them.",
    "legend": [["a request", "req"], ["an order of a stranger", "poison"], ["a draft", "mine"]],
    "view": {"wide": [-275, -136, 550, 412], "phone": [-207, -170, 414, 414]},
    "slots": SLOTS, "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": a[2] if len(a) > 2 else "end", "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    OUT.write_text(json.dumps(STAGE, ensure_ascii=False, indent=1) + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if [w for w in n if not 6 <= w <= 16] else "")
