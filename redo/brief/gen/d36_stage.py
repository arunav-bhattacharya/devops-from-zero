"""The lesson diagram of d36, "Ansible: one instruction for all servers": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d36_stage.py      writes redo/content/stage/d36.stage.json (only the object `stage`)

The map, the same places in each step:
  left           Grace, who starts the commands and reads the answers
  middle         the control node: her laptop with Ansible
  right, inner   the file that Ansible reads: the inventory, then the playbook
  right, outer   web3, the server with the missing certificate
  below          web1 and web2
The light of a server is red while its certificate is missing (or while it is different), and green when it is right.

The field and the trainer of the film are not in the diagram. All numbers come from redo/brief/runs/d36. Places: see d38_stage.py.
"""
import json
import pathlib

from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d36.stage.json"
GREEN, RED = {"leds": ["#7DBB6E"]}, {"leds": ["#D56157"]}
ALL = ["post", "pl", "pc", "pd", "p1", "p2", "grace", "file", "web1", "web2", "web3"]
LINK = ["grace", "file", "web1", "web2", "web3"]
RACK = {"units": 2, "a": 44, "mat": "blue", **GREEN}

THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "Ansible", "opts": {"on": "laptop"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pc": {"kind": "LinkPoint", "at": [-2, 0], "phone": [-3, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "grace": {"kind": "Person", "at": [-13, -2], "phone": [-11, 0], "name": "Grace", "opts": person("Grace")},
    "file": {"kind": "Form", "at": [-2, 10], "phone": [-3, 7], "name": "inventory.ini", "tag": "over", "opts": {"scale": 1.2, "rows": [{}, {}, {}]}},
    "web1": {"kind": "Server", "at": [1, -11], "phone": [1, -10], "name": "web1", "opts": RACK},
    "web2": {"kind": "Server", "at": [11, -1], "phone": [10, -1], "name": "web2", "opts": RACK},
    "web3": {"kind": "Server", "at": [2, 13], "phone": [0, 11], "name": "web3", "opts": RACK},
}
LINKS = {"grace": ["grace", "pl", "both"], "file": ["file", "pc"], "web1": ["p1", "web1", "both"], "web2": ["p2", "web2", "both"], "web3": ["pd", "web3", "both"]}
SLOTS = {
    "grace": {"wide": [-210, 20], "phone": [-154, 22]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "web1": {"wide": [-140, 182], "phone": [-126, 178]},
    "web2": {"wide": [140, 182], "phone": [126, 178]},
    "web3": {"wide": [210, 20], "phone": [150, 14]},
}
WEB = ["web1", "web2", "web3"]


def ask(t=0, kind="req"):
    """One question to all three servers at the same time."""
    return [(w, kind, t) for w in WEB]


def back(t=1300, kind="back", only=WEB):
    return [(w, kind, t, "back") for w in only]


def beat(say, voice=None, mark=(), move=(), notes=(), **sets):
    b = {"say": say}
    if voice:
        b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes])
    b["set"] = sets
    return b


def step(title, beats, rule, hide=(), **sets):
    out, links = [], [i for i in LINK if i not in hide]
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": [t for t in ALL if t not in hide], "set": sets, "links": {i: "hide" for i in hide}, "beats": out, "callout": list(rule)}


