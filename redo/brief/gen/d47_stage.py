"""The lesson diagram of d47, "GitOps with Argo CD": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d47_stage.py      writes redo/content/stage/d47.stage.json (only the object `stage`)

The map, the same places in each step:
  left           Grace with her laptop
  right          the Git repository: a cabinet with the files
  middle         Argo CD (from step 3 on; before that, only the API server of the cluster)
  below          the server of the cluster with the copies of the page, and the ConfigMap in the cluster as a form with the address

A copy: green = it has the right address, orange = it has the old address, grey = it waits or cannot start, red = gone. The railway of the film is not in the diagram.
The run behind it: redo/brief/runs/d47.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d47.stage.json"
BASE = ["post", "pl", "pd", "p1", "p2", "grace", "git", "n1", "conf"]
LINK = ["grace", "git", "n1", "conf"]

THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "Cluster: API server", "opts": {"on": "api"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "grace": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Grace", "opts": person("Grace", hold="laptop")},
    "git": {"kind": "Cabinet", "at": [2, 13], "phone": [0, 10], "name": "Files in Git"},
    "n1": {"kind": "ClusterNode", "at": [1, -11], "phone": [1, -10], "name": "The booking page"},
    "conf": {"kind": "Form", "at": [11, -1], "phone": [10, -1], "name": "ConfigMap", "opts": {"scale": 1.35, "rows": [{}, {}]}},
}
LINKS = {"grace": ["grace", "pl", "both"], "git": ["pd", "git", "both"], "n1": ["p1", "n1", "both"], "conf": ["p2", "conf", "both"]}
SLOTS = {
    "grace": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "git": {"wide": [210, 32], "phone": [140, 39]},
    "n1": {"wide": [-140, 180], "phone": [-126, 175]},
    "conf": {"wide": [140, 180], "phone": [126, 175]},
}


def node(pods=""):
    """one letter for each copy: g (right address), o (old address), w (waits or cannot start), x (gone)"""
    return {"pods": [{"g": "new", "o": "on", "w": "plan", "x": "lost"}[c] for c in pods], "kubelet": True}


def addr(*r): return {"rows": [({"label": x} if x else {}) for x in r]}


NEW, OLD, NONE = addr("calendar-new", ""), addr("calendar-old", ""), addr("", "")


def beat(say, voice=None, mark=(), move=(), notes=(), **state):
    b = {"say": say}
    if voice: b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes]); b["set"] = state
    return b


def step(title, beats, rule, argo=True, **state):
    out = []
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in LINK}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": BASE, "set": state, "links": {}, "beats": out, "callout": list(rule)}


FROM_GIT = ("git", "mine", 0, "back")
STEPS = [
    step("The repair is only in the cluster", [
        beat("On Friday, the page asks for the calendar at the old address.", None,
             ["n1", "conf"], [("conf", "back", 0, "back")], [("n1", "Page error", "danger")]),
        beat("Leo writes the new address into the ConfigMap in the cluster.", "Leo writes the new address into the config map in the cluster.",
             ["conf"], [("conf", "req")], [("conf", "changed by hand", "sand")], conf=NEW),
        beat("The copies start again, and the page books visits.", None,
             ["n1"], [("n1", "msg")], [("n1", "Visit booked", "mint")], n1=node("gg")),
        beat("But the file in Git still has the old address.", None,
             ["git"], [], [("git", "still calendar-old", "danger")]),
    ], ("warn", "The trap", "The page works, so nobody looks at the files."), n1=node("oo"), conf=OLD),

    step("The next deploy takes the repair away", [
        beat("Grace compares the files with the cluster: kubectl diff.", "Grace compares the files with the cluster, with cube control diff.",
             ["grace"], [("grace", "req")], [("grace", "another address", "sand")]),
        beat("On Monday, a colleague applied all files of the folder.", None,
             ["grace"], [("grace", "mine")], [("grace", "kubectl apply", "violet")]),
        beat("So the old address came back into the ConfigMap.", "So the old address came back into the config map.",
             ["conf"], [("conf", "msg")], [("conf", "calendar-old again", "danger")], conf=OLD),
        beat("The new version started new copies, and they read the old address.", None,
             ["n1"], [("n1", "msg")], [("n1", "Page error", "danger")], n1=node("oo")),
    ], ("insight", "Key idea", "The command writes what the files say. It cannot know which value is better."), n1=node("gg"), conf=NEW),

    step("A program in the cluster gets the files", [
        beat("Argo CD runs in the cluster, beside the page.", "Argo C D runs in the cluster, beside the page.",
             ["post"], [], [("post", "Argo CD", "violet")]),
        beat("Its repo server gets the files from Git.", None,
             ["git"], [FROM_GIT], [("git", "the folder k8s", "sand")]),
        beat("Its controller compares them with the cluster, again and again.", None,
             ["post", "conf"], [("conf", "back", 0, "back"), ("n1", "back", 0, "back")], [("post", "equal?", "sand")]),
        beat("Grace needs no key for the cluster any more. She writes to Git.", None,
             ["grace"], [], [("grace", "no key", "mint")]),
    ], ("insight", "Key idea", "Pull: the program in the cluster gets the files. Nobody sends them in."), n1=node(), conf=NONE),

    step("One file connects Git and the cluster", [
        beat("Grace applies one file, the Application.", None,
             ["grace"], [("grace", "mine")], [("grace", "application.yaml", "violet")]),
        beat("It says: this folder in Git belongs to this namespace.", None,
             ["git"], [FROM_GIT], [("git", "from here", "sand")]),
        beat("The namespace is empty, so Argo CD applies all three files.", "The namespace is empty, so Argo C D applies all three files.",
             ["conf", "n1"], [("conf", "msg"), ("n1", "msg", 600)], [("conf", "to here", "sand")], conf=OLD, n1=node("ww")),
        beat("Two copies start. This step is called sync.", None,
             ["n1"], [("n1", "back", 0, "back")], [("n1", "2 copies", "mint")], n1=node("oo")),
    ], ("insight", "Key idea", "A sync makes the cluster equal to Git."), n1=node(), conf=NONE),

    step("Equal and ready, but still wrong", [
        beat("The first word is Synced: the cluster is equal to Git.", None,
             ["git", "conf"], [FROM_GIT, ("conf", "back", 0, "back")], [("post", "Synced", "mint")]),
        beat("The second word is Healthy: both copies answer their check.", None,
             ["n1"], [("n1", "back", 0, "back")], [("post", "Synced, Healthy", "mint")]),
        beat("But the page shows an error, because Git has the old address.", None,
             ["n1", "git"], [], [("n1", "Page error", "danger"), ("git", "calendar-old", "danger")]),
        beat("Argo CD follows the plan. It does not know if the plan is right.", "Argo C D follows the plan. It does not know if the plan is right.",
             ["post"], [], [("conf", "equal, and wrong", "danger")]),
    ], ("warn", "The trap", "Two good words do not test your app."), n1=node("oo"), conf=OLD),

    step("Self-heal sets a change by hand back", [
        beat("Grace writes the new address into the cluster by hand.", None,
             ["grace", "conf"], [("grace", "req"), ("conf", "req", 700)], [("conf", "changed by hand", "sand")], conf=NEW),
        beat("Argo CD sees it after some seconds, and the state is OutOfSync.", "Argo C D sees it after some seconds, and the state is out of sync.",
             ["post"], [("conf", "back", 0, "back")], [("post", "OutOfSync", "sand")]),
        beat("Now she turns self-heal on, with one line in the Application.", None,
             ["grace"], [("grace", "mine")], [("grace", "selfHeal: true", "violet")]),
        beat("Argo CD writes the value from Git back into the cluster.", "Argo C D writes the value from Git back into the cluster.",
             ["conf", "git"], [FROM_GIT, ("conf", "msg", 700)], [("conf", "calendar-old again", "sand"), ("post", "Synced", "mint")], conf=OLD),
    ], ("insight", "Key idea", "With self-heal, only a change in Git can stay."), n1=node("oo"), conf=OLD),

    step("The repair goes into Git", [
        beat("Grace writes the new address into the files and pushes them.", None,
             ["grace", "git"], [], [("git", "clinic-config-2", "violet")]),
        beat("Argo CD asks Git every two to three minutes, or at once after a refresh.", "Argo C D asks Git every two to three minutes, or at once after a refresh.",
             ["git"], [("git", "req"), ("git", "mine", 900, "back")], [("post", "a new commit", "sand")]),
        beat("It applies the new list, and two new copies start with it.", None,
             ["conf", "n1"], [("conf", "msg"), ("n1", "msg", 600)], [("n1", "Visit booked", "mint")], conf=NEW, n1=node("gg")),
        beat("The old list is left over, and prune deletes it.", None,
             ["conf"], [("conf", "kill")], [("conf", "only the new list", "mint"), ("post", "Synced", "mint")]),
    ], ("tip", "Do this", "Write each repair into Git on the same day."), n1=node("oo"), conf=OLD),

    step("Go back with a new commit", [
        beat("A new version has a wrong image name in the file.", None,
             ["git"], [FROM_GIT], [("git", "version 1.4", "sand")]),
        beat("Argo CD applies it, and the new copy cannot start.", "Argo C D applies it, and the new copy cannot start.",
             ["n1"], [("n1", "msg")], [("post", "Synced, not Healthy", "danger"), ("n1", "one copy cannot start", "danger")], n1=node("ggw")),
        beat("Grace pushes a commit that does the opposite: git revert.", None,
             ["grace", "git"], [], [("grace", "git revert HEAD", "violet"), ("git", "version 1.3", "mint")]),
        beat("Argo CD follows, and the bad copy goes away.", "Argo C D follows, and the bad copy goes away.",
             ["n1"], [FROM_GIT, ("n1", "msg", 700)], [("post", "Synced, Healthy", "mint"), ("n1", "2 copies", "mint")], n1=node("gg")),
    ], ("next", "Your turn", "Which value of your cluster is not in Git? Run kubectl diff and look."), n1=node("gg"), conf=NEW),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Grace is at the left with her laptop. The cluster with Argo CD is in the middle, and the files in Git "
           "are at the right. Below are a server with the copies of the booking page, and the ConfigMap with the address of the calendar.",
    "legend": [["a command", "req"], ["the files", "mine"], ["an order", "msg"], ["an answer", "back"], ["it goes away", "kill"]],
    "view": {"wide": [-275, -136, 550, 344], "phone": [-207, -170, 414, 376]},
    "slots": SLOTS, "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": a[2] if len(a) > 2 else "end", "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    OUT.write_text(json.dumps(STAGE, ensure_ascii=False, indent=1) + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if any(not 6 <= w <= 16 for w in n) else "")
