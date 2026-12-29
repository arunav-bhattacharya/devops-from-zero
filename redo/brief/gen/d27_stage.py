"""The lesson diagram of d27, "Publish an image safely": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d27_stage.py      writes redo/content/stage/d27.stage.json (only the object `stage`)

The map, the same places in each step:
  left top       Mia with her laptop
  middle         GitHub, which starts the job and keeps the workflow files
  right top      the project of the borrowed step: a signpost, whose name v3 can point to another road
  left below     the keys (parts 1, 4, 7), or Max at the gate (part 5)
  right below    the machine of the job
  bottom         the registry

The restaurant is not in the diagram. The results come from redo/brief/runs/d27. Places: see d38_stage.py.
"""
import json
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d27.stage.json"
LINK = ["mia", "act", "side", "yes", "cl", "job", "push"]
ALL = ["post", "pz", "pm", "pl", "pt", "mia", "action", "keys", "max", "cloud", "runner", "store"]
OLDWAY = {"arms": [{"dir": "V", "on": True}, {"dir": "-U"}]}
NEWWAY = {"arms": [{"dir": "V"}, {"dir": "-U", "on": True}]}

THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "GitHub", "tag": "over", "opts": {"on": "store"}},
    "pz": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pm": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "pl": {"kind": "LinkPoint", "at": [-1, 0], "phone": [-1, 0]},
    "pt": {"kind": "LinkPoint", "at": [0, 1], "phone": [0, 1]},
    "mia": {"kind": "Person", "at": [-13, -2], "phone": [-11, 0], "name": "Mia", "opts": person("Mia", hold="laptop")},
    "action": {"kind": "Signpost", "at": [2, 12], "phone": [0, 10], "name": "link-check", "opts": OLDWAY},
    "keys": {"kind": "Vault", "at": [-1, -12], "phone": [-1, -10], "name": "Secrets"},
    "max": {"kind": "Person", "at": [-1, -12], "phone": [-1, -10], "name": "Max", "opts": person("Max", hold="laptop")},
    "cloud": {"kind": "Server", "at": [-1, -12], "phone": [-1, -10], "name": "A cloud", "opts": {"units": 3, "a": 48}},
    "runner": {"kind": "Server", "at": [12, 1], "phone": [9, 1], "name": "The job", "opts": {"units": 3, "a": 48}},
    "store": {"kind": "Cabinet", "at": [12, -12], "phone": [9, -10], "name": "Registry", "opts": {"mat": "green"}},
}
LINKS = {"mia": ["mia", "pz"], "act": ["pm", "action", "both"], "side": ["pl", "keys", "both"], "yes": ["pl", "max", "both"], "cl": ["pl", "cloud", "both"], "job": ["pt", "runner", "both"], "push": ["runner", "store"]}
SLOTS = {
    "mia": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, -104], "phone": [0, -110]},
    "action": {"wide": [200, -114], "phone": [142, -100]},
    "side": {"wide": [-178, 160], "phone": [-118, 146]},
    "runner": {"wide": [178, 160], "phone": [124, 146]},
    "low": {"wide": [112, 214], "phone": [108, 206]},
}


def beat(say, voice=None, mark=(), move=(), notes=(), **sets):
    b = {"say": say}
    if voice:
        b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes])
    b["set"] = sets
    return b


def step(title, beats, rule, hide=(), **sets):
    hide = [h for h in hide if h != "side"] + [i for i, t in (("side", "keys"), ("yes", "max"), ("cl", "cloud")) if t in hide]
    out, links = [], [i for i in LINK if i not in hide]
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": [t for t in ALL if t not in hide], "set": sets, "links": {i: "hide" for i in hide if i in LINK}, "beats": out, "callout": list(rule)}


