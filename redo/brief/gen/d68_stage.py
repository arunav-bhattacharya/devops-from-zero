"""The lesson diagram of d68, "Your own final project": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d68_stage.py      writes redo/content/stage/d68.stage.json (only the object `stage`)

The map, the same places in each step:
  left           Felix with his laptop (his notes show the result of the checks)
  middle, top    the files in Git, with the number of Redis copies
  right          Argo CD
  below, left    the pipeline, which makes the image
  below, right   the cluster with the shop: two copies (blue) and Redis (green), and the visitors
  bottom         the phone for the alarm

A copy: blue = the shop, violet = the shop with the new greeting, green = Redis, red = gone. The chair of the film is not in the diagram.
The runs behind it: redo/brief/runs/d68/film.log.
"""
import json
import pathlib
from d68_values import V

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d68.stage.json"
FELIX = {"role": "engineer", "cut": "short", "hair": "#241D1B", "shirt": "#5E9698", "wears": "jumper", "skin": "deep", "face": "right", "hold": "laptop"}
THINGS = {
    "git": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "Files in Git", "opts": {"on": "plan", "rows": [{}, {}]}},
    "felix": {"kind": "Person", "at": [-11, 0], "phone": [-10, 0], "name": "Felix", "opts": FELIX},
    "argo": {"kind": "CommandPost", "at": [0, 11], "phone": [0, 10], "name": "Argo CD", "opts": {"on": "api"}},
    "pipe": {"kind": "Cabinet", "at": [0, -11], "phone": [0, -10], "name": "Pipeline, images", "opts": {"mat": "purple"}},
    "shop": {"kind": "ClusterNode", "at": [11, 0], "phone": [10, 0], "name": "Cluster: the shop"},
    "phone": {"kind": "Telephone", "at": [11, -11], "phone": [10, -10], "name": "Phone", "opts": {"state": "down"}},
}
LINKS = {"push": ["felix", "git"], "read": ["argo", "git", "both"], "make": ["git", "pipe", "both"], "bring": ["git", "shop", "both"], "ring": ["shop", "phone"]}
SLOTS = {
    "felix": {"wide": [-154, 24], "phone": [-140, 27]},
    "git": {"wide": [0, 62], "phone": [0, 62]},
    "argo": {"wide": [154, -8], "phone": [140, -10]},
    "pipe": {"wide": [-172, 136], "phone": [-140, 142]},
    "shop": {"wide": [178, 136], "phone": [140, 142]},
    "phone": {"wide": [0, 206], "phone": [0, 192]},
}
B, P, G, X = "on", "purple", "new", "lost"


def node(*pods): return {"pods": list(pods), "kubelet": True}


def plan(a="", b=""): return {"rows": [{"label": x} if x else {} for x in (a, b)]}


def beat(say, voice=None, mark=(), move=(), notes=(), **state):
    b = {"say": say}
    if voice: b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes]); b["set"] = state
    return b


def step(title, beats, rule, **state):
    out = []
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in LINKS}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": list(THINGS), "set": state, "links": {}, "beats": out, "callout": list(rule)}


