"""The lesson diagram of d59, "Istio: who may call whom": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d59_stage.py      writes redo/content/stage/d59.stage.json (only the object `stage`)

The map, the same places in each step:
  left           step 1: Edith, the customer. Then istiod, in step 4 the old report program, in step 6 the checkout
  middle         the service that is called: the payments. In step 2 the label of the namespace, in step 6 the route
  right          a paper: the log, the certificate, the mode, the list, the weights
  below          two programs: checkout and newsletter (in step 6 the two versions of the payments). Orange = the app, purple = its proxy

The office with the badges is not in the diagram. All results come from redo/brief/runs/d59. Places: see d38_stage.py.
"""
import json
import pathlib

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d59.stage.json"
# as in the picture cu5-letters: short grey curls, a cream jumper
EDITH = {"role": "engineer", "cut": "afro", "hair": "#C3C6CB", "shirt": "#D8C9AC", "wears": "jumper", "skin": "dark", "face": "right", "hold": "book"}
POST = ["post", "pl", "pd", "p1", "p2"]
APP, MESH, BAD = {"pods": [None, "on"]}, {"pods": ["on", None, "purple"]}, {"pods": ["red", None, "purple"]}
THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "Payments", "opts": {"on": "api"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "edith": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Edith", "opts": EDITH},
    "istiod": {"kind": "Server", "at": [-12, -2], "phone": [-10, 0], "name": "istiod", "opts": {"units": 2, "a": 50, "mat": "purple"}},
    "left": {"kind": "ClusterNode", "at": [-12, -2], "phone": [-10, 0], "name": "Report"},
    "paper": {"kind": "Form", "at": [2, 13], "phone": [0, 10], "name": "Log", "opts": {"scale": 1.35, "rows": [{}, {}]}},
    "a": {"kind": "ClusterNode", "at": [1, -11], "phone": [1, -10], "name": "Checkout"},
    "b": {"kind": "ClusterNode", "at": [11, -1], "phone": [10, -1], "name": "Newsletter"},
}
LINKS = {"edith": ["edith", "pl", "both"], "istiod": ["istiod", "pl", "both"], "left": ["left", "pl", "both"], "paper": ["pd", "paper"], "a": ["p1", "a", "both"], "b": ["p2", "b", "both"]}
SLOTS = {
    "left": {"wide": [-196, 27], "phone": [-140, 27]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "paper": {"wide": [210, 20], "phone": [140, 27]},
    "a": {"wide": [-140, 180], "phone": [-126, 175]},
    "b": {"wide": [140, 180], "phone": [126, 175]},
}


def rows(*marks):
    """The paper at the right: (label, mark) for each row. mark: ok, bad or None"""
    return {"rows": [{**({"label": l} if l else {}), **({"mark": m} if m else {})} for l, m in marks]}


def beat(say, voice=None, mark=(), move=(), notes=(), **sets):
    b = {"say": say}
    if voice:
        b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes])
    b["set"] = sets
    return b


def step(title, show, links, beats, rule, **sets):
    out = []
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": POST + show, "set": sets, "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


