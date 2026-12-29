"""The lesson diagram of d31, "Your first Terraform": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d31_stage.py      writes redo/content/stage/d31.stage.json (only the object `stage`)

The map, the same places in each step:
  left           Rosa with her laptop (in step 8 a colleague in the office)
  middle         Terraform, which compares and builds (in step 1 a laptop, because Rosa works by hand)
  right          main.tf, the desired state (inner), and the state, an open notebook (outer). Step 1: a customer
  below          Docker with its containers (blue: tea-shop, green: a new tea-shop, purple: started by hand), and Git

The builder of the film is not in the diagram. All numbers come from redo/brief/runs/d31. Places: see d38_stage.py.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d31.stage.json"
ROSA = person("Rosa", hold="laptop")
OFFICE = person("Leo", hold="laptop")
EMMA = person("Emma", face="left", hold="phone")
POST = ["post", "pl", "pc", "pd", "p1", "p2"]
ALL = POST + ["hand", "rosa", "office", "emma", "file", "state", "docker", "git"]
LINK = ["rosa", "office", "file", "state", "docker", "git"]
THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "Terraform", "opts": {"on": "api"}},
    "hand": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "Setup by hand", "opts": {"on": "laptop"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pc": {"kind": "LinkPoint", "at": [-2, 0], "phone": [-3, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "rosa": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Rosa", "opts": ROSA},
    "office": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Office", "opts": OFFICE},
    "file": {"kind": "Form", "at": [-2, 10], "phone": [-3, 8], "name": "main.tf", "tag": "over", "opts": {"scale": 1.2, "rows": [{}, {}]}},
    "state": {"kind": "Ledger", "at": [2, 13], "phone": [0, 10], "name": "State", "opts": {"rows": 0}},
    "emma": {"kind": "Person", "at": [2, 13], "phone": [0, 10], "name": "Customer", "opts": EMMA},
    "docker": {"kind": "ClusterNode", "at": [1, -11], "phone": [1, -10], "name": "Docker", "opts": {"pods": [], "kubelet": False}},
    "git": {"kind": "Cabinet", "at": [11, -1], "phone": [10, -1], "name": "Git"},
}
LINKS = {"rosa": ["rosa", "pl", "both"], "office": ["office", "pl", "both"], "file": ["file", "pc"], "state": ["pd", "state", "both"], "docker": ["p1", "docker", "both"], "git": ["p2", "git", "both"]}
SLOTS = {
    "rosa": {"wide": [-210, 20], "phone": [-140, 27]},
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


def step(title, beats, rule, hide=("office", "emma", "hand"), **sets):
    out, links = [], [i for i in LINK if i not in hide]
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": [t for t in ALL if t not in hide], "set": sets, "links": {i: "hide" for i in hide if i in LINKS}, "beats": out, "callout": list(rule)}


def pods(*p):
    return {"pods": list(p)}


ON, NEW, HAND = "blue", "green", "purple"
STEPS = [
    step("Forty settings in one head", [
        beat("Rosa started the shop by hand, and no file says how she did it.", None,
             ["rosa"], [("rosa", "req"), ("docker", "req", 1000)], [("rosa", "all in her head", "sand")], docker=pods(ON)),
        beat("The shop runs, so nobody sees that Git has no file for it.", None,
             ["git"], [], [("git", "no setup in Git", "danger")]),
        beat("Then the shop is lost, and nobody can build it again.", None,
             ["docker"], [], [("docker", "the shop is gone", "danger"), ("state", "closed all day", "danger")], docker=pods()),
    ], ("warn", "The trap", "A setup that works hides the fact that nobody wrote it down."),
        hide=("office", "post", "file", "state"), docker=pods(ON)),

    step("A drawing, not a list of steps", [
        beat("Now Rosa writes a file that says what must exist: one container.", None,
             ["file"], [], [("rosa", "what, not how", "violet")]),
        beat("Terraform reads the file, and then it looks at the real world.", None,
             ["post"], [("file", "mine"), ("docker", "back", 1200, "back")], [("docker", "nothing here", "sand")]),
        beat("It finds the steps by itself, because it knows the end.", None,
             ["post"], [], [("post", "finds the difference", "mint")]),
        beat("The file goes into Git, so a teammate can read each change.", None,
             ["git"], [("git", "write")], [("git", "main.tf is here", "mint")], git={"open": 1}),
    ], ("insight", "Key idea", "The file says the result. Terraform finds the steps.")),

    step("The file", [
        beat("The file has two resources: an image, and a container with the name tea-shop.", None,
             ["file"], [], [("rosa", "2 resources", "sand")]),
        beat("With init, Terraform gets the provider, the program that talks to Docker.", None,
             ["post"], [("rosa", "req")], [("post", "provider 4.7.0", "violet")]),
        beat("The lock file keeps this version, and it goes into Git too.", None,
             ["git"], [("git", "write")], [("git", "main.tf and lock file", "mint")], git={"open": 1}),
        beat("With validate, Terraform reads only the file, and it does not ask Docker.", None,
             ["file"], [("rosa", "req"), ("file", "mine", 1200)], [("post", "the file is valid", "mint")]),
    ], ("insight", "Key idea", "A provider is the way to one platform. A resource is one thing in it.")),

    step("Plan, then apply", [
        beat("For the plan, Terraform reads the file and finds nothing in Docker.", None,
             ["post"], [("rosa", "req"), ("file", "mine", 1200)], [("docker", "nothing here", "sand")]),
        beat("It sends Rosa a list: 2 to add, and nothing to destroy.", "It sends Rosa a list: two to add, and nothing to destroy.",
             ["rosa"], [("rosa", "msg", 0, "back")], [("rosa", "2 to add", "mint")]),
        beat("Docker is still empty, because a plan changes nothing.", None,
             ["docker"], [], [("docker", "still empty", "sand")]),
        beat("Rosa types yes, and then the provider builds the container.", None,
             ["docker"], [("rosa", "req"), ("docker", "write", 1200)], [("rosa", "apply, and yes", "violet"), ("docker", "tea-shop is open", "mint")], docker=pods(NEW)),
    ], ("tip", "Do this", "Read the last line of the plan before you type yes.")),

    step("The state", [
        beat("After the work, Terraform writes the name and the real id into the state.", None,
             ["state"], [("docker", "back", 0, "back"), ("state", "write", 1200)], [("state", "id 2b9a62a62049", "violet")], state={"rows": 2}),
        beat("At the next run, it takes the id and asks Docker for the settings.", None,
             ["docker"], [("state", "back", 0, "back"), ("docker", "back", 1200, "back")], [("docker", "id 2b9a62a62049", "violet")]),
        beat("The file, the state and the container agree, so there are no changes.", None,
             ["post"], [("rosa", "msg", 0, "back")], [("post", "no changes", "mint")]),
        beat("The state can hold passwords, so it does not go into Git.", None,
             ["state"], [], [("git", "no state here", "danger")]),
    ], ("insight", "Key idea", "The state joins the name in the file with the real thing."),
        docker=pods(ON)),

    step("Small change, large change", [
        beat("Rosa changes the restart rule, and the plan shows a wave.", None,
             ["file"], [("file", "mine"), ("rosa", "msg", 1200, "back")], [("rosa", "1 to change", "sand")]),
        beat("Docker changes the same container, and the id stays the same.", None,
             ["docker"], [("docker", "write")], [("docker", "id 2b9a62a62049", "mint")]),
        beat("Then she changes the port, and the plan shows a minus and a plus.", None,
             ["file"], [("file", "mine"), ("rosa", "msg", 1200, "back")], [("rosa", "1 to add, 1 to destroy", "danger")]),
        beat("The old container goes away, and a new one comes with a new id.", "The old container goes away, and a new one comes with a new I D number.",
             ["docker", "state"], [("docker", "write"), ("state", "write", 1300)], [("docker", "new: id 96df932c2aae", "sand"), ("state", "the new id", "violet")], docker=pods(NEW)),
    ], ("warn", "The trap", "One small edit in the file can replace the complete thing."),
        docker=pods(ON), state={"rows": 2}),

    step("The server is gone, and comes back", [
        beat("Rosa removes the container by hand, but the state still has its id.", "Rosa removes the container by hand, but the state still has its I D number.",
             ["docker"], [], [("docker", "tea-shop is gone", "danger")], docker=pods("", HAND)),
        beat("Terraform asks for this id, and Docker does not know it any more.", None,
             ["post"], [("state", "back", 0, "back"), ("docker", "back", 1200, "back")], [("post", "1 to add", "sand")]),
        beat("In seconds, the shop is back, but the files that it wrote are lost.", None,
             ["docker"], [("docker", "write"), ("state", "write", 1200)], [("docker", "the setup, not the data", "mint")], docker=pods(NEW, HAND)),
        beat("Destroy removes only the things in the state, and the other container stays.", None,
             ["docker"], [("rosa", "req"), ("docker", "kill", 1200)], [("docker", "not in the state: it stays", "mint"), ("state", "empty again", "sand"), ("post", "2 to destroy", "sand")], docker=pods("", HAND), state={"rows": 0}),
    ], ("insight", "Key idea", "The file brings the setup back. A backup brings the data back."),
        docker=pods(ON, HAND), state={"rows": 2}),

    step("When you need it", [
        beat("For some containers on one computer, a Compose file is enough.", None,
             ["docker"], [], [("docker", "one computer: Compose", "sand")]),
        beat("For servers, networks and storage, the office uses the files from Git.", None,
             ["git"], [("git", "back", 0, "back")], [("git", "main.tf and lock file", "mint"), ("docker", "a new server", "sand")], git={"open": 1}),
        beat("The server is new and empty, so the plan has only things to add.", None,
             ["post"], [("file", "mine"), ("office", "msg", 1200, "back")], [("post", "2 to add", "mint")]),
        beat("One yes, and the shop is open, while Rosa stays on holiday.", None,
             ["docker"], [("docker", "write"), ("state", "write", 1200)], [("docker", "tea-shop is open", "mint")], docker=pods(NEW), state={"rows": 2}),
    ], ("tip", "Do this", "Write the first three settings of one server into a file."),
        hide=("rosa", "emma", "hand")),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Rosa is at the left, and Terraform is in the middle. The file main.tf and the state, an open "
           "notebook, are at the right. Docker with its containers and Git are below.",
    "legend": [["a command", "req"], ["the file", "mine"], ["a look at the real world", "back"], ["the plan", "msg"], ["a change", "write"], ["a removal", "kill"]],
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
