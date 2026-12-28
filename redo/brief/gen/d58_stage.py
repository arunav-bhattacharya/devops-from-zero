"""The lesson diagram of d58, "Why a service mesh": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d58_stage.py      writes redo/content/stage/d58.stage.json (only the object `stage`)

The map, the same places in each step:
  left           the shop (step 1: Ben, the customer)
  middle         what stands between the caller and the copies: step 1 the shop, then Envoy, in step 6 the control plane
  right          a clock for the time limit (inner), and a paper (outer): the workers, the file, the failures of copy B
  below          copy A and copy B of the delivery service. A red container is the sick copy, a grey server is out of the list

The office of the film is not in the diagram. All numbers come from redo/brief/runs/d58. Places: see d38_stage.py.
"""
import json
import pathlib

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d58.stage.json"
BEN = {"role": "engineer", "cut": "curly", "beard": True, "hair": "#241D1B", "shirt": "#5B7190", "wears": "shirt", "skin": "mid", "face": "right", "hold": "phone"}
POST = ["post", "pl", "pc", "pd", "p1", "p2"]
THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "Envoy", "opts": {"on": "api"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pc": {"kind": "LinkPoint", "at": [-2, 0], "phone": [-3, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "ben": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Ben", "opts": BEN},
    "shop": {"kind": "Till", "at": [-13, -2], "phone": [-10, 0], "name": "Shop"},
    "limit": {"kind": "Stopwatch", "at": [-2, 10], "phone": [-3, 8], "name": "Time limit", "tag": "over", "opts": {"value": 0}},
    "paper": {"kind": "Form", "at": [2, 13], "phone": [0, 10], "name": "Workers", "opts": {"scale": 1.35, "rows": [{}, {}, {}, {}]}},
    "a": {"kind": "ClusterNode", "at": [1, -11], "phone": [1, -10], "name": "Copy A"},
    "b": {"kind": "ClusterNode", "at": [11, -1], "phone": [10, -1], "name": "Copy B"},
}
LINKS = {"ben": ["ben", "pl", "both"], "shop": ["shop", "pl", "both"], "limit": ["limit", "pc"], "paper": ["pd", "paper"], "a": ["p1", "a", "both"], "b": ["p2", "b", "both"]}
SLOTS = {
    "shop": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "paper": {"wide": [210, 20], "phone": [140, 27]},
    "a": {"wide": [-140, 180], "phone": [-126, 175]},
    "b": {"wide": [140, 180], "phone": [126, 175]},
}
GOOD, SICK, OFF = {"pods": [None, "on"], "off": False}, {"pods": [None, "red"], "off": False}, {"pods": [None, "red"], "off": True}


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