STEPS = [
    step("Nobody changed a line, and a key is out", [
        beat("Each night, GitHub starts the job from the same workflow file.", None,
             ["runner"], [("job", "msg")], [("post", "nightly.yml", "sand")]),
        beat("The job gets its key, and it borrows a step from another project.", None,
             ["keys", "action"], [("side", "mine", 0, "back"), ("act", "mine", 0, "back")], [("side", "REGISTRY_KEY", "sand"), ("action", "v3", "sand")]),
        beat("In this night, the same name v3 brings other code.", "In this night, the same name, version three, brings other code.",
             ["action"], [("act", "write", 0, "back")], [("action", "v3, new code", "danger")], action=NEWWAY),
        beat("The code prints the key into the log, and the run is green.", None,
             ["runner"], [("job", "write", 0, "back")], [("action", "v3, new code", "danger"), ("runner", "the key is in the log", "danger")]),
    ], ("warn", "The trap", "A green run says that the steps ended well, not what they did."), hide=["max", "cloud", "store", "push"]),

    step("Who decides what v3 is?", [
        beat("The workflow of Mia has only the name of the step, with version v3.", "The workflow of Mia has only the name of the step, with version three.",
             ["post"], [], [("post", "link-check@v3", "sand")]),
        beat("In each run, GitHub asks the other project for the commit of v3.", "In each run, GitHub asks the other project for the commit of version three.",
             ["action"], [("act", "msg")], [("post", "link-check@v3", "sand"), ("action", "25d5812", "mint")]),
        beat("The owner can move the name, and so can a stranger in this project.", None,
             ["action"], [], [("post", "link-check@v3", "sand"), ("action", "18d7642", "danger")], action=NEWWAY),
        beat("Then the job gets the new commit, and Mia gets no message.", None,
             ["runner"], [("act", "write", 0, "back"), ("job", "write", 1200)], [("post", "link-check@v3", "sand"), ("action", "18d7642", "danger"), ("mia", "no message", "sand")]),
    ], ("insight", "Key idea", "The owner of the name decides, in each run again."), hide=["keys", "max", "cloud", "side", "store", "push"]),

    step("The lockfile has the commit id", [
        beat("Mia runs the lock tool, and it asks for the commit of each action.", None,
             ["mia", "action"], [("mia", "req"), ("act", "msg", 1200)], [("mia", "gh actions-lock", "violet")]),
        beat("It writes the ids into a file beside the workflow.", None,
             ["post"], [], [("post", "actions.lock: 25d5812", "violet"), ("action", "25d5812", "mint")]),
        beat("Now a stranger moves the name to other code again.", None,
             ["action"], [], [("post", "actions.lock: 25d5812", "violet"), ("action", "18d7642", "danger")], action=NEWWAY),
        beat("The job takes the commit of the lockfile, so nothing changes for Mia.", None,
             ["runner"], [("job", "mine")], [("post", "actions.lock: 25d5812", "violet"), ("action", "18d7642", "danger"), ("runner", "runs 25d5812", "mint")]),
    ], ("tip", "Do this", "Look at the versions first. The lock takes the commits of this moment."), hide=["keys", "max", "cloud", "side", "store", "push"]),

    step("A key for one job", [
        beat("The old key is out of the safe, because the release does not need it.", None,
             ["keys"], [], [("side", "empty", "mint")]),
        beat("When the job starts, GitHub makes a new key only for this job.", None,
             ["runner"], [("job", "mine")], [("side", "empty", "mint"), ("runner", "GITHUB_TOKEN", "violet")]),
        beat("It can read the code and write packages, and it opens the registry.", None,
             ["store"], [("push", "mine")], [("side", "empty", "mint"), ("runner", "packages: write", "violet"), ("low", "open for this job", "mint")]),
        beat("The job ends, and the key in an old log opens nothing.", None,
             ["store"], [], [("side", "empty", "mint"), ("runner", "the key ended", "sand"), ("low", "closed", "mint")]),
    ], ("insight", "Key idea", "A bad step has all that its job has. So give the job little."), hide=["max", "cloud", "action", "act"]),

    step("The gate in front of the job", [
        beat("Mia pushes the tag v1.5.0, and the release starts.", "Mia pushes the tag, version one point five, and the release starts.",
             ["mia"], [("mia", "req")], [("mia", "tag v1.5.0", "sand")]),
        beat("The job names the environment production, a gate. So GitHub makes the job wait.", None,
             ["post"], [], [("post", "production: waiting", "violet")]),
        beat("GitHub asks Max, and he looks at the changes behind the tag.", None,
             ["max"], [("yes", "msg")], [("post", "production: waiting", "violet"), ("side", "reads the changes", "sand")]),
        beat("He says yes, and only now does the machine of the job start.", None,
             ["max", "runner"], [("yes", "write", 0, "back"), ("job", "msg", 1300)], [("post", "production: open", "mint"), ("side", "yes", "mint"), ("runner", "the job starts", "mint")]),
    ], ("warn", "The trap", "An environment with no rule stops nobody."), hide=["keys", "cloud", "action", "act", "store", "push"]),

    step("From the tag to the registry", [
        beat("The job takes the code of the tag, and builds the image one time.", None,
             ["runner"], [("job", "mine")], [("runner", "shop, version 1.5.0", "violet")]),
        beat("It pushes the image to the registry with its own key.", None,
             ["store"], [("push", "write")], [("runner", "shop, version 1.5.0", "violet"), ("low", "shop:1.5.0", "mint")]),
        beat("The registry has a digest for it, and GitHub shows the same one.", None,
             ["store", "post"], [("job", "write", 0, "back")], [("post", "sha256:2a9676...", "mint"), ("low", "sha256:2a9676...", "mint")]),
        beat("Mia compares the two numbers, and then she knows that it is her image.", None,
             ["mia"], [("mia", "write", 0, "back")], [("mia", "the same digest", "mint"), ("post", "sha256:2a9676...", "mint"), ("low", "sha256:2a9676...", "mint")]),
    ], ("insight", "Key idea", "The name 1.5.0 can move. The digest cannot."), hide=["keys", "max", "cloud", "side", "action", "act"]),

    step("New keys and new versions", [
        beat("For a deploy, the job shows the cloud a signed paper from GitHub.", None,
             ["cloud"], [("job", "msg", 0, "back"), ("cl", "msg", 1200)], [("side", "who are you?", "sand")]),
        beat("The cloud knows this project, and gives a key for one hour.", None,
             ["cloud"], [("cl", "mine", 0, "back"), ("job", "mine", 1200)], [("side", "a key for one hour", "mint")]),
        beat("The login action has a new version, and Dependabot sees it.", None,
             ["action"], [("act", "msg")], [("action", "4.8.0", "sand")], action={**OLDWAY, "name": "login-action"}),
        beat("It opens a pull request, and Mia reads the change in the morning.", None,
             ["mia"], [("mia", "write", 0, "back")], [("action", "4.8.0", "sand"), ("post", "a pull request", "mint")]),
    ], ("tip", "Do this", "Let a new version get seven days old before you take it."), hide=["keys", "max", "store", "push"], action={"name": "login-action"}),

    step("How much of this do you need?", [
        beat("You want a private image for a test? Push it from your laptop.", None,
             ["mia"], [], [("mia", "docker push", "sand")]),
        beat("Your job has a secret or can write? Then lock its steps.", None,
             ["post", "action"], [("act", "msg")], [("post", "actions.lock", "violet")]),
        beat("Other people start your image? Then a person says yes before the push.", None,
             ["max", "store"], [("yes", "write", 0, "back"), ("push", "write", 1300)], [("post", "actions.lock", "violet"), ("side", "yes", "mint"), ("low", "for all people", "mint")]),
    ], ("tip", "Do this", "Look for the word uses in the workflow that has a secret."), hide=["keys", "cloud"]),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Mia with a laptop is at the left, and GitHub is in the middle. A signpost at the right is the project of a borrowed step. "
           "The machine of the job is at the right below, and the registry is at the bottom. At the left below are the secrets, or Max, who says yes.",
    "legend": [["a push by Mia", "req"], ["a start or a question", "msg"], ["code or a key", "mine"], ["a result or an image", "write"]],
    "view": {"wide": [-275, -136, 550, 422], "phone": [-207, -150, 414, 426]},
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
