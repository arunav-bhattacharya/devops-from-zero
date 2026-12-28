"""The lesson diagram of d16, "Read an API to its last page": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d16_stage.py      writes redo/content/stage/d16.stage.json (only the object `stage`)

The map, the same places in each step:
  left           Zoe, who starts the script and gets its messages
  middle         the script gh_repos.py on her laptop
  right          the API of GitHub. In part 6 the stand-in stands at this place
  below left     repos.txt, the list that the script writes. In part 6 the three tests
  below right    the token in the environment. In part 5 the time limit

The telephone of the film is not in the diagram. All numbers come from redo/brief/runs/d16. Places: see d38_stage.py.
"""
import json
import pathlib

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d16.stage.json"

ZOE = {"role": "engineer", "cut": "afro", "hair": "#1F1B1A", "shirt": "#8A8F5C", "wears": "hoodie", "skin": "deep", "face": "right", "hold": "none"}
PLACE = {"api": ([2, 12], [0, 9]), "list": ([1, -11], [1, -10]), "low": ([11, -1], [10, -1])}
at = lambda p: {"at": PLACE[p][0], "phone": PLACE[p][1]}

THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "gh_repos.py", "opts": {"on": "laptop"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "zoe": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Zoe", "opts": ZOE},
    "api": {"kind": "Server", **at("api"), "name": "GitHub API", "opts": {"units": 2, "a": 46, "mat": "purple"}},
    "stand": {"kind": "BigBox", **at("api"), "name": "Stand-in", "opts": {"label": 0}},
    "list": {"kind": "Receipt", **at("list"), "name": "repos.txt", "opts": {"lines": 3}},
    "tests": {"kind": "Form", **at("list"), "name": "Three tests", "opts": {"scale": 1.35, "rows": [{}, {}, {}]}},
    "token": {"kind": "KeyRack", **at("low"), "name": "Token", "opts": {"keys": ["1"]}},
    "limit": {"kind": "AlarmClock", **at("low"), "name": "Time limit"},
}
LINKS = {"zoe": ["zoe", "pl", "both"], "api": ["pd", "api", "both"], "stand": ["pd", "stand", "both"], "list": ["p1", "list"], "tests": ["tests", "p1"], "token": ["token", "p2"], "limit": ["limit", "p2"]}
POST = ["post", "pl", "pd", "p1", "p2"]
SLOTS = {
    "zoe": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "api": {"wide": [196, 20], "phone": [128, 27]},
    "stand": {"wide": [196, 54], "phone": [128, 60]},
    "list": {"wide": [-140, 194], "phone": [-126, 190]},
    "low": {"wide": [140, 194], "phone": [126, 190]},
}


def beat(say, voice=None, mark=(), move=(), notes=(), **sets):
    b = {"say": say}
    if voice:
        b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes])
    b["set"] = sets
    return b


def step(title, things, beats, rule, **sets):
    links, out = [t for t in things if t in LINKS], []
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": POST + things, "set": sets, "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


def tests(*marks):
    return {"rows": [{"label": n, "mark": m} if m else {"label": n} for n, m in zip(("page 2", "502", "404"), marks)]}