W = lambda n: rows(*[(f"{i}", "bad" if i <= n else None) for i in range(1, 5)])
STEPS = [
    step("One slow service", ["ben", "paper", "a", "b"], ["ben", "a", "b"], [
        beat("Ben sends an order, and one of the four workers of the shop takes it.", None,
             ["ben"], [("ben", "req")], [("post", "1 of 4 workers", "sand")]),
        beat("The worker asks copy B for the delivery day, and no answer comes.", None,
             ["b"], [("b", "req")], [("b", "no answer, no error", "danger")], paper=W(1)),
        beat("More orders come, and soon all four workers wait for copy B.", None,
             ["paper"], [("ben", "req"), ("b", "req", 900)], [("b", "no answer, no error", "danger"), ("paper", "all 4 wait", "danger")], paper=W(4)),
        beat("Now even the front page stands still, and copy B still says that it is healthy.", None,
             ["post"], [("ben", "req")], [("post", "no page opens", "danger"), ("b", "health page: ok", "sand")]),
    ], ("warn", "The trap", "A service that only waits reports no error."),
        post={"on": "laptop", "name": "Shop"}, a=GOOD, b=SICK, paper=W(0)),

    step("A helper beside each app", ["shop", "limit", "paper", "a", "b"], ["shop", "limit", "a", "b"], [
        beat("Tom puts the proxy Envoy between the shop and the two copies.", None,
             ["post"], [], [("post", "a proxy", "violet")]),
        beat("The shop sends its request to Envoy, and Envoy makes the real call.", None,
             ["shop"], [("shop", "req"), ("a", "req", 1000)], [("post", "makes the call", "violet")]),
        beat("The time limit is in the file of Envoy, not in the code of the shop.", None,
             ["limit"], [("limit", "msg")], [("shop", "code not changed", "mint")], limit={"value": .3}, paper=rows(("limit 1 s", "ok"), ("", None))),
        beat("When copy B is silent, Envoy stops waiting, and the worker is free again.", None,
             ["b"], [("b", "req"), ("shop", "back", 1600, "back")], [("b", "no answer", "danger"), ("shop", "worker is free", "mint")], limit={"value": 1}),
    ], ("insight", "Key idea", "The shop says what it needs. The proxy makes the call."),
        a=GOOD, b=SICK, paper={"name": "envoy.yaml", **rows(("", None), ("", None))}),

    step("Listener, route, cluster", ["shop", "paper", "a", "b"], ["shop", "a", "b"], [
        beat("A request comes to the listener of Envoy, on port 10000.", "A request comes to the listener of Envoy, on port ten thousand.",
             ["shop"], [("shop", "req")], [("post", "port 10000", "violet")], paper=rows(("listener", "ok"), ("route", None), ("cluster", None))),
        beat("The route reads the address, and sends the request to the cluster delivery.", None,
             ["post"], [], [("post", "/ goes to delivery", "violet")], paper=rows(("listener", "ok"), ("route", "ok"), ("cluster", None))),
        beat("The cluster has two copies, and Envoy takes them in turns.", None,
             ["a", "b"], [("a", "req"), ("b", "req", 1200)], [("a", "request 1", "mint"), ("b", "request 2", "mint")], paper=rows(("listener", "ok"), ("route", "ok"), ("cluster", "ok"))),
        beat("The answer comes back the same way, and the shop shows the day.", None,
             ["shop"], [("b", "back", 0, "back"), ("shop", "back", 1000, "back")], [("shop", "Thursday", "mint")]),
    ], ("insight", "Key idea", "A cluster in Envoy is a list of copies of one service."),
        a=GOOD, b=GOOD, paper={"name": "envoy.yaml", **rows(("listener", None), ("route", None), ("cluster", None))}),

    step("Time limit and retry", ["shop", "limit", "paper", "a", "b"], ["shop", "limit", "a", "b"], [
        beat("Envoy sends the request to copy B, and the clock runs.", None,
             ["b"], [("shop", "req"), ("b", "req", 1000)], [("b", "try 1", "sand")], limit={"value": .3}),
        beat("After one second, the limit for one try ends, and Envoy stops this call.", None,
             ["limit"], [("limit", "msg")], [("b", "too late", "danger"), ("post", "1 s for one try", "violet")], limit={"value": 1}, paper=rows(("1: B", "bad"), ("2", None))),
        beat("Now Envoy makes a retry: the same request goes to copy A.", None,
             ["a"], [("a", "req"), ("a", "back", 1300, "back")], [("a", "try 2", "mint")], limit={"value": .1}, paper=rows(("1: B", "bad"), ("2: A", "ok"))),
        beat("The shop gets its answer after about 1 second, and it sees no error.", "The shop gets its answer after about one second, and it sees no error.",
             ["shop"], [("shop", "back", 0, "back")], [("shop", "Thursday", "mint"), ("post", "3 s for all tries", "violet")]),
    ], ("warn", "The trap", "Do not repeat a payment without protection. The first try can be complete."),
        a=GOOD, b=SICK, limit={"value": 0}, paper={"name": "Tries", **rows(("1", None), ("2", None))}),

    step("Take a sick copy out", ["shop", "paper", "a", "b"], ["shop", "a", "b"], [
        beat("Envoy counts the failures of each copy, one after the other.", None,
             ["paper"], [("b", "req")], [("b", "3 failed tries", "danger")], paper=rows(("1", "bad"), ("2", "bad"), ("3", "bad"))),
        beat("After three, copy B is out of the list for 30 seconds or more.", "After three, copy B is out of the list for thirty seconds or more.",
             ["b"], [], [("b", "failed outlier check", "danger")], b=OFF),
        beat("Copy A gets all requests now, and no customer waits.", None,
             ["a"], [("shop", "req"), ("a", "req", 900), ("a", "back", 1800, "back")], [("a", "all requests", "mint")]),
        beat("Then Envoy tries copy B again, and each failure makes the next break longer.", None,
             ["b"], [("b", "req")], [("b", "32 s, then 62 s", "sand")], b=SICK),
    ], ("insight", "Key idea", "A health page can say ok. The real answers show the truth."),
        a=GOOD, b=SICK, paper={"name": "Failures of B", **rows(("1", None), ("2", None), ("3", None))}),

    step("From one proxy to a mesh", ["shop", "paper", "a", "b"], ["shop", "paper", "a", "b"], [
        beat("In a mesh, each copy has its own proxy, in the same Pod.", None,
             ["a", "b"], [], [("a", "app and proxy", "violet"), ("b", "app and proxy", "violet")], a={"pods": ["on", None, "purple"]}, b={"pods": ["on", None, "purple"]}),
        beat("The shop has one too, and it keeps the old address of the service.", None,
             ["shop"], [], [("shop", "same address", "mint")]),
        beat("Tom writes his rules one time, for the control plane.", None,
             ["paper"], [("paper", "msg", 0, "back")], [("paper", "one place", "sand")]),
        beat("The control plane sends the settings to all proxies, and it carries no requests.", None,
             ["post"], [("shop", "msg", 0, "back"), ("a", "msg"), ("b", "msg")], [("post", "settings, no requests", "violet")]),
    ], ("insight", "Key idea", "All the proxies and one control plane are a service mesh."),
        post={"on": "plan", "name": "Control plane", "rows": [{}, {}]}, a={"pods": ["on", None, None]}, b={"pods": ["on", None, None]}, paper={"name": "Rules", **rows(("limit 3 s", None), ("retry 2", None))}),

    step("When you need it", ["shop", "limit", "paper", "a", "b"], ["shop", "limit", "a", "b"], [
        beat("For one app with one call, a time limit in the code is enough.", None,
             ["shop"], [("shop", "req")], [("shop", "timeout=2", "mint")], paper=rows(("code", "ok"), ("library", None), ("mesh", None))),
        beat("For a few services in one language, one shared library sets the limits.", None,
             ["limit"], [("limit", "msg")], [("post", "no proxy", "sand")], limit={"value": .3}, paper=rows(("code", None), ("library", "ok"), ("mesh", None))),
        beat("For many services in more than one language, a mesh is right.", None,
             ["a", "b"], [("a", "req"), ("b", "req", 500)], [("a", "app and proxy", "violet"), ("b", "app and proxy", "violet")], a={"pods": ["on", None, "purple"]}, b={"pods": ["on", None, "purple"]}, post={"name": "Service mesh"}, paper=rows(("code", None), ("library", None), ("mesh", "ok"))),
        beat("Each proxy costs memory and time, so somebody must look after them.", None,
             ["post"], [], [("post", "a team", "mint")]),
    ], ("tip", "Do this", "Find one call from your app to a different service, and set its time limit."),
        post={"name": "Your choice"}, paper={"name": "Three ways", **rows(("code", None), ("library", None), ("mesh", None))}, a={"pods": ["on", None, None]}, b={"pods": ["on", None, None]}),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. The shop is at the left, and the proxy Envoy is in the middle. A clock and a paper are at the right. "
           "The two copies of the delivery service are below.",
    "legend": [["a request", "req"], ["an answer", "back"], ["a setting", "msg"]],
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