NEWT = plan("new text", "Redis 1")
OLDT = plan("text", "Redis 1")
STEPS = [
    step("Six parts, and no way between them", [
        beat("Felix knows each of these parts from a small test.", None, ["felix"], [], [("felix", "each test green", "mint")]),
        beat("But his image never ran in his cluster.", None, ["pipe", "shop"], [], [("pipe", "alone", "sand"), ("shop", "alone", "sand")]),
        beat("Two parts meet at a line of this map. This is a joint.", None, ["git"], [("make", "msg"), ("bring", "msg", 700)], [("git", "joints", "violet")]),
        beat("A fault in a joint shows only when both parts run together.", None, ["shop"], [("bring", "msg")], [("shop", "not tested", "danger")]),
    ], ("warn", "The trap", "Each part is green alone, and the system does not run."), git=plan(), shop=node()),

    step("Cut the way, and ask at each cut", [
        beat("The greeting is a line on the laptop, and then a line in Git.", None, ["felix", "git"], [("push", "mine")], [("git", "a result", "violet")], git=plan("text", "")),
        beat("Then it is a part of an image, and then a page for visitors.", None, ["pipe", "shop"], [("make", "mine"), ("bring", "mine", 800)], [("pipe", "a result", "violet"), ("shop", "a result", "violet")]),
        beat("At each result, one command can ask: is it there?", None, ["felix"], [], [("felix", "14 checks", "violet")]),
        beat("Nothing runs yet, so each check must say fail.", None, ["felix"], [], [("felix", "0 pass, 14 fail", "sand")]),
    ], ("insight", "Key idea", "A check that cannot say fail proves nothing."), git=plan(), shop=node()),

    step("Build: three stages", [
        beat("Felix pushes his files to the Git server.", None, ["felix", "git"], [("push", "mine")], [("git", "code", "violet")], git=OLDT),
        beat("The pipeline gets a clean copy, and runs the tests.", None, ["pipe"], [("make", "mine")], [("pipe", "pipeline", "violet")]),
        beat("It builds the image, and writes its number back into Git.", None, ["pipe", "git"], [("make", "back", 0, "back")], [("pipe", "image", "violet"), ("git", "number of the image", "violet")]),
        beat("Three checks are green, and eleven wait for their part.", None, ["felix"], [], [("felix", "3 pass, 11 fail", "sand")]),
    ], ("insight", "Key idea", "The pipeline ends in Git. It has no key for the cluster."), git=plan(), shop=node()),

    step("Run, and look from outside", [
        beat("Argo CD reads Git, and brings the shop into the cluster.", "Argo C D reads Git, and brings the shop into the cluster.", ["argo", "shop"], [("read", "mine", 0, "back"), ("bring", "msg", 800)], [("shop", "two copies, one Redis", "mint")], shop=node(B, B, G)),
        beat("The group run is green: servers, cluster and Argo CD.", "The group run is green: servers, cluster and the Argo C D part.", ["felix"], [], [("felix", "6 pass, 8 fail", "sand")]),
        beat("Numbers, log lines and traces come out of each copy.", None, ["shop"], [("bring", "back", 0, "back")], [("shop", "one order each second", "sand")]),
        beat("The phone is silent, because the orders are good.", None, ["phone", "felix"], [], [("phone", "silent", "mint"), ("felix", "11 pass, 3 fail", "sand")]),
    ], ("tip", "Do this", "Look from outside, as a visitor does."), git=OLDT, shop=node()),

    step("A good line meets a good rule", [
        beat("Three more stages protect the shop: backup, signature and rules.", None, ["felix"], [], [("felix", "14 pass, 0 fail", "mint")]),
        beat("Felix gives Redis a limit for its memory, and pushes.", None, ["git"], [("push", "mine")], [("git", "a limit for Redis", "violet")]),
        beat("The cluster refuses it, because Redis has no team name.", None, ["shop"], [("bring", "msg")], [("shop", "refused: no team", "danger"), ("argo", "OutOfSync", "danger"), ("felix", "13 pass, 1 fail", "danger")]),
        beat("He adds the name, and the change goes in.", None, ["git", "shop"], [("push", "mine"), ("bring", "msg", 900)], [("git", "team: felix", "mint"), ("shop", "limit is active", "mint"), ("argo", "Synced", "mint"), ("felix", "14 pass, 0 fail", "mint")]),
    ], ("insight", "Key idea", "Run all checks after each change. The fault is often in an old part."), git=OLDT, shop=node(B, B, G)),

    step("One greeting goes the full way", [
        beat("Felix changes one line, and types git push.", None, ["felix", "git"], [("push", "mine")], [("git", "new greeting", "violet")], git=NEWT),
        beat(f"The pipeline is green after {V['PIPE']}.", None, ["pipe"], [("make", "mine"), ("make", "back", 900, "back")], [("pipe", "new image", "mint")]),
        beat("Then the change waits for the next question of Argo CD.", "Then the change waits for the next question of the Argo C D program.", ["argo"], [("read", "req")], [("argo", "the longest wait", "sand")]),
        beat("New copies start, and a visitor reads the new greeting.", None, ["shop"], [("bring", "msg")], [("shop", "new greeting", "mint")], shop=node(P, P, G)),
    ], ("insight", "Key idea", "Most of the time is a wait, and not work."), git=OLDT, shop=node(B, B, G)),

    step("Redis stops, two times", [
        beat("Felix stops Redis by hand, and Argo CD brings it back.", "Felix stops Redis by hand, and Argo C D brings it back.", ["argo", "shop"], [("bring", "msg")], [("argo", "Git says 1", "mint"), ("phone", "silent", "sand")]),
        beat("Then the same fault comes through Git: zero copies.", None, ["git", "shop"], [("push", "mine"), ("bring", "msg", 900)], [("git", "a wrong plan", "danger"), ("argo", "Synced, Healthy", "sand"), ("shop", "orders fail", "danger")], git=plan("new text", "Redis 0"), shop=node(P, P, X)),
        beat("After more than one minute of failed orders, the phone rings.", None, ["phone"], [("ring", "req")], [("phone", "orders fail", "danger")], phone={"state": "ring"}),
        beat("He takes the commit back, and the visitors can buy again.", None, ["git", "shop"], [("push", "mine"), ("bring", "msg", 900)], [("git", "git revert", "mint"), ("argo", "Synced, Healthy", "mint"), ("shop", "orders are good", "mint"), ("phone", "over", "mint")], git=NEWT, shop=node(P, P, G), phone={"state": "down"}),
    ], ("warn", "The trap", "Equal to Git is not the same as right."), git=NEWT, shop=node(P, P, G), phone={"state": "down"}),

    step("A stranger can use it", [
        beat("Felix writes down how he found the fault: a runbook.", None, ["felix"], [], [("felix", "a runbook", "violet")]),
        beat("He writes why the change waits, and its price: a decision record.", None, ["argo"], [], [("argo", "why, and the price", "violet")]),
        beat("Another person gets the project from Git, and starts it.", None, ["git"], [("push", "back", 0, "back")], [("git", "README.md", "violet")]),
        beat("Fourteen checks say if it works, with no word from Felix.", None, ["felix"], [], [("felix", "14 pass, 0 fail", "mint")]),
    ], ("next", "Your turn", "Write the first check of your own project today, and see it fail."), git=NEWT, shop=node(P, P, G), phone={"state": "down"}),
]
for i, s in enumerate(STEPS): s["part"] = i
STAGE = {
    "alt": "The map of the lesson, on an isometric floor. The files in Git are in the middle at the top, with Felix at the left and Argo CD at the right. Below are the pipeline with its images at the left, "
           "and the cluster with the shop at the right. The phone for the alarm is at the bottom.",
    "legend": [["a question", "req"], ["a file or an image", "mine"], ["an order", "msg"], ["an answer", "back"]],
    "view": {"wide": [-275, -146, 550, 404], "phone": [-222, -150, 444, 404]},
    "slots": SLOTS, "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": a[2] if len(a) > 2 else "end", "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}
if __name__ == "__main__":
    OUT.write_text(json.dumps(STAGE, ensure_ascii=False, indent=1) + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if any(not 6 <= w <= 16 for w in n) else "")
