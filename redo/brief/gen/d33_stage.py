"""The lesson diagram of d33, "The state: the memory of Terraform": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d33_stage.py      writes redo/content/stage/d33.stage.json (only the object `stage`)

The map is the one of d31 and d32, the same places in each step:
  left           Zoe with her laptop
  middle         Terraform
  right          main.tf (inner), and the state, an open notebook with the addresses (outer)
  below          Docker with the databases (blue: calm-owl, purple: brave-fox), and Tom with his laptop

All numbers come from redo/brief/runs/d33. The library of the film is not in the diagram.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d33.stage.json"
ALL = ["post", "pl", "pc", "pd", "p1", "p2", "zoe", "file", "state", "docker", "tom"]
LINK = ["zoe", "file", "state", "docker", "tom"]
THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "Terraform", "opts": {"on": "api"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pc": {"kind": "LinkPoint", "at": [-2, 0], "phone": [-3, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "zoe": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Zoe", "opts": person("Zoe", hold="laptop")},
    "file": {"kind": "Form", "at": [-2, 10], "phone": [-3, 8], "name": "main.tf", "tag": "over", "opts": {"scale": 1.2, "rows": [{}, {}]}},
    "state": {"kind": "Ledger", "at": [2, 13], "phone": [0, 10], "name": "State", "opts": {"rows": 0}},
    "docker": {"kind": "ClusterNode", "at": [1, -11], "phone": [1, -10], "name": "Docker", "opts": {"pods": [], "kubelet": False}},
    "tom": {"kind": "Person", "at": [11, -1], "phone": [10, -1], "name": "Tom", "opts": person("Tom", face="left", hold="laptop")},
}
LINKS = {"zoe": ["zoe", "pl", "both"], "file": ["file", "pc"], "state": ["pd", "state", "both"], "docker": ["p1", "docker", "both"], "tom": ["p2", "tom", "both"]}
SLOTS = {
    "zoe": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "state": {"wide": [210, 20], "phone": [140, 27]},
    "docker": {"wide": [-140, 194], "phone": [-126, 190]},
    "tom": {"wide": [140, 194], "phone": [126, 190]},
}


def beat(say, voice=None, mark=(), move=(), notes=(), **sets):
    b = {"say": say}
    if voice:
        b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes])
    b["set"] = sets
    return b


def step(title, beats, rule, **sets):
    out = []
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in LINK}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": ALL, "set": sets, "beats": out, "callout": list(rule)}


def pods(*p):
    return {"pods": list(p)}


C, F = "blue", "purple"
STEPS = [
    step("Two states, two databases", [
        beat("Docker has one database, in blue, and only Tom has its state.", None,
             ["tom"], [], [("tom", "has the state", "sand"), ("docker", "calm-owl", "sand")]),
        beat("Zoe types apply with the same files, but her state is empty.", None,
             ["state"], [("zoe", "req"), ("state", "back", 1200, "back")], [("state", "empty", "danger")]),
        beat("So Terraform builds all things again, with no error.", None,
             ["post"], [("file", "mine"), ("docker", "write", 1200)], [("post", "4 to add", "danger"), ("docker", "calm-owl, brave-fox", "danger")], docker=pods(C, F)),
        beat("Zoe puts the new address into the shop, and new orders go there.", None,
             ["zoe"], [("zoe", "msg", 0, "back")], [("zoe", "to brave-fox", "danger")]),
    ], ("warn", "The trap", "Zero to destroy looks safe. Read the number of add too."), docker=pods(C), state={"rows": 0}),

    step("What is in the state", [
        beat("On the laptop of Tom, the state has four lines.", None,
             ["state"], [("tom", "req"), ("state", "back", 1200, "back")], [("state", "4 addresses", "violet")]),
        beat("Each line joins an address in the file with a real id.", "Each line joins an address in the file with a real I D number.",
             ["file", "state"], [("file", "mine")], [("state", "main: 4b8d1b...", "violet")]),
        beat("Docker has the same id, at the blue database.", None,
             ["docker"], [("docker", "back", 0, "back")], [("docker", "4b8d1b...", "mint")]),
    ], ("insight", "Key idea", "The state joins your files with the real world."), docker=pods(C, F), state={"rows": 4}),

    step("Names, passwords and the refresh", [
        beat("The names end with two random words, so the two databases never meet.", None,
             ["docker"], [], [("docker", "calm-owl, brave-fox", "sand")]),
        beat("The words and the password stand in the state, in plain text.", None,
             ["state"], [("state", "back", 0, "back")], [("state", "practice-only", "danger")]),
        beat("Before a plan, Terraform asks Docker for each id in this state.", None,
             ["post"], [("state", "back", 0, "back"), ("docker", "req", 1200)], [("post", "refresh", "sand")]),
        beat("It asks for the blue one, but not for the purple one.", None,
             ["docker"], [("docker", "msg", 0, "back")], [("docker", "only calm-owl", "violet")]),
    ], ("insight", "Key idea", "Terraform does not search for things that are not in its state."), docker=pods(C, F), state={"rows": 4}),

    step("The repair", [
        beat("Zoe puts the first address into the shop again.", None,
             ["zoe"], [], [("zoe", "to calm-owl", "mint")]),
        beat("She copies three orders from the purple database to the blue one.", None,
             ["docker"], [], [("docker", "COPY 3", "mint")]),
        beat("In her own folder, she types destroy, and only brave-fox is in this state.", "In her own folder, she types destroy, and only brave fox is in this state.",
             ["state"], [("zoe", "req"), ("state", "back", 1200, "back")], [("state", "brave-fox", "violet"), ("post", "4 to destroy", "sand")]),
        beat("The purple database goes, and the blue one stays with all seven orders.", None,
             ["docker"], [("docker", "kill")], [("docker", "7 orders", "mint"), ("state", "empty", "sand")], docker=pods(C), state={"rows": 0}),
    ], ("tip", "Do this", "Read the names in the plan before you say yes to destroy."), docker=pods(C, F), state={"rows": 4}),

    step("A new name, and a thing made by hand", [
        beat("In the file of Tom, the database gets a better name: db.", "In the file of Tom, the database gets a better name, D B, for database.",
             ["file"], [("file", "mine")], [("post", "1 to add, 1 to destroy", "danger")]),
        beat("A moved block changes only the address, and the id stays.", None,
             ["state"], [("state", "write")], [("state", "main is db now", "violet"), ("post", "0 to destroy", "mint")]),
        beat("The network was made by hand, so it is not in the state.", None,
             ["docker"], [], [("docker", "tea-net: by hand", "sand")]),
        beat("An import block brings it in, and nothing is built.", None,
             ["state"], [("docker", "back", 0, "back"), ("state", "write", 1200)], [("state", "5 addresses", "mint"), ("post", "1 to import", "mint")], state={"rows": 5}),
    ], ("insight", "Key idea", "Both blocks change the state, and not the real thing."), docker=pods(C), state={"rows": 4}),

    step("Changes by hand", [
        beat("In the night, a teammate changes a setting of the database by hand.", None,
             ["docker"], [], [("docker", "restart = no", "danger")]),
        beat("The refresh finds it: the file and the real world are different.", None,
             ["post"], [("docker", "back", 0, "back"), ("file", "mine", 1200)], [("post", "drift", "danger")]),
        beat("Zoe types apply, and the value of the file comes back.", None,
             ["docker"], [("zoe", "req"), ("docker", "write", 1200)], [("docker", "unless-stopped", "mint"), ("post", "1 to change", "mint")]),
    ], ("tip", "Do this", "If the change by hand is right, write it into the file."), docker=pods(C), state={"rows": 5}),

    step("One state, one lock", [
        beat("Tom moves the state from his laptop to a PostgreSQL database.", None,
             ["tom"], [("tom", "req"), ("state", "write", 1200)], [("state", "backend: pg", "mint")], state={"rows": 5}),
        beat("Tom types apply, and his run takes the lock.", None,
             ["state"], [("tom", "req"), ("state", "back", 1200, "back")], [("state", "locked", "violet"), ("tom", "his run waits", "sand")]),
        beat("Zoe types plan at the same moment, and Terraform stops her.", None,
             ["zoe"], [("zoe", "req"), ("zoe", "msg", 1200, "back")], [("zoe", "no state lock", "danger")]),
        beat("Tom answers no, the lock opens, and the plan of Zoe works.", None,
             ["post"], [("tom", "msg"), ("zoe", "msg", 1200, "back")], [("state", "open", "mint"), ("zoe", "no changes", "mint"), ("tom", "types no", "sand")]),
    ], ("insight", "Key idea", "One state, in one place, and one run at a time."), docker=pods(C), state={"rows": 0}),

    step("When you need it", [
        beat("If you work alone on one laptop, a local file is enough.", None,
             ["zoe"], [], [("zoe", "local file + copy", "sand")]),
        beat("For two people or a pipeline, the state needs one shared place.", None,
             ["state"], [("zoe", "req"), ("tom", "req", 600), ("state", "back", 1500, "back")], [("state", "backend and lock", "violet")]),
        beat("Zoe makes her small change again, and it is one change.", None,
             ["post"], [("file", "mine"), ("docker", "write", 1200)], [("post", "1 to change", "mint"), ("docker", "calm-owl, more memory", "mint")]),
    ], ("tip", "Do this", "Ask in your team: where is the state file, and who has it?"), docker=pods(C), state={"rows": 5}),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Zoe is at the left, and Terraform is in the middle. The file main.tf and the state, an open "
           "notebook, are at the right. Docker with the databases, and Tom with his laptop, are below.",
    "legend": [["a command", "req"], ["the file", "mine"], ["a look at the state or Docker", "back"], ["an answer", "msg"], ["a change", "write"], ["a removal", "kill"]],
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
