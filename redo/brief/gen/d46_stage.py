"""The lesson diagram of d46, "Find the fault in Kubernetes": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d46_stage.py      writes redo/content/stage/d46.stage.json (only the object `stage`)

The map, the same places in each step:
  left           Daniel with his laptop
  middle         the API server
  right          one paper for the step (outer): the list of settings, the Service, the state, the log or the card
                 the image store (inner), when a step speaks of an image
  below          the servers web-1 and web-2 with the Pods

A Pod: green = its program runs, pale = it waits at a station, grey = gone. The emergency room of the film is not in the diagram.
Nodes, places and links are as in d41_stage.py.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d46.stage.json"
BASE = ["post", "pl", "pc", "pd", "p1", "p2", "daniel", "n1", "n2"]
LINK = ["daniel", "right", "n1", "n2"]
RIGHT = {"conf": "Settings", "svc": "Service", "state": "The state", "log": "The log", "card": "The card"}

THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "API server", "opts": {"on": "api"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pc": {"kind": "LinkPoint", "at": [-2, 0], "phone": [-2, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "right": {"kind": "LinkPoint", "at": [2, 13], "phone": [0, 10]},
    "daniel": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Daniel", "opts": person("Daniel", hold="laptop")},
    "store": {"kind": "Server", "at": [-2, 10], "phone": [-10, 7], "name": "Image store", "tag": "over", "opts": {"units": 1, "a": 34, "mat": "purple"}},
    **{k: {"kind": "Form", "at": [2, 13], "phone": [0, 10], "name": n, "opts": {"scale": 1.35, "rows": [{}, {}]}} for k, n in RIGHT.items()},
    "n1": {"kind": "ClusterNode", "at": [1, -11], "phone": [1, -10], "name": "web-1"},
    "n2": {"kind": "ClusterNode", "at": [11, -1], "phone": [10, -1], "name": "web-2"},
}
LINKS = {"daniel": ["daniel", "pl", "both"], "right": ["pd", "right", "both"], "n1": ["p1", "n1", "both"], "n2": ["p2", "n2", "both"]}
SLOTS = {
    "daniel": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "store": {"wide": [112, -147], "phone": [35, -140]},
    **{k: {"wide": [210, 32], "phone": [140, 39]} for k in RIGHT},
    "n1": {"wide": [-140, 180], "phone": [-126, 175]},
    "n2": {"wide": [140, 180], "phone": [126, 175]},
}


def node(pods="", off=False):
    """one letter for each Pod: g (its program runs), w (it waits at a station), x (gone)"""
    return {"pods": [{"g": "new", "w": "plan", "x": "lost"}[c] for c in pods], "kubelet": True, "off": off}


def rows(*r): return {"rows": [({"label": x} if x else {}) for x in r]}


def beat(say, voice=None, mark=(), move=(), notes=(), **state):
    b = {"say": say}
    if voice: b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes]); b["set"] = state
    return b


def step(title, right, beats, rule, more=(), **state):
    out = []
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in LINK}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": BASE + ["right", right] + list(more), "set": state, "links": {}, "beats": out, "callout": list(rule)}


STEPS = [
    step("The fault that waited four days", "conf", [
        beat("On Tuesday, the settings of the checkout get a new name.", None,
             ["conf"], [], [("conf", "a new name", "sand")], conf=rows("-settings", "")),
        beat("The running Pods read them long before, so nobody sees it.", None,
             ["n1", "n2"], [], [("n1", "still works", "mint"), ("n2", "still works", "mint")]),
        beat("On Saturday, the servers get an update, and all Pods start new.", None,
             ["n1", "n2"], [("n1", "msg"), ("n2", "msg")], [("n1", "a new start", "sand"), ("n2", "a new start", "sand")], n1=node("ww"), n2=node("w")),
        beat("They look for the old name, and no program starts.", None,
             ["n1", "n2"], [("right", "kill")], [("n1", "not found", "danger"), ("n2", "not found", "danger")]),
        beat("Daniel restarts them for two hours, and they ask the same again.", None,
             ["daniel"], [("daniel", "req"), ("n1", "msg", 900), ("n2", "msg", 900)], [("daniel", "restart", "danger")]),
    ], ("warn", "The trap", "A restart asks the same question again. It does not read the answer for you."), conf=rows("-config", ""), n1=node("gg"), n2=node("g")),

    step("Six stations on the way", "svc", [
        beat("Daniel sends a plan, and the cluster chooses the server web-2.", "Daniel sends a plan, and the cluster chooses the server web two.",
             ["daniel", "n2"], [("daniel", "mine"), ("n2", "msg", 900)], [("n2", "1: server", "violet")], n2=node("w")),
        beat("This server gets the image from the store, and then the settings.", None,
             ["store", "n2"], [("n2", "msg")], [("store", "the image", "sand"), ("n2", "2: image, 3: settings", "violet")]),
        beat("The program starts, and it says that it is ready.", None,
             ["n2"], [("n2", "back", 0, "back")], [("n2", "4: start, 5: ready", "mint")], n2=node("g")),
        beat("Its address comes on the list of the Service, and the first call arrives.", None,
             ["svc", "n2"], [("right", "msg")], [("svc", "one address", "mint"), ("n2", "6: a call", "mint")], svc=rows("1 address", "")),
    ], ("insight", "Key idea", "A Pod with a fault stands at one of these six stations."), ("store",), n1=node(), n2=node(), svc=rows("", "")),

    step("The state names the station", "state", [
        beat("Daniel asks for the state of a small app: Pending, zero of one.", None,
             ["daniel", "state"], [("daniel", "req"), ("daniel", "back", 900, "back")], [("daniel", "kubectl get pods", "violet"), ("state", "station 1", "sand")], state=rows("Pending", "0/1")),
        beat("The events say why: no server has enough memory for it.", None,
             ["n1", "n2"], [("daniel", "req"), ("daniel", "back", 900, "back")], [("daniel", "kubectl describe", "violet"), ("n1", "too small", "danger"), ("n2", "too small", "danger")]),
        beat("Its file orders 500 gibibytes, and it needs 50 mebibytes.", "Its file orders five hundred gibibytes, and it needs fifty mebibytes.",
             ["daniel"], [], [("daniel", "500Gi", "danger")]),
        beat("He corrects the number, and the Pod runs on web-1.", "He corrects the number, and the Pod runs on web one.",
             ["n1", "state"], [("daniel", "mine"), ("n1", "msg", 900)], [("daniel", "50Mi", "mint"), ("n1", "it runs", "mint"), ("n2", "not used", "sand"), ("state", "good", "mint")], n1=node("g"), state=rows("Running", "1/1")),
    ], ("insight", "Key idea", "The state costs one command, and it tells you what to ask next."), n1=node(), n2=node(), state=rows("", "")),

    step("The events know the first stations", "conf", [
        beat("The catalog waits on web-1, because its image does not come.", "The catalog waits on web one, because its image does not come.",
             ["n1", "store"], [], [("n1", "ImagePullBackOff", "danger"), ("store", "no 3.1", "danger")]),
        beat("The events name the image, and Daniel corrects its version.", None,
             ["daniel", "n1"], [("daniel", "mine"), ("n1", "msg", 900)], [("daniel", "bookshop:3.0", "mint"), ("n1", "it runs", "mint")], n1=node("g")),
        beat("The checkout waits on web-2 for the list checkout-config.", "The checkout waits on web two for the list checkout config.",
             ["n2", "conf"], [("right", "kill")], [("n2", "not found", "danger"), ("conf", "other name", "sand")]),
        beat("It has no log. The events name the list, so he corrects the name.", None,
             ["daniel", "n2"], [("daniel", "mine"), ("n2", "msg", 900)], [("daniel", "checkout-settings", "mint"), ("n2", "it runs", "mint"), ("conf", "found", "mint")], n2=node("g")),
    ], ("tip", "Do this", "Before the program starts, only the events can have the reason."), ("store",), n1=node("w"), n2=node("w"), conf=rows("-settings", "")),

    step("The log, and the last stop", "log", [
        beat("The reports app starts on web-2, and it stops again and again.", "The reports app starts on web two, and it stops again and again.",
             ["n2"], [("n2", "kill")], [("n2", "CrashLoopBackOff", "danger")]),
        beat("Its old log ends in the middle, with no error.", None,
             ["log"], [("daniel", "req"), ("right", "back", 900, "back")], [("daniel", "--previous", "violet"), ("log", "no error", "sand")], log=rows("starts", "reads ...")),
        beat("The last state says OOMKilled: Linux stopped it from outside.", "The last state says O O M killed, Linux stopped it from outside.",
             ["n2"], [("daniel", "back", 0, "back")], [("daniel", "exit code 137", "violet"), ("n2", "over 40 MiB", "danger")]),
        beat("Daniel measures the highest use, and he sets a limit with some room.", None,
             ["daniel", "n2"], [("daniel", "mine"), ("n2", "msg", 900)], [("daniel", "limit 256 MiB", "mint"), ("n2", "it runs", "mint"), ("log", "ready", "mint")], n2=node("g"), log=rows("starts", "ready")),
    ], ("insight", "Key idea", "A program that is stopped from outside has no time to write why."), n1=node("g"), n2=node("w"), log=rows("", "")),

    step("Healthy Pods, and an empty list", "svc", [
        beat("Two Pods of the search run, and both are ready.", None,
             ["n1", "n2"], [], [("n1", "search: 1/1", "mint"), ("n2", "search: 1/1", "mint")]),
        beat("But a call from the catalog is refused.", None,
             ["n1"], [("n1", "kill")], [("n1", "no answer", "danger")]),
        beat("The list of the Service is empty, because it looks for a different label.", None,
             ["svc"], [("daniel", "req"), ("right", "back", 900, "back")], [("daniel", "get endpointslices", "violet"), ("svc", "app: search-api?", "danger")]),
        beat("Daniel corrects the label, and both addresses come on the list.", None,
             ["svc", "n1"], [("daniel", "mine"), ("right", "msg", 900)], [("daniel", "app: search", "mint"), ("svc", "2 addresses", "mint"), ("n1", "2 books found", "mint")], svc=rows("Pod 1", "Pod 2")),
    ], ("tip", "Do this", "When all Pods are ready and nobody answers, read the list of the Service."), n1=node("gg"), n2=node("g"), svc=rows("", "")),

    step("A server that says nothing", "state", [
        beat("Many Pods fail in the same minute, and all of them are on web-2.", "Many Pods fail in the same minute, and all of them are on web two.",
             ["n2"], [], [("n2", "3 apps, no answer", "danger")]),
        beat("But their state still says Running.", None,
             ["state"], [("daniel", "req"), ("right", "back", 900, "back")], [("daniel", "kubectl get pods", "violet"), ("state", "an old report", "sand")], state=rows("Running", "")),
        beat("The server is dead, so nobody on it sends a new report.", None,
             ["n2"], [("n2", "kill")], [("n2", "no report", "danger")]),
        beat("So Daniel asks for the servers first, and one is not ready.", None,
             ["daniel", "state"], [("daniel", "req"), ("daniel", "back", 900, "back")], [("daniel", "kubectl get nodes", "violet"), ("state", "web-2: NotReady", "danger")], state=rows("web-1 ok", "web-2 not")),
    ], ("tip", "Do this", "Many Pods at the same time: begin with kubectl get nodes."), n1=node("gg"), n2=node("www", True), state=rows("", "")),

    step("Four looks, one change", "card", [
        beat("Saturday again: the state says that the settings are not there.", None,
             ["daniel"], [("daniel", "req"), ("daniel", "back", 900, "back")], [("daniel", "1: state", "violet"), ("n1", "station 3", "sand"), ("n2", "station 3", "sand")], card=rows("state", "")),
        beat("The events name the list: checkout-config, not found.", "The events name the list, checkout config, not found.",
             ["daniel", "card"], [("daniel", "req"), ("daniel", "back", 900, "back")], [("daniel", "2: events", "violet"), ("n1", "not found", "danger"), ("n2", "not found", "danger")], card=rows("state", "events")),
        beat("The log and the way are not necessary, because no program started.", None,
             ["card"], [], [("card", "log, way: no need", "sand")]),
        beat("Daniel writes the right name into the file of the app, and all Pods run.", None,
             ["n1", "n2"], [("daniel", "mine"), ("n1", "msg", 900), ("n2", "msg", 900)], [("daniel", "5: one change", "mint"), ("n1", "it runs", "mint"), ("n2", "it runs", "mint"), ("card", "done", "mint")], n1=node("gg"), n2=node("g")),
    ], ("next", "Your turn", "Write the five words on a card: state, events, log, way, change."), n1=node("ww"), n2=node("w"), card=rows("", "")),
]
for i, s in enumerate(STEPS): s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Daniel is at the left with his laptop, and the API server is in the middle. At the right stands one paper: the settings, the Service, the state, the log or the card with the questions. "
           "Below are two servers with their Pods. A pale Pod waits at a station, and a green Pod runs.",
    "legend": [["a question", "req"], ["an answer", "back"], ["a changed file", "mine"], ["work of the cluster", "msg"], ["it stops here", "kill"]],
    "view": {"wide": [-275, -166, 550, 374], "phone": [-207, -194, 414, 400]},
    "slots": SLOTS, "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": a[2], "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    OUT.write_text(json.dumps(STAGE, ensure_ascii=False, indent=1) + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if any(not 6 <= w <= 16 for w in n) else "")