BOOK = {"name": "payments.yml", "rows": [{}, {}, {}, {}]}
STEPS = [
    step("Three servers, one forgotten step", [
        beat("Three servers take the payments of Parcelpost in turn.", None,
             [], [], [("web1", "payment 1", "sand"), ("web2", "payment 2", "sand"), ("web3", "payment 3", "sand")]),
        beat("Grace copies the certificate by hand. With this file, a server can check the bank.", None,
             ["grace"], [("grace", "req"), ("web1", "write", 900), ("web2", "write", 1700)], [("web1", "certificate", "mint"), ("web2", "certificate", "mint")]),
        beat("On the server web3 she forgets it, and no message tells her.", "On the server web three she forgets it, and no message tells her.",
             ["web3"], [], [("web3", "no certificate", "danger")], web3=RED),
        beat("So each third payment fails, and the start pages are good.", None,
             ["web3"], [], [("web3", "payment failed", "danger"), ("web1", "label paid", "mint"), ("web2", "label paid", "mint")]),
    ], ("warn", "The trap", "A start page can be good on a server that cannot do its work."),
        hide=["file"], post={"name": "Laptop"}),

    step("Your list of servers", [
        beat("Ansible is only on the laptop of Grace, and this is the control node.", None,
             ["post"], [], [("post", "control node", "violet")]),
        beat("The file inventory.ini has three names in one group, web.", "The inventory file has three names in one group, web.",
             ["file"], [("file", "mine")], [("post", "web: 3 servers", "violet")]),
        beat("With the module ping, Ansible does a login on each server and starts Python.", None,
             [], [("grace", "req"), *ask(900)], [("post", "ping", "violet")]),
        beat("Each server answers pong, so SSH and Python work.", None,
             [], back(0), [("web1", "pong", "mint"), ("web2", "pong", "mint"), ("web3", "pong", "mint")]),
    ], ("insight", "Key idea", "You install nothing of Ansible on the servers."), web3=RED),

    step("One question to all", [
        beat("Grace asks the group web one question: is the certificate there?", None,
             ["grace"], [("grace", "req")], [("post", "ls bank-ca.crt", "violet")]),
        beat("Ansible starts the same command on all three servers.", None,
             ["post"], ask(), [("post", "ls bank-ca.crt", "violet")]),
        beat("The servers web1 and web2 have the file.", "The servers web one and web two have the file.",
             ["web1", "web2"], back(0, only=["web1", "web2"]), [("web1", "it is there", "mint"), ("web2", "it is there", "mint")]),
        beat("The server web3 answers: no such file.", "The server web three answers: no such file.",
             ["web3"], back(0, "kill", ["web3"]), [("web3", "no such file", "danger")]),
    ], ("insight", "Key idea", "An ad-hoc command asks one question. You do not save it."), web3=RED),

    step("States, not steps", [
        beat("Now Ansible sends the module copy to each server.", None,
             ["post"], ask(), [("post", "module copy", "violet")]),
        beat("The module compares the file on the server with the file of Grace.", None,
             [], [], [("web1", "the same?", "sand"), ("web2", "the same?", "sand"), ("web3", "the same?", "sand")]),
        beat("The same file is there already: it changes nothing and says ok.", None,
             ["web1", "web2"], back(0, only=["web1", "web2"]), [("web1", "ok", "mint"), ("web2", "ok", "mint")]),
        beat("If the file is not there, the module copies it and says changed.", None,
             ["web3"], [("web3", "write"), ("web3", "back", 1300, "back")], [("web3", "then: changed", "violet")]),
    ], ("tip", "Do this", "Say how the server must be. The module finds out what is missing."), web3=RED),

    step("The first playbook", [
        beat("The file payments.yml has four tasks for the group web.", "The playbook of Grace has four tasks for the group web.",
             ["file"], [("file", "mine")], [("post", "4 tasks, 1 handler", "violet")]),
        beat("In check mode, Ansible looks at each server and changes nothing.", None,
             ["post"], [("grace", "req"), *ask(900)], [("post", "check mode", "violet")]),
        beat("Grace sees the plan: one certificate and one restart, only on web3.", "Grace sees the plan: one certificate and one restart, only on web three.",
             ["grace"], [*back(0), ("grace", "back", 1300, "back")], [("web1", "ok", "mint"), ("web2", "ok", "mint"), ("web3", "2 changes", "violet")]),
        beat("The file is still missing, because this was only a plan.", None,
             ["web3"], [], [("web3", "no certificate", "danger")]),
    ], ("tip", "Do this", "Read the plan before one server changes."), web3=RED, file=BOOK),

    step("Run it again", [
        beat("In the real run, web3 gets the certificate, and the handler restarts its service.", "In the real run, web three gets the certificate, and the handler restarts its service.",
             ["web3"], [*ask(), ("web3", "write", 1300)], [("web3", "changed=2", "violet"), ("web1", "changed=0", "mint"), ("web2", "changed=0", "mint")], web3=GREEN),
        beat("The second run looks at everything and changes nothing.", None,
             ["post"], [*ask(), *back()], [("post", "second run", "violet"), ("web1", "changed=0", "mint"), ("web2", "changed=0", "mint"), ("web3", "changed=0", "mint")]),
        beat("Then a colleague changes the time limit on web2 by hand.", "Then a colleague changes the time limit on web two by hand.",
             ["web2"], [], [("web2", "50, not 5 seconds", "danger"), ("post", "between two runs", "sand")], web2=RED),
        beat("The next run finds this line and writes the 5 back.", "The next run finds this line and writes the five back.",
             ["web2"], [*ask(), ("web2", "write", 1300)], [("post", "the next run", "violet"), ("web2", "changed=2", "violet"), ("web1", "changed=0", "mint"), ("web3", "changed=0", "mint")], web2=GREEN),
    ], ("insight", "Key idea", "The second run must show changed=0. This is the proof."), web3=RED, file=BOOK),

    step("When, dos and don’ts", [
        beat("Use Ansible for servers that stay for years and must be equal.", None,
             [], [*ask(), *back()], [("post", "one state for all", "violet")]),
        beat("When you delete a task, its file stays on all servers.", None,
             ["file"], [("file", "mine")], [("post", "a task is deleted", "sand"), ("web1", "the file stays", "danger"), ("web2", "the file stays", "danger"), ("web3", "the file stays", "danger")], file={**BOOK, "rows": [{}, {}, {}]}),
        beat("To remove a file, write a task with the state absent.", None,
             ["file"], [("file", "mine"), *ask(1100, "write")], [("post", "state: absent", "violet"), ("web1", "removed", "mint"), ("web2", "removed", "mint"), ("web3", "removed", "mint")], file=BOOK),
    ], ("tip", "Do this", "Ask two of your servers if the same file is on both."), file=BOOK),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Grace is at the left, and her laptop with Ansible is in the middle. The file that Ansible reads and the server web3 are "
           "at the right. The servers web1 and web2 are below.",
    "legend": [["a question", "req"], ["an answer", "back"], ["a file that Ansible reads", "mine"], ["a change", "write"], ["an error", "kill"]],
    "view": {"wide": [-266, -136, 550, 348], "phone": [-207, -170, 414, 380]},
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