STEPS = [
    step("Nobody asks who calls", ["edith", "paper", "a", "b"], ["edith", "a", "b"], [
        beat("The checkout calls the payments, and this is right: Edith buys something.", None,
             ["a"], [("a", "req", 0, "back")], [("a", "a good call", "mint")]),
        beat("A stranger sits in the newsletter, and sends the same call.", None,
             ["b"], [("b", "req", 0, "back")], [("b", "the stranger", "danger")], b={"pods": [None, "red"]}),
        beat("The payments answer 200, and the money of Edith is gone.", "The payments answer two hundred, and the money of Edith is gone.",
             ["edith"], [("edith", "back", 0, "back")], [("left", "480 euros less", "danger"), ("post", "status 200", "danger")]),
        beat("The log has the amount, but it does not say who called.", None,
             ["paper"], [], [("post", "no name asked", "danger")], paper=rows(("480", None), ("from ?", "bad"))),
    ], ("warn", "The trap", "A service that asks nobody for a name writes no error."),
        a=APP, b=APP, paper=rows(("480", None), ("from ?", None))),

    step("A proxy beside each app", ["istiod", "paper", "a", "b"], ["istiod", "a", "b"], [
        beat("Alice installs Istio, and its main program istiod runs in the cluster.", None,
             ["istiod"], [], [("left", "looks after proxies", "violet")]),
        beat("She labels the namespace, but the old Pods still have no proxy.", None,
             ["paper"], [], [("a", "1/1: no proxy", "sand"), ("b", "1/1: no proxy", "sand")], paper=rows(("label", "ok"), ("restart", None))),
        beat("She starts the apps again, and each new Pod gets a proxy.", None,
             ["a", "b"], [], [("a", "2/2: with a proxy", "violet"), ("b", "2/2: with a proxy", "violet")], a=MESH, b=MESH, paper=rows(("label", "ok"), ("restart", "ok"))),
        beat("Now each call goes through two proxies, and the apps did not change.", None,
             ["post"], [("a", "req", 0, "back"), ("a", "back", 1200)], [("post", "has a proxy too", "violet")]),
    ], ("insight", "Key idea", "Istio adds the proxy when a Pod starts. An old Pod stays as it is."),
        a={"pods": ["on", None, None]}, b={"pods": ["on", None, None]}, paper={"name": "To do", **rows(("label", None), ("restart", None))}),

    step("Prove the name", ["istiod", "paper", "a", "b"], ["istiod", "a", "b"], [
        beat("Each app has its own service account, and this account is its name.", None,
             ["a", "b"], [], [("a", "name: checkout", "mint"), ("b", "name: newsletter", "mint")]),
        beat("Istiod signs a certificate with this name, for about one day.", None,
             ["istiod"], [("istiod", "msg")], [("left", "signs the names", "violet")], paper=rows(("name", "ok"), ("24 hours", "ok"))),
        beat("In mutual TLS, the checkout and the payments show their certificates to each other.", None,
             ["a", "post"], [("a", "msg", 0, "back"), ("a", "msg", 1100)], [("post", "two certificates", "violet")]),
        beat("Then the call is encrypted, and nobody on the node can read it.", None,
             ["a"], [("a", "req", 0, "back")], [("a", "text hidden", "mint")]),
    ], ("insight", "Key idea", "A certificate proves the name. The proxies do all of the work."),
        a=MESH, b=MESH, paper={"name": "Certificate", **rows(("name", None), ("24 hours", None))}),

    step("Refuse a caller with no name", ["left", "paper", "a", "b"], ["left", "a", "b"], [
        beat("The report runs in a different namespace, and it has no proxy.", None,
             ["left"], [], [("left", "1/1: no proxy", "sand")]),
        beat("In permissive mode, its call still gets an answer.", None,
             ["paper"], [("left", "req"), ("left", "back", 1200, "back")], [("post", "takes both", "sand")], paper=rows(("permissive", "ok"), ("strict", None))),
        beat("In strict mode, the proxy of the payments ends this connection at once.", None,
             ["left"], [("left", "kill")], [("left", "connection reset", "danger"), ("post", "strict mode", "violet")], paper=rows(("permissive", None), ("strict", "ok"))),
        beat("But the newsletter has a true certificate, and it still takes the money.", None,
             ["b"], [("b", "req", 0, "back"), ("b", "back", 1200)], [("b", "still 200", "danger")]),
    ], ("warn", "The trap", "Mutual TLS proves who calls. It does not say who may call."),
        a=MESH, b=BAD, left={"name": "Report", **APP}, paper={"name": "Mode", **rows(("permissive", None), ("strict", None))}),

    step("Say who may call", ["istiod", "paper", "a", "b"], ["istiod", "a", "b"], [
        beat("Alice writes a list for the payments, with one name: checkout.", None,
             ["paper"], [], [("post", "allow: checkout", "violet")], paper=rows(("checkout", "ok"), ("", None))),
        beat("Istiod sends the list to the proxy of the payments.", None,
             ["istiod"], [("istiod", "msg")], [("left", "sends the rule", "violet")]),
        beat("The newsletter calls again, and the proxy answers 403.", "The newsletter calls again, and the proxy answers four hundred and three.",
             ["b"], [("b", "kill", 0, "back")], [("b", "403: access denied", "danger"), ("post", "app sees nothing", "mint")]),
        beat("The checkout is on the list, so its call gets 200.", "The checkout is on the list, so its call gets two hundred.",
             ["a"], [("a", "req", 0, "back"), ("a", "back", 1200)], [("a", "200: paid", "mint"), ("post", "on the list", "mint")]),
    ], ("insight", "Key idea", "One allow list refuses each caller that is not on it."),
        a=MESH, b=BAD, paper={"name": "Allow list", **rows(("", None), ("", None))}),

    step("A small share for version 2", ["left", "paper", "a", "b"], ["left", "a", "b"], [
        beat("The proxy of the checkout reads a route with two weights.", None,
             ["paper"], [("left", "req")], [("post", "in the proxy", "violet")]),
        beat("First, version 1 gets all calls, and version 2 gets none.", "First, version one gets all calls, and version two gets none.",
             ["a"], [("left", "req"), ("a", "req", 1000)], [("a", "all calls", "mint"), ("b", "no call", "sand")], paper=rows(("v1 100", None), ("v2 0", None))),
        beat("Then Alice changes the weights to 90 and 10.", "Then Alice changes the weights to ninety and ten.",
             ["b"], [("a", "req"), ("a", "req", 600), ("b", "req", 1300)], [("a", "about 90 of 100", "mint"), ("b", "about 10 of 100", "mint")], paper=rows(("v1 90", "ok"), ("v2 10", "ok"))),
        beat("If version 2 makes errors, one number sends all calls back to version 1.", "If version two makes errors, one number sends all calls back to version one.",
             ["paper"], [("a", "req")], [("a", "all calls", "mint"), ("b", "weight 0", "sand")], paper=rows(("v1 100", None), ("v2 0", None))),
    ], ("tip", "Do this", "Apply the route first. Then start the new version."),
        post={"name": "Route"}, left={"name": "Checkout", **MESH}, a={"name": "Payments 1", **MESH}, b={"name": "Payments 2", **MESH}, paper={"name": "Weights", **rows(("v1 100", None), ("v2 0", None))}),

    step("When you need it", ["istiod", "paper", "a", "b"], ["istiod", "a", "b"], [
        beat("To say which Pods may connect, a network policy with labels can be enough.", None,
             ["paper"], [], [("post", "looks at labels", "sand")], paper=rows(("label", "ok"), ("name", None), ("hidden", None))),
        beat("For a proven name and hidden text, use a mesh.", None,
             ["a"], [("a", "req", 0, "back")], [("a", "a proven name", "mint"), ("post", "looks at names", "violet")], paper=rows(("label", None), ("name", "ok"), ("hidden", "ok"))),
        beat("Each Pod then has a proxy, and somebody must look after them.", None,
             ["istiod"], [("istiod", "msg")], [("left", "a team", "sand")]),
        beat("Write the first list for the service with the largest damage.", None,
             ["post"], [], [("post", "payments first", "mint")]),
    ], ("tip", "Do this", "Choose one service, and write down which programs must call it."),
        a=MESH, b=MESH, paper={"name": "You need", **rows(("label", None), ("name", None), ("hidden", None))}),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. The payment service is in the middle. Istiod is at the left, and a paper is at the right. "
           "The programs checkout and newsletter are below.",
    "legend": [["a call", "req"], ["an answer", "back"], ["a rule or a certificate", "msg"], ["a refused call", "kill"]],
    "view": {"wide": [-275, -136, 550, 334], "phone": [-207, -170, 414, 366]},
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