ASK = lambda t=0: [["api", "req", t], ["api", "back", t + 1100, "back"]]
MAIN = ["zoe", "api", "list", "token"]
STEPS = [
    step("Thirty of one hundred and twelve", ["zoe", "api", "list"], [
        beat("Zoe starts the script, because she needs each repository of the company.", None,
             ["zoe"], [["zoe", "req"]], [["zoe", "repair all of them", "sand"]]),
        beat("The script sends one request to GitHub and gets a list with the code 200.", "The script sends one request to GitHub and gets a list with the code two hundred.",
             ["api"], ASK(), [["api", "code 200", "mint"]]),
        beat("It writes 30 names into the file, and no error comes.", "It writes thirty names into the file, and no error comes.",
             ["list"], [["list", "mine"]], [["list", "30 names", "danger"]], list={"total": "30"}),
        beat("But GitHub has 112 repositories, so 82 of them keep the fault.", "But GitHub has one hundred and twelve repositories, so eighty-two of them keep the fault.",
             ["api"], [], [["api", "112 repositories", "sand"], ["list", "82 not here", "danger"]]),
    ], ("warn", "The trap", "The first page looks the same as a full list."), list={"total": ""}),

    step("What an API answers", ["zoe", "api", "list"], [
        beat("The API is the door of GitHub for programs, and the script knocks with a request.", None,
             ["api"], [["api", "req"]], [["api", "door for programs", "violet"]]),
        beat("The answer has a status code, some headers, and a body with JSON.", None,
             ["api"], [["api", "back", 0, "back"]], [["post", "code, headers, body", "violet"]]),
        beat("The body holds one page, and a page has 30 entries.", "The body holds one page, and a page has thirty entries.",
             ["api"], [], [["api", "page 1 of 4", "sand"]]),
        beat("The script writes this page into the file, and then it stops.", None,
             ["list"], [["list", "mine"]], [["list", "30 names", "danger"], ["post", "one request, then the end", "danger"]], list={"total": "30"}),
    ], ("insight", "Key idea", "The code 200 says that the answer is good. It does not say that it is full."), list={"total": ""}),

    step("Headers and the token", MAIN, [
        beat("The token of Zoe stands in the environment of her terminal, not in the code.", None,
             ["token"], [["token", "write"]], [["low", "never in the code", "sand"]]),
        beat("The script sends it in a header of the request, so GitHub shows the private repositories.", None,
             ["api"], [["api", "req"]], [["post", "header authorization", "violet"]]),
        beat("The answer has a header too: Link, with the address of the next page.", None,
             ["api"], [["api", "back", 0, "back"]], [["api", "next: page 2", "mint"]]),
        beat("Zoe reads this header with curl, because the first script never looked at it.", None,
             ["zoe"], [["zoe", "msg", 0, "back"]], [["zoe", "next and last", "sand"]]),
    ], ("insight", "Key idea", "GitHub tells you about the next page in a header."), list={"total": "30"}),

    step("The loop to the last page", MAIN, [
        beat("The script asks for the first page, now with 100 entries.", "The script asks for the first page, now with one hundred entries.",
             ["api"], ASK(), [["api", "page 1 of 2", "sand"], ["post", "100 names", "violet"]]),
        beat("The header Link has a next address, so the script asks for page 2.", "The header Link has a next address, so the script asks for page two.",
             ["api"], ASK(), [["api", "page 2 of 2", "sand"], ["post", "100 and 12 names", "violet"]]),
        beat("This page has no next address, and the loop ends.", None,
             ["post"], [], [["api", "no next address", "mint"], ["post", "the end of the loop", "mint"]]),
        beat("Now the file has 112 names, and photo-import is on line 104.", "Now the file has one hundred and twelve names, and photo import is on line one hundred and four.",
             ["list"], [["list", "mine"]], [["list", "112 names", "mint"]], list={"total": "112"}),
    ], ("tip", "Do this", "Follow the next address. Do not count the pages yourself."), list={"total": "30"}),

    step("Wait, but not forever", ["zoe", "api", "list", "limit"], [
        beat("The server takes the request and sends nothing back.", None,
             ["api"], [["api", "req"]], [["api", "no answer", "danger"]]),
        beat("After 10 seconds, the time limit stops the script, and Zoe gets a message.", "After ten seconds, the time limit stops the script, and Zoe gets a message.",
             ["limit"], [["limit", "write"], ["zoe", "msg", 1200, "back"]], [["low", "10 seconds", "sand"], ["zoe", "exit code 2", "sand"]]),
        beat("With a 502, the script waits 1 second and asks again.", "With a five hundred and two, the script waits one second and asks again.",
             ["api"], ASK(), [["api", "502, then 200", "mint"], ["post", "a new try", "violet"]]),
        beat("With a 404 it stops at once, because the next answer stays the same.", "With a four hundred and four it stops at once, because the next answer stays the same.",
             ["zoe"], [["zoe", "msg", 0, "back"]], [["api", "404", "danger"], ["zoe", "no such name", "sand"], ["post", "no new try", "danger"]]),
    ], ("insight", "Key idea", "Ask again only when the answer can change."), list={"total": ""}),

    step("A test with no network", ["zoe", "stand", "tests"], [
        beat("In a test, a stand-in takes the place of GitHub and gives answers that Zoe wrote.", None,
             ["stand"], [["stand", "req"], ["stand", "back", 1100, "back"]], [["stand", "two pages, ready", "sand"]]),
        beat("The old script reads one page, so the first test is red.", None,
             ["tests"], [["tests", "write"]], [["list", "2 names, not 3", "danger"], ["post", "the old script", "danger"]], tests=tests("bad", None, None)),
        beat("The new script reads the two pages, and the three tests are green.", None,
             ["tests"], [["stand", "req"], ["stand", "back", 1000, "back"], ["tests", "write", 1800]], [["list", "3 passed", "mint"], ["post", "the new script", "mint"]], tests=tests("ok", "ok", "ok")),
        beat("No request goes to the network, so the tests need no token and no wait.", None,
             ["stand"], [], [["stand", "no network", "mint"]]),
    ], ("tip", "Do this", "Test page 2, because a small list never shows it."), tests=tests(None, None, None)),

    step("When, dos and don’ts", MAIN, [
        beat("For one repository by its name, one request with a time limit is enough.", None,
             ["api"], ASK(), [["api", "one entry", "sand"]]),
        beat("For a list that can grow, the script reads page after page.", None,
             ["api"], [["api", "req"], ["api", "back", 700, "back"], ["api", "req", 1500], ["api", "back", 2200, "back"]], [["api", "to the last page", "mint"]]),
        beat("The file has 112 names, and Zoe compares this number with the website.", "The file has one hundred and twelve names, and Zoe compares this number with the website.",
             ["list", "zoe"], [["list", "mine"], ["zoe", "msg", 1200, "back"]], [["list", "112 names", "mint"], ["zoe", "the same number", "mint"]], list={"total": "112"}),
    ], ("tip", "Do this", "Find a list request in your code, and look for its second page."), list={"total": ""}),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Zoe is at the left, the script gh_repos.py is in the middle, and the API of GitHub is at the right. "
           "Below are the file repos.txt and the token.",
    "legend": [["a request", "req"], ["an answer", "back"], ["the names", "mine"], ["a message", "msg"], ["the token, the limit or a test", "write"]],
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
