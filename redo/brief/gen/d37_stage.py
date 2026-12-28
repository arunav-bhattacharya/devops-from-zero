"""The lesson diagram of d37, "Ansible roles: which value wins?": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d37_stage.py      writes redo/content/stage/d37.stage.json (only the object `stage`)

The map, the same places in each step (it is the map of d36, and the role is new):
  left           Grace, who changes the files and starts the runs
  middle         the control node: her laptop with Ansible
  above          two places for a value: group_vars at the right, the role at the left
  right, below   web3, web1 and web2, which send the emails
The light of a server is red while its emails wait, and green when they go out.

The office of the film is not in the diagram. All numbers come from redo/brief/runs/d37. Places: see d38_stage.py.
"""
import json
import pathlib

from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d37.stage.json"
GREEN, RED = {"leds": ["#7DBB6E"]}, {"leds": ["#D56157"]}
ALL = ["post", "pl", "pc", "pr", "pd", "p1", "p2", "grace", "role", "file", "web1", "web2", "web3"]
LINK = ["grace", "role", "file", "web1", "web2", "web3"]
RACK = {"units": 2, "a": 44, "mat": "blue", **GREEN}

THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "Ansible", "opts": {"on": "laptop"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pc": {"kind": "LinkPoint", "at": [-2, 0], "phone": [-4, 0]},
    "pr": {"kind": "LinkPoint", "at": [0, 2], "phone": [0, 4]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "grace": {"kind": "Person", "at": [-13, -2], "phone": [-11, 0], "name": "Grace", "opts": person("Grace")},
    "role": {"kind": "Form", "at": [-10, 2], "phone": [-9, 4], "name": "roles/mail", "tag": "over", "opts": {"scale": 1.2, "rows": [{}, {}, {}, {}]}},
    "file": {"kind": "Form", "at": [-2, 10], "phone": [-4, 9], "name": "group_vars", "tag": "over", "opts": {"scale": 1.2, "rows": [{}, {}]}},
    "web1": {"kind": "Server", "at": [1, -11], "phone": [1, -10], "name": "web1", "opts": RACK},
    "web2": {"kind": "Server", "at": [11, -1], "phone": [10, -1], "name": "web2", "opts": RACK},
    "web3": {"kind": "Server", "at": [2, 13], "phone": [0, 11], "name": "web3", "opts": RACK},
}
LINKS = {"grace": ["grace", "pl", "both"], "role": ["role", "pr"], "file": ["file", "pc"], "web1": ["p1", "web1", "both"], "web2": ["p2", "web2", "both"], "web3": ["pd", "web3", "both"]}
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


BAD = {"web1": RED, "web2": RED, "web3": RED}
GOOD = {"web1": GREEN, "web2": GREEN, "web3": GREEN}


def three(text, tone):
    return [(w, text, tone) for w in WEB]


STEPS = [
    step("Changed, and nothing changed", [
        beat("Grace writes the new address of the mail server into group_vars.", "Grace writes the new address of the mail server into group vars.",
             ["file"], [], [("post", "mail-new", "violet")]),
        beat("She starts the playbook, and Ansible looks at all three servers.", None,
             ["grace"], [("grace", "req"), *ask(900)], [("post", "a run", "violet")]),
        beat("Each server answers ok, so nothing changes and no error comes.", None,
             [], back(0), three("changed=0", "sand")),
        beat("But the emails wait on the servers, and no customer gets one.", None,
             [], [], three("emails wait", "danger")),
    ], ("warn", "The trap", "changed=0 after a change means: your value did not arrive."), hide=["role"], **BAD),

    step("One file for many servers", [
        beat("The role has one template with empty fields.", None,
             ["role"], [("role", "mine")], [("post", "mail.env.j2", "violet")]),
        beat("Ansible asks each server for its facts, for example its name.", None,
             ["post"], [*ask(), *back()], [("post", "gathers facts", "violet")]),
        beat("Then it fills the fields and writes one file on each server.", None,
             ["post"], ask(0, "write"), [("post", "fills the fields", "violet")]),
        beat("The file on web3 has a longer time limit than the others.", "The file on web three has a longer time limit than the others.",
             ["web3"], [], [("web1", "5 seconds", "sand"), ("web2", "5 seconds", "sand"), ("web3", "20 seconds", "violet")]),
    ], ("insight", "Key idea", "One template, and each server has its own values."), **BAD),

    step("Which value wins", [
        beat("In group_vars, the name mail_host has the new address.", "In group vars, the name mail host has the new address.",
             ["file"], [("file", "mine")], [("post", "group: mail-new", "sand")]),
        beat("In the role, the same name has the old address.", None,
             ["role"], [("role", "mine")], [("post", "role: mail-old", "danger")]),
        beat("The vars of the role are stronger, and Ansible gives no warning.", None,
             ["post"], [], [("post", "mail-old wins", "danger")]),
        beat("So each server keeps the old address in its file.", None,
             [], ask(), three("mail-old", "danger")),
    ], ("insight", "Key idea", "The strongest place wins. The date does not count."), **BAD),

    step("A role keeps a job together", [
        beat("The role has tasks, a template, a handler and two places for values.", None,
             ["role"], [("role", "mine")], [("post", "one job: emails", "violet")]),
        beat("Its defaults are weak, so group_vars can replace the port.", "Its defaults are weak, so group vars can replace the port.",
             ["file"], [("file", "mine")], [("post", "the group wins", "mint")]),
        beat("Its vars are strong, so group_vars cannot replace the address.", "Its vars are strong, so group vars cannot replace the address.",
             ["role"], [("role", "mine")], [("post", "the role wins", "danger")]),
    ], ("tip", "Do this", "Put a value that people change into defaults."), **BAD),

    step("The repair", [
        beat("Grace deletes the address in the role, so one home is left.", None,
             ["role"], [], [("post", "group: mail-new", "mint")], role={"rows": [{}, {}, {}]}),
        beat("The plan shows the old line and the new line for each server.", None,
             ["grace"], [("grace", "req"), *ask(800), *back(2000)], [("post", "--check --diff", "violet")], role={"rows": [{}, {}, {}]}),
        beat("The real run writes the file and starts the mail service again.", None,
             ["post"], ask(0, "write"), [("post", "the real run", "violet"), *three("changed=2", "violet")]),
        beat("Now the waiting emails go out, one from each server.", None,
             [], [], three("email sent", "mint"), **GOOD),
    ], ("insight", "Key idea", "Look for your new value in the plan before the run."), **BAD),

    step("A password in Git", [
        beat("The password in group_vars is locked, so the file can go into Git.", "The password in group vars is locked, so the file can go into Git.",
             ["file"], [], [("post", "password: locked", "mint")]),
        beat("The laptop has the password of the Vault and opens the value in the run.", None,
             ["post"], [("file", "mine")], [("post", "opens the lock", "violet")]),
        beat("On the servers, the password stands in open text.", None,
             [], ask(0, "write"), three("open text", "danger")),
        beat("So the file gets the mode 0600, and only root can read it.", "So the file gets a new mode, and only root can read it.",
             [], ask(0, "write"), three("mode 0600", "mint")),
    ], ("warn", "The trap", "Vault protects the file in Git, not the file on the server."), role={"rows": [{}, {}, {}]}),

    step("When, dos and don\u2019ts", [
        beat("Give each value one home, and search for its name before a change.", None,
             ["file"], [("file", "mine")], [("post", "one home", "mint")]),
        beat("A value with the option -e is good for one run only.", "A value with the option dash E is good for one run only.",
             ["grace"], [("grace", "req"), *ask(900, "write")], [("post", "-e: 30 seconds", "violet"), *three("30 seconds", "violet")]),
        beat("The next run without it brings the old values back.", None,
             ["post"], ask(0, "write"), [("post", "no option", "sand"), ("web1", "5 seconds", "sand"), ("web2", "5 seconds", "sand"), ("web3", "20 seconds", "sand")]),
    ], ("tip", "Do this", "Search one important name, and count its values."), role={"rows": [{}, {}, {}]}),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Grace is at the left, and her laptop with Ansible is in the middle. Above it are two places for a value: the role "
           "and the file of the group. The server web3 is at the right, and web1 and web2 are below.",
    "legend": [["a question", "req"], ["an answer", "back"], ["a file that Ansible reads", "mine"], ["a change", "write"]],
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
