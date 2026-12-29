"""The lesson diagram of d41, "A fixed name with a Service": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d41_stage.py      writes redo/content/stage/d41.stage.json (only the object `stage`)

The map, the same places in each step:
  left           Sam with his laptop
  middle         the API server
  right          the Service (outer): a form with one row for each address of its list. The cluster DNS (inner), when the step speaks of it
                 In step 1, the setting of the shop stands at the place of the Service, because there is no Service yet
  below          the servers web-1 (with the shop) and web-2 (with the copies of the price service)

A copy: orange = the shop, green = the price service, grey = a copy that is not ready or gone. The taxi company of the film is not in the diagram.
Nodes, places and links are as in d40_stage.py. For the picture, the shop stands on one server and the price service on the other one.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d41.stage.json"
BASE = ["post", "pl", "pc", "pd", "p1", "p2", "sam", "svc", "n1", "n2"]
LINK = ["sam", "svc", "n1", "n2"]

THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "API server", "opts": {"on": "api"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pc": {"kind": "LinkPoint", "at": [-2, 0], "phone": [-2, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "sam": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Sam", "opts": person("Sam", hold="laptop")},
    "dns": {"kind": "Server", "at": [-2, 10], "phone": [-10, 7], "name": "DNS", "tag": "over", "opts": {"units": 1, "a": 34, "mat": "purple"}},
    "svc": {"kind": "Form", "at": [2, 13], "phone": [0, 10], "name": "Service", "opts": {"scale": 1.35, "rows": [{}, {}]}},
    "conf": {"kind": "Form", "at": [2, 13], "phone": [0, 10], "name": "Setting", "opts": {"scale": 1.35, "rows": [{"label": "10.244.1.3"}, {}]}},
    "n1": {"kind": "ClusterNode", "at": [1, -11], "phone": [1, -10], "name": "web-1"},
    "n2": {"kind": "ClusterNode", "at": [11, -1], "phone": [10, -1], "name": "web-2"},
}
LINKS = {"sam": ["sam", "pl", "both"], "svc": ["pd", "svc", "both"], "n1": ["p1", "n1", "both"], "n2": ["p2", "n2", "both"]}
SLOTS = {
    "sam": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "svc": {"wide": [210, 32], "phone": [140, 39]},
    "n1": {"wide": [-140, 180], "phone": [-126, 175]},
    "n2": {"wide": [140, 180], "phone": [126, 175]},
}


def node(pods=""):
    """one letter for each copy: s (shop), p (prices), w (prices, not ready), x (gone)"""
    return {"pods": [{"s": "on", "p": "new", "w": "plan", "x": "lost"}[c] for c in pods], "kubelet": True}


def rows(*r): return {"rows": [({"label": x} if x else {}) for x in r]}


NONE, LIST = rows("", ""), rows("3.6 ready", "3.2 ready")


def beat(say, voice=None, mark=(), move=(), notes=(), **state):
    b = {"say": say}
    if voice: b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes]); b["set"] = state
    return b


def step(title, beats, rule, more=(), **state):
    out = []
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "hide" if i in state.get("hide", ()) else "solid" if i in used else "dashed" for i in LINK}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": [x for x in BASE if x not in state.get("hide", ())] + list(more), "set": {k: v for k, v in state.items() if k != "hide"}, "links": {}, "beats": out, "callout": list(rule)}


STEPS = [
    step("The address is gone", [
        beat("The shop calls the price service at the address 10.244.1.3.", "The shop calls the price service at the address of one Pod.",
             ["n1"], [], [("n1", "shop calls 10.244.1.3", "sand"), ("n2", "green: prices", "mint")]),
        beat("In the night, a server gets an update, and this Pod goes away.", None,
             ["n1"], [("n1", "kill")], [("n1", "10.244.1.3 is gone", "danger")], n1=node("ssx")),
        beat("Kubernetes starts a new Pod, and the new Pod has a new address.", None,
             ["n2"], [("n2", "msg")], [("n2", "a new Pod: 10.244.3.6", "mint")], n1=node("ss"), n2=node("spp")),
        beat("But the setting of the shop is still the old one: no price.", None,
             ["n1", "conf"], [], [("n1", "timed out: no price", "danger"), ("svc", "10.244.1.3", "danger")]),
    ], ("warn", "The trap", "All Pods are healthy, and one setting has an old address."), hide=("svc", "pd"), more=["conf"], n1=node("ssp"), n2=node("sp")),

    step("The Service and its list", [
        beat("Sam sends a Service: a fixed name, and no program.", None,
             ["sam"], [("sam", "mine"), ("svc", "mine", 900)], [("sam", "prices-service.yaml", "violet")]),
        beat("Its selector asks for all Pods with the label app: prices.", "Its selector asks for all Pods with the label app, prices.",
             ["svc", "n2"], [], [("svc", "app: prices?", "violet"), ("n2", "2 Pods fit", "mint")]),
        beat("A controller writes their addresses into the EndpointSlice.", "A controller writes their addresses into the endpoint slice.",
             ["svc"], [("n2", "back", 0, "back"), ("svc", "msg", 900)], [("svc", "2 addresses", "mint")], svc=LIST),
        beat("One Pod is not ready. Its address stays, but it gets no calls.", None,
             ["svc"], [], [("svc", "1 of 2 is ready", "sand"), ("n2", "1 is not ready", "sand")], svc=rows("3.6 not ready", "3.2 ready"), n2=node("swp")),
    ], ("insight", "Key idea", "You write a question about labels. The cluster writes the list."), n1=node("ss"), n2=node("spp"), svc=NONE),

    step("The way of one call", [
        beat("The shop asks the cluster DNS for the name prices.", "The shop asks the cluster D N S for the name prices.",
             ["n1", "dns"], [], [("n1", "prices?", "violet")]),
        beat("The answer is the ClusterIP, the fixed address of the Service.", "The answer is the cluster I P, the fixed address of the Service.",
             ["dns"], [], [("n1", "10.96.192.174", "mint")]),
        beat("On each server, kube-proxy wrote rules for this address.", "On each server, cube proxy wrote rules for this address.",
             ["n1", "n2"], [("n1", "msg"), ("n2", "msg")], [("n1", "rules", "sand"), ("n2", "rules", "sand")]),
        beat("A rule takes one Pod, and the call goes directly to it.", None,
             ["n2"], [], [("n1", "call to port 80", "violet"), ("n2", "a Pod answers on 8000", "mint")]),
    ], ("insight", "Key idea", "Name, choose, answer. No program stands in the middle."), more=["dns"], n1=node("ss"), n2=node("spp"), svc=LIST),

    step("New Pods, same name", [
        beat("Sam writes the name into the settings, and the shop has its price.", None,
             ["sam", "n1"], [("sam", "mine"), ("n1", "msg", 900)], [("sam", "http://prices", "violet"), ("n1", "22 euros", "mint")]),
        beat("Then he deletes both Pods of the price service, as a test.", None,
             ["n2"], [("sam", "req"), ("n2", "kill", 900)], [("sam", "delete pod", "violet"), ("n2", "both go away", "danger")], n2=node("sxx"), svc=rows("3.6 not ready", "3.2 not ready")),
        beat("Two new Pods come, and their addresses come into the list.", None,
             ["n1", "n2"], [("n1", "msg"), ("n2", "msg"), ("svc", "msg", 900)], [("n1", "new: 10.244.1.7", "mint"), ("n2", "new: 10.244.3.9", "mint"), ("svc", "2 new addresses", "mint")], n1=node("ssp"), n2=node("sp"), svc=rows("1.7 ready", "3.9 ready")),
        beat("The shop calls the same name, and it still gets its price.", None,
             ["n1"], [], [("n1", "still 22 euros", "mint")]),
    ], ("tip", "Do this", "Delete the Pods one time as a test. The caller must not see it."), n1=node("ss"), n2=node("spp"), svc=LIST),

    step("One wrong letter, an empty list", [
        beat("Sam sends the Service with a wrong label: price, not prices.", None,
             ["sam"], [("sam", "mine"), ("svc", "mine", 900)], [("sam", "app: price", "danger")]),
        beat("Kubernetes accepts it, because a label can be any word.", None,
             ["post"], [("sam", "back", 0, "back")], [("sam", "configured", "sand")]),
        beat("No Pod has this label, so the list is empty.", None,
             ["svc"], [], [("svc", "no address", "danger")], svc=NONE),
        beat("The Pods are healthy, but each call is refused.", None,
             ["n1"], [], [("n1", "refused: no price", "danger"), ("n2", "healthy Pods", "mint")]),
    ], ("tip", "Do this", "When a Service does not answer, read its EndpointSlice first."), n1=node("ssp"), n2=node("sp"), svc=rows("1.7 ready", "3.9 ready")),

    step("Only the shop can call", [
        beat("A test Pod asks for the price, and it gets an answer.", None,
             ["n1"], [], [("n1", "stranger: 22 euros", "sand")]),
        beat("Sam sends a NetworkPolicy with one allowed caller: the shop.", "Sam sends a network policy with one allowed caller, the shop.",
             ["sam"], [("sam", "mine"), ("n2", "msg", 900)], [("sam", "prices-callers.yaml", "violet"), ("n2", "only app: bookshop", "violet")]),
        beat("The test Pod asks again, and nobody answers.", None,
             ["n2"], [], [("n1", "stranger: timed out", "danger")]),
        beat("The shop has the allowed label, so it gets its price.", None,
             ["n1"], [], [("n1", "shop: 22 euros", "mint")]),
    ], ("insight", "Key idea", "With no policy, each Pod can call all other Pods."), n1=node("ssp"), n2=node("sp"), svc=rows("1.7 ready", "3.9 ready")),

    step("When you need it", [
        beat("Only apps in the cluster call prices, so ClusterIP is enough.", "Only apps in the cluster call prices, so cluster I P is enough.",
             ["svc"], [], [("svc", "ClusterIP", "mint")]),
        beat("NodePort opens one port on each server, for a short test.", "Node port opens one port on each server, for a short test.",
             ["n1", "n2"], [("n1", "msg"), ("n2", "msg")], [("n1", "port 30000 to 32767", "sand"), ("n2", "the same port", "sand")]),
        beat("LoadBalancer asks your cloud for an address on the internet.", "Load balancer asks your cloud for an address on the internet.",
             ["svc"], [], [("svc", "LoadBalancer", "violet")]),
        beat("In all three types, the callers know a name and no Pod.", None,
             ["svc"], [], [("svc", "one name: prices", "mint")]),
    ], ("next", "Your turn", "Search your settings for an address that begins with 10."), n1=node("ssp"), n2=node("sp"), svc=rows("1.7 ready", "3.9 ready")),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Sam is at the left with his laptop. The API server is in the middle, and the Service prices with its list "
           "of addresses is at the right. Below are two servers with the copies of the shop (orange) and of the price service (green). In one step, the cluster DNS stands at the back.",
    "legend": [["a command", "req"], ["the file", "mine"], ["an order", "msg"], ["an answer", "back"], ["a copy goes", "kill"]],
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
