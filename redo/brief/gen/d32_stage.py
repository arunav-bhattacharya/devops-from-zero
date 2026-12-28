"""The lesson diagram of d32, "Terraform: names, not numbers": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d32_stage.py      writes redo/content/stage/d32.stage.json (only the object `stage`)

The map is the one of d31, the same places in each step:
  left           Kate with her laptop (in part 1 with her phone: the pipeline works without her)
  middle         Terraform
  right          main.tf (inner), and the state, an open notebook with the addresses (outer)
  below          Docker with the shops from left to right (blue: Berlin, green: Oslo, purple: Rome), and Git with the pipeline

All numbers come from redo/brief/runs/d32. The wedding of the film is not in the diagram.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d32.stage.json"
KATE = person("Kate", hold="laptop")
CALL = person("Kate", hold="phone")
ALL = ["post", "pl", "pc", "pd", "p1", "p2", "kate", "call", "file", "state", "docker", "git"]
LINK = ["kate", "file", "state", "docker", "git"]
THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "Terraform", "opts": {"on": "api"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pc": {"kind": "LinkPoint", "at": [-2, 0], "phone": [-3, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "kate": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Kate", "opts": KATE},
    "call": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Kate, on call", "opts": CALL},
    "file": {"kind": "Form", "at": [-2, 10], "phone": [-3, 8], "name": "main.tf", "tag": "over", "opts": {"scale": 1.2, "rows": [{}, {}]}},
    "state": {"kind": "Ledger", "at": [2, 13], "phone": [0, 10], "name": "State", "opts": {"rows": 0}},
    "docker": {"kind": "ClusterNode", "at": [1, -11], "phone": [1, -10], "name": "Shops", "opts": {"pods": [], "kubelet": False}},
    "git": {"kind": "Cabinet", "at": [11, -1], "phone": [10, -1], "name": "Git"},
}
LINKS = {"kate": ["kate", "pl", "both"], "file": ["file", "pc"], "state": ["pd", "state", "both"], "docker": ["p1", "docker", "both"], "git": ["p2", "git", "both"]}
SLOTS = {
    "kate": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "state": {"wide": [210, 20], "phone": [140, 27]},
    "docker": {"wide": [-140, 194], "phone": [-126, 190]},
    "git": {"wide": [140, 194], "phone": [126, 190]},
}


def beat(say, voice=None, mark=(), move=(), notes=(), **sets):
    b = {"say": say}
    if voice:
        b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes])
    b["set"] = sets
    return b


def step(title, beats, rule, hide=("call",), **sets):
    out, links = [], [i for i in LINK if i not in hide]
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": [t for t in ALL if t not in hide], "set": sets, "links": {i: "hide" for i in hide if i in LINKS}, "beats": out, "callout": list(rule)}


def pods(*p):
    return {"pods": list(p)}


B, O, R = "blue", "green", "purple"
THREE = {"rows": 3}
STEPS = [
    step("One name less, three servers gone", [
        beat("Three servers run: Berlin in blue, Oslo in green and Rome in purple.", None,
             ["docker"], [], [("docker", "Berlin, Oslo, Rome", "sand")], docker=pods(B, O, R)),
        beat("A colleague takes Berlin out of the list, and the change goes into Git.", None,
             ["git"], [("git", "back", 0, "back")], [("git", "one word less", "sand")], git={"open": 1}),
        beat("The pipeline starts Terraform, and nobody reads the plan.", None,
             ["post"], [("file", "mine"), ("docker", "kill", 1200)], [("post", "3 to destroy", "danger")]),
        beat("All three servers go, and two new ones come with no orders.", None,
             ["docker"], [("docker", "write")], [("docker", "new and empty", "danger"), ("kate", "alarm: Oslo, Rome", "danger")], docker=pods(O, R)),
    ], ("warn", "The trap", "The change was right. Only the plan showed the damage."),
        hide=("kate",), docker=pods(B, O, R), state=THREE),

    step("Numbers or names", [
        beat("Kate makes a folder on her laptop, with containers in place of servers.", None,
             ["kate"], [("kate", "req")], [("kate", "folder: cities", "sand")]),
        beat("For each copy, Terraform writes an address into the state.", None,
             ["state"], [("state", "write")], [("state", "address and id", "violet")], state=THREE),
        beat("With count, the address has a number, and with for_each, it has a name.", "With count, the address has a number, and with for each, it has a name.",
             ["state"], [], [("state", '1 or "oslo"', "violet")]),
    ], ("insight", "Key idea", "The address decides which server belongs to which line.")),

    step("Values from outside", [
        beat("The file has the list of the cities at one place, as a variable.", None,
             ["file"], [], [("state", "var.cities", "violet")]),
        beat("Kate gives another value with the command, and the file stays the same.", None,
             ["kate"], [("kate", "req")], [("kate", "first_port = tea", "sand")]),
        beat("Terraform reads the type and the rule, and it refuses the value.", None,
             ["post"], [("file", "mine"), ("kate", "msg", 1200, "back")], [("post", "a number is required", "danger")]),
        beat("No container is there yet, so a wrong value costs nothing.", None,
             ["docker"], [], [("docker", "nothing changed", "mint")]),
    ], ("tip", "Do this", "Give each variable a type. Add a rule if the type is not enough.")),

    step("Try an expression", [
        beat("In the console, Kate sends an expression to Terraform.", None,
             ["kate"], [("kate", "req")], [("kate", "var.first_port + 1", "sand")]),
        beat("Terraform reads the values in the file, and it calculates the answer.", None,
             ["post"], [("file", "mine"), ("kate", "msg", 1200, "back")], [("post", "8102", "mint")]),
        beat("The file gives a name to a result: the local value last_port.", "The file gives a name to a result: the local value last port.",
             ["file"], [], [("state", "last_port = 8103", "violet")]),
        beat("An output shows both ports to a teammate, after the work.", None,
             ["post"], [("kate", "msg", 0, "back")], [("post", "8101 to 8103", "mint")]),
    ], ("insight", "Key idea", "A variable comes in, a local value stays in, an output goes out.")),

    step("Copies with a number", [
        beat("The block has count, and the list has three cities.", None,
             ["file"], [("file", "mine")], [("post", "count = 3", "sand")]),
        beat("Kate types yes, and Terraform starts three containers from one block.", None,
             ["docker"], [("kate", "req"), ("docker", "write", 1200)], [("docker", "Berlin, Oslo, Rome", "mint")], docker=pods(B, O, R)),
        beat("The state keeps three addresses, and none of them has a city.", None,
             ["state"], [("state", "write")], [("state", "0, 1, 2: no city", "violet")], state=THREE),
        beat("An order goes into the container of Oslo, the one in the middle.", None,
             ["docker"], [], [("docker", "order 1042 is in Oslo", "sand")]),
    ], ("insight", "Key idea", "For Terraform, Oslo is only number one.")),

    step("Berlin goes out of the list", [
        beat("Kate plans the list without Berlin, so Oslo gets number 0.", "Kate plans the list without Berlin, so Oslo gets number zero.",
             ["file"], [("kate", "req"), ("file", "mine", 1200)], [("kate", "only oslo and rome", "sand")]),
        beat("But in the state, number 0 is the container of Berlin.", "But in the state, number zero is the container of Berlin.",
             ["state"], [("state", "back", 0, "back")], [("state", "shop[0] is Berlin", "danger")]),
        beat("She types yes: numbers 0 and 1 are replaced, and number 2 goes.", "She types yes: numbers zero and one are replaced, and number two goes.",
             ["post"], [("docker", "kill")], [("post", "2 to add, 3 to destroy", "danger")], docker=pods()),
        beat("Two new containers come, and the order of Oslo is lost.", None,
             ["docker"], [("docker", "write"), ("state", "write", 1200)], [("docker", "no order 1042", "danger")], docker=pods(O, R), state={"rows": 2}),
    ], ("warn", "The trap", "All copies after the gap get another number."),
        docker=pods(B, O, R), state=THREE),

    step("Copies with a name", [
        beat("Now the file has a map, and each city is a key.", None,
             ["file"], [("file", "mine")], [("kate", "for_each", "sand")]),
        beat("The moved blocks give each address a name, and no container changes.", None,
             ["state"], [("state", "write")], [("state", 'now shop["oslo"]', "violet"), ("post", "0 to destroy", "mint")]),
        beat("Berlin goes out of the map, and only one address has no partner.", None,
             ["post"], [("file", "mine"), ("docker", "kill", 1200)], [("post", "1 to destroy", "mint")], docker=pods("", O, R), state={"rows": 2}),
        beat("Oslo and Rome stay, and the order is still there.", None,
             ["docker"], [], [("docker", "order 1042 is in Oslo", "mint")]),
    ], ("insight", "Key idea", "A key does not change when another key goes."),
        docker=pods(B, O, R), state=THREE),

    step("When you need it", [
        beat("For copies that are all the same, a number is enough.", None,
             ["file"], [], [("kate", "equal: count", "sand")]),
        beat("For cities, customers or teams, each copy gets its name.", None,
             ["file"], [], [("state", "names: for_each", "violet")]),
        beat("The pipeline counts the servers that a plan destroys.", None,
             ["git"], [("git", "back", 0, "back"), ("file", "mine", 1200)], [("post", "1 to destroy", "sand")], git={"open": 1}),
        beat("If the number is not zero, the pipeline stops and asks Kate.", None,
             ["kate"], [("kate", "msg", 0, "back")], [("kate", "a person says yes", "mint")]),
    ], ("tip", "Do this", "Search your files for count = length(. Is it a list of names?"),
        docker=pods("", O, R), state={"rows": 2}),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Kate is at the left, and Terraform is in the middle. The file main.tf and the state, an open "
           "notebook, are at the right. The servers of Berlin, Oslo and Rome, and Git are below.",
    "legend": [["a command", "req"], ["the file", "mine"], ["a look at the state or Git", "back"], ["an answer", "msg"], ["a change", "write"], ["a removal", "kill"]],
    "view": {"wide": [-275, -136, 550, 348], "phone": [-207, -170, 414, 380]},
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
