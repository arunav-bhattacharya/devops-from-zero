"""The lesson diagram of d34, "One module for test and production": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d34_stage.py      writes redo/content/stage/d34.stage.json (only the object `stage`)

The map is the one of d31 to d33, the same places in each step:
  left           Peter with his laptop
  middle         Terraform
  right          the module (inner), and the two short folders of the environments (outer)
  below          Docker with the mail programs (blue: mailer-test, purple: mailer-prod), and the test file

All facts come from redo/brief/runs/d34. The paper pattern of the film is not in the diagram.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d34.stage.json"
ALL = ["post", "pl", "pc", "pd", "p1", "p2", "peter", "module", "envs", "docker", "tests"]
LINK = ["peter", "module", "envs", "docker", "tests"]
THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "Terraform", "opts": {"on": "api"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pc": {"kind": "LinkPoint", "at": [-2, 0], "phone": [-3, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "peter": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Peter", "opts": person("Peter", hold="laptop")},
    "module": {"kind": "Form", "at": [-2, 10], "phone": [-3, 8], "name": "Module", "tag": "over", "opts": {"scale": 1.2, "rows": [{}, {}]}},
    "envs": {"kind": "Form", "at": [2, 13], "phone": [0, 10], "name": "envs", "opts": {"scale": 1.2, "rows": [{}, {}]}},
    "docker": {"kind": "ClusterNode", "at": [1, -11], "phone": [1, -10], "name": "Docker", "opts": {"pods": [], "kubelet": False}},
    "tests": {"kind": "Form", "at": [11, -1], "phone": [10, -1], "name": "Test file", "opts": {"scale": 1.2, "rows": [{}, {}]}},
}
LINKS = {"peter": ["peter", "pl", "both"], "module": ["module", "pc"], "envs": ["pd", "envs", "both"], "docker": ["p1", "docker", "both"], "tests": ["p2", "tests", "both"]}
SLOTS = {
    "peter": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "envs": {"wide": [210, 20], "phone": [140, 27]},
    "docker": {"wide": [-140, 194], "phone": [-126, 190]},
    "tests": {"wide": [140, 194], "phone": [126, 190]},
}


def beat(say, voice=None, mark=(), move=(), notes=(), **sets):
    b = {"say": say}
    if voice:
        b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes])
    b["set"] = sets
    return b


def step(title, show, beats, rule, **sets):
    out = []
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in LINK if i in show}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": show, "set": sets, "beats": out, "callout": list(rule)}


def pods(*p):
    return {"pods": list(p)}


T, P = "blue", "purple"
BOTH = pods(T, P)
NOMOD = [x for x in ALL if x not in ("module", "tests")]      # before the module is there
NOTEST = [x for x in ALL if x != "tests"]                     # before the test file is there
STEPS = [
    step("Two copied folders, one old line", NOMOD, [
        beat("Each environment has its own folder, and each folder has all the settings.", None,
             ["envs"], [("envs", "back", 0, "back")], [("envs", "41 lines, two times", "sand")]),
        beat("Terraform builds both mail programs from them, with no error.", None,
             ["docker"], [("docker", "write")], [("docker", "mailer-test, mailer-prod", "sand"), ("post", "no error", "sand")]),
        beat("But the purple one, production, reads the test database.", None,
             ["docker"], [], [("docker", "prod reads db-test", "danger")]),
        beat("Peter compares the folders, and this line is equal in both.", None,
             ["peter", "envs"], [], [("envs", "db-test, db-test", "danger"), ("peter", "diff shows 3 lines", "sand")]),
    ], ("warn", "The trap", "diff shows what differs. It does not show what must differ."), docker=BOTH),

    step("The shape gets a place of its own", NOTEST, [
        beat("Peter puts the shape of the mail program into one module.", None,
             ["module"], [("peter", "req")], [("peter", "modules/mailer", "mint")]),
        beat("Each environment calls this module with its own values.", None,
             ["envs"], [("envs", "back", 0, "back"), ("module", "mine", 1200)], [("envs", "2 calls", "violet")]),
        beat("Terraform puts both together, and builds the real containers.", None,
             ["post"], [("docker", "write")], [("post", "shape + values", "violet"), ("docker", "one for each call", "mint")]),
        beat("The containers are the real things, and the module is only the description.", None,
             ["docker"], [], [("docker", "real containers", "sand")]),
    ], ("insight", "Key idea", "One shape, many calls."), docker=BOTH),

    step("Two values in, two values out", NOTEST, [
        beat("The module asks for two inputs: the environment and the port.", None,
             ["module"], [("module", "mine")], [("post", "env, port", "violet")]),
        beat("With prod, the module makes the names mailer-prod and db-prod.", "With prod, the module makes the names mailer prod and D B prod.",
             ["post"], [("envs", "back", 0, "back")], [("envs", "env = prod", "violet"), ("post", "db-prod", "mint")]),
        beat("The outputs go back to the folder: an address and a name.", None,
             ["envs"], [("envs", "msg")], [("envs", "address, container", "mint")]),
        beat("All other things in the module stay hidden from the folder.", None,
             ["module"], [], [("post", "the rest is inside", "sand")]),
    ], ("tip", "Do this", "Ask only for what differs, and make the rest from it."), docker=BOTH),

    step("Two short folders, two states", NOTEST, [
        beat("Both folders are short now, and only two lines differ.", None,
             ["envs"], [], [("envs", "21 lines each", "mint")]),
        beat("Peter types init, and Terraform finds the folder of the module.", None,
             ["module"], [("peter", "req"), ("module", "mine", 1200)], [("post", "module found", "mint")]),
        beat("A wrong word for the environment stops at the plan.", None,
             ["post"], [("envs", "back", 0, "back"), ("peter", "msg", 1200, "back")], [("post", "env = tset", "danger"), ("peter", "only test or prod", "sand")]),
        beat("Each folder has its own state, so the two never mix.", None,
             ["envs"], [], [("envs", "2 states", "violet")]),
    ], ("insight", "Key idea", "One folder and one state for each environment."), docker=BOTH),

    step("The running containers come over", NOTEST, [
        beat("The first plan wants to destroy the test container and build it again.", None,
             ["post"], [("peter", "req")], [("post", "2 to destroy", "danger")]),
        beat("Moved blocks tell Terraform the new address, and all numbers are zero.", None,
             ["envs"], [("envs", "back", 0, "back")], [("envs", "moved", "violet"), ("post", "0 to destroy", "mint")]),
        beat("In production, the purple container goes, because its database is wrong.", None,
             ["docker"], [("docker", "kill")], [("post", "1 to destroy", "sand"), ("docker", "without db-test", "sand")], docker=pods(T)),
        beat("A new one comes, and it reads the database of production.", None,
             ["docker"], [("docker", "write")], [("docker", "prod reads db-prod", "mint")], docker=BOTH),
    ], ("tip", "Do this", "Ask for each destroy: do I want this one?"), docker=BOTH),

    step("A test with a stand-in for Docker", ALL, [
        beat("The test file gives the module the word prod.", None,
             ["tests"], [("tests", "back", 0, "back"), ("module", "mine", 1200)], [("tests", "env = prod", "violet")]),
        beat("A stand-in answers in place of Docker, so nothing real is built.", None,
             ["post"], [], [("post", "mock provider", "violet"), ("docker", "not used", "sand")]),
        beat("Peter writes the old mistake into the module, and the test stops.", None,
             ["module", "tests"], [("module", "mine"), ("tests", "msg", 1200)], [("tests", "1 failed: db-test", "danger")]),
        beat("With the right line again, both tests pass.", None,
             ["tests"], [("module", "mine"), ("tests", "msg", 1200)], [("tests", "2 passed", "mint")]),
    ], ("insight", "Key idea", "The test shows the line that diff does not show."), docker=BOTH),

    step("One change reaches both", ALL, [
        beat("Peter changes the restart rule in the module, one time.", None,
             ["module"], [("module", "mine")], [("post", "restart = always", "violet")]),
        beat("The plan of each folder shows this change.", None,
             ["envs"], [("envs", "msg")], [("envs", "1 to change each", "sand")]),
        beat("He applies it in test first, and looks at the blue container.", None,
             ["docker"], [("peter", "req"), ("docker", "write", 1200)], [("docker", "mailer-test: always", "mint")]),
        beat("Production comes later, after the test is good.", None,
             ["docker"], [("docker", "write")], [("docker", "both: always", "mint")]),
    ], ("warn", "The trap", "A mistake in the module reaches both environments too."), docker=BOTH),

    step("When you need it", ALL, [
        beat("One small environment needs only one plain folder.", None,
             ["envs"], [], [("envs", "1 folder", "sand")]),
        beat("Test and production need the same shape, so they need a module.", None,
             ["module"], [("module", "mine"), ("envs", "back", 600, "back")], [("post", "1 module, 2 calls", "violet")]),
        beat("The test file guards the values that must differ.", None,
             ["tests"], [("tests", "back", 0, "back")], [("tests", "db-prod for prod", "mint")]),
        beat("Now each mail program reads its own database.", None,
             ["docker"], [("docker", "write")], [("docker", "db-test, db-prod", "mint")]),
    ], ("tip", "Do this", "Compare your two folders, and look for a line that must differ."), docker=BOTH),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Peter is at the left, and Terraform is in the middle. The module and the two folders of the "
           "environments are at the right. Docker with the two mail programs, and the test file, are below.",
    "legend": [["a command", "req"], ["the module", "mine"], ["values of a folder or a test", "back"], ["an answer", "msg"], ["a change", "write"], ["a removal", "kill"]],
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
