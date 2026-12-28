"""The lesson diagram of d09, "Branches and a safe push": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d09_stage.py      writes redo/content/stage/d09.stage.json (only the object `stage`)

The map, the same places in each step:
  left           Tom with his laptop (his own branches, and his note of the last fetch)
  middle         origin, the shared repository
  right          Nina with her laptop
  below, left    the shared branch gift-cards: each row is one new commit after "Add the gift cards"
  below, right   the second branch at origin: one-payment (steps 2 to 4), card-message (steps 5 to 7). In step 1 and at the end: the shop

The rows: Tom = his commit, rule and test = the two commits of Nina, card = the card of 50 euros, text, wip and typo = the commits of card-message.
The travel plan belongs to the film only. All numbers come from redo/brief/runs/d09. Places: see d15_stage.py.
"""
import json
import pathlib

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d09.stage.json"

TOM = {"role": "engineer", "cut": "short", "hair": "#6B4A35", "shirt": "#5E9698", "wears": "jumper", "skin": "light", "face": "right", "hold": "laptop"}
NINA = {"role": "engineer", "cut": "long", "hair": "#3B2A20", "shirt": "#7C6FB0", "face": "left", "hold": "laptop"}
POST = ["post", "pl", "pd", "p1", "p2"]
BASE = POST + ["tom", "nina", "gift"]

THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "origin", "opts": {"on": "store"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "tom": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Tom", "opts": TOM},
    "nina": {"kind": "Person", "at": [2, 13], "phone": [0, 10], "name": "Nina", "opts": NINA},
    "gift": {"kind": "Form", "at": [1, -11], "phone": [1, -10], "name": "gift-cards", "opts": {"scale": 2.2}},
    "own": {"kind": "Form", "at": [11, -1], "phone": [10, -1], "name": "card-message", "opts": {"scale": 2.2}},
    "shop": {"kind": "Till", "at": [11, -1], "phone": [10, -1], "name": "The shop", "opts": {"scale": 1.4}},
}
LINKS = {"tom": ["tom", "pl", "both"], "nina": ["nina", "pd", "both"], "gift": ["p1", "gift"], "own": ["p2", "own"], "live": ["p2", "shop"]}
SLOTS = {
    "tom": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "nina": {"wide": [210, 20], "phone": [140, 27]},
    "gift": {"wide": [-140, 194], "phone": [-126, 190]},
    "own": {"wide": [140, 194], "phone": [126, 190]},
}


def rows(*names):
    """A branch as a list: one row for each commit. "x:rule" is a lost commit, "ok:rule" is a commit that is safe."""
    out = []
    for n in names:
        mark, _, label = n.rpartition(":")
        out.append({"label": label, **({"mark": "bad" if mark == "x" else mark} if mark else {})})
    return {"rows": out}


def beat(say, voice=None, mark=(), move=(), notes=(), add=(), remove=(), off=(), **sets):
    return {"say": say, "voice": voice, "mark": list(mark), "move": [list(m) for m in move], "notes": [list(n) for n in notes],
            "add": list(add), "remove": list(remove), "set": sets, "off": list(off)}


def step(title, show, links, beats, rule, **sets):
    out = []
    for b in beats:
        used, off = {m[0] for m in b["move"]}, b.pop("off")
        b["links"] = {i: "hide" if i in off else "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": BASE + show, "set": sets, "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


STEPS = [
    step("The green tests", ["shop"], ["tom", "nina", "gift", "live"], [
        beat("Nina pushes two commits to the shared branch: the rule and its test.", None,
             ["nina", "gift"], [("nina", "mine"), ("gift", "mine", 1100)], [("gift", "2 commits of Nina", "mint")], gift=rows("ok:rule", "ok:test")),
        beat("Git refuses the push of Tom, because he does not have these commits.", None,
             ["tom"], [("tom", "req"), ("tom", "back", 1300, "back")], [("tom", "fetch first", "danger")]),
        beat("Then he pushes with force, and the branch gets only the state of his laptop.", None,
             ["gift"], [("tom", "heavy"), ("gift", "heavy", 1200)], [("gift", "rule and test are away", "danger"), ("tom", "2 tests, all good", "sand")], gift=rows("Tom", "x:rule", "x:test")),
        beat("The shop goes live from this branch, and one card pays two times.", None,
             ["shop"], [("live", "mine")], [("own", "the card pays twice", "danger")]),
    ], ("warn", "The trap", "A push with force takes commits away and reports no error."), gift=rows()),

    step("Talk with the shared copy", ["own"], ["tom", "nina", "gift", "own"], [
        beat("The two commits are away from the branch, but the laptop of Nina still has them.", None,
             ["nina"], [], [("nina", "rule and test", "mint")]),
        beat("She pushes them to origin with a new name, the branch one-payment.", "She pushes them to origin with a new name, the branch one payment.",
             ["own"], [("nina", "mine"), ("own", "mine", 1200)], [("own", "a new branch", "mint")], own=rows("ok:rule", "ok:test")),
        beat("Tom types git fetch, and the two commits come to his laptop.", None,
             ["tom"], [("tom", "req"), ("tom", "back", 1200, "back")], [("tom", "2 new commits", "mint")]),
        beat("His files do not change, and the branch gift-cards does not move.", "His files do not change, and the branch gift cards does not move.",
             ["gift"], [], [("gift", "not changed", "sand")]),
    ], ("insight", "Key idea", "A fetch gets the news and changes no work of yours."), gift=rows("Tom"), own={"name": "one-payment", **rows()}),

    step("Join two branches", ["own"], ["tom", "nina", "gift", "own"], [
        beat("After the fetch, Tom has the two lines of work on his laptop.", None,
             ["tom"], [], [("gift", "the line of Tom", "sand"), ("own", "the line of Nina", "violet")]),
        beat("Git looks for the last commit that both lines have: add the gift cards.", None,
             ["tom"], [], [("tom", "the base: 0790545", "violet")]),
        beat("It compares each line with this base, and the test of Nina goes in directly.", None,
             ["own"], [], [("own", "test: only one side", "mint")]),
        beat("But both sides changed one line in giftcard.py, so Git cannot decide.", "But both sides changed one line in the file gift card, so Git cannot decide.",
             ["tom"], [], [("tom", "one line, two texts", "danger")]),
    ], ("insight", "Key idea", "The base shows who changed what."), gift=rows("Tom"), own={"name": "one-payment", **rows("rule", "test")}),

    step("A conflict", ["own"], ["tom", "nina", "gift", "own"], [
        beat("The merge stops on the laptop of Tom, and origin sees nothing of it.", None,
             ["tom"], [], [("tom", "conflict", "danger"), ("post", "nothing new here", "sand")]),
        beat("Tom writes one line that is right for both, and removes the marks.", None,
             ["tom"], [], [("tom", "solved by a person", "violet")]),
        beat("He runs the tests before the commit, and now all three are good.", None,
             ["tom"], [], [("tom", "3 tests, all good", "mint")]),
        beat("Then a normal push is enough, because origin loses no commit.", None,
             ["gift"], [("tom", "mine"), ("gift", "mine", 1200)], [("post", "nothing gets lost", "mint"), ("gift", "all work is here", "mint")], gift=rows("ok:Tom", "ok:rule", "ok:test")),
    ], ("tip", "Do this", "Run the tests after each merge, because Git compares only text."), gift=rows("Tom"), own={"name": "one-payment", **rows("rule", "test")}),

    step("Clean your own branch", ["own"], ["tom", "nina", "gift", "own"], [
        beat("Tom pushes three small commits to a branch of his own, card-message.", "Tom pushes three small commits to a branch of his own, card message.",
             ["own"], [("tom", "mine"), ("own", "mine", 1200)], [("own", "3 commits of Tom", "sand")], own=rows("text", "wip", "typo")),
        beat("In the same hour, Nina pushes a new card to gift-cards.", "In the same hour, Nina pushes a new card to gift cards.",
             ["gift"], [("nina", "mine"), ("gift", "mine", 1200)], [("gift", "a card of 50 euros", "mint")], gift=rows("Tom", "rule", "test", "ok:card")),
        beat("Tom fetches, and writes his three commits again as one, on top of hers.", None,
             ["tom"], [("tom", "back", 0, "back")], [("tom", "1 new commit", "mint")]),
        beat("Git refuses his push, because origin still has the three old commits.", None,
             ["tom", "own"], [("tom", "req"), ("tom", "back", 1300, "back")], [("tom", "refused", "danger"), ("own", "3 old commits", "sand")]),
    ], ("insight", "Key idea", "A rebase writes new commits. It does not change the old ones."), gift=rows("Tom", "rule", "test"), own=rows()),

    step("Push with a lease", ["own"], ["tom", "nina", "gift", "own"], [
        beat("Nina pushes a test to the branch of Tom, and he does not know it.", None,
             ["own"], [("nina", "mine"), ("own", "mine", 1200)], [("own", "a new test", "mint")], own=rows("text", "wip", "typo", "ok:test")),
        beat("His push with a lease stops, because the branch is not as he saw it.", None,
             ["tom"], [("tom", "req"), ("tom", "back", 1300, "back")], [("tom", "stale info", "danger"), ("own", "no commit is away", "mint")]),
        beat("So Tom fetches, reads the new commit, and copies the test onto his branch.", None,
             ["tom"], [("tom", "back", 0, "back")], [("tom", "4 tests, all good", "mint")]),
        beat("The next push with a lease replaces his old commits, and the test stays.", None,
             ["own"], [("tom", "mine"), ("own", "mine", 1200)], [("own", "clean, with the test", "mint")], own=rows("ok:text", "ok:test")),
    ], ("warn", "The limit", "The lease knows your last fetch. It does not know if you read it."), gift=rows("Tom", "rule", "test", "card"), own=rows("text", "wip", "typo")),

    step("When, dos and don’ts", ["own"], ["tom", "nina", "gift", "own"], [
        beat("On his own branch, Tom can replace old commits with a lease.", None,
             ["own"], [("tom", "req"), ("own", "req", 1100)], [("own", "a lease is right", "mint")]),
        beat("The shared branch has a protection, so it refuses each push with force.", None,
             ["gift"], [("tom", "heavy"), ("tom", "back", 1300, "back")], [("gift", "protected", "mint"), ("post", "it refuses force", "mint")]),
        beat("Tom merges his work into gift-cards, and a normal push is enough.", "Tom merges his work into gift cards, and a normal push is enough.",
             ["gift"], [("tom", "mine"), ("gift", "mine", 1200)], [("gift", "all work is here", "mint"), ("post", "nothing gets lost", "mint")], gift=rows("ok:rule", "ok:test", "ok:card", "ok:text")),
        beat("The shop goes live again, and one card pays one time.", None,
             ["shop"], [("live", "mine")], [("own", "a card works once", "mint")], ("shop",), ("own",), ("own",)),
    ], ("tip", "Do this", "Fetch and read before each push."), gift=rows("Tom", "rule", "test", "card"), own=rows("text", "test")),
]
for i, s in enumerate(STEPS):
    s["part"] = i
STEPS[-1]["beats"][-1]["links"]["live"] = "solid"

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Tom with his laptop is at the left, and Nina with her laptop is at the right. Origin, the shared repository, "
           "is in the middle. Two lists below it show the commits of the branch gift-cards and of a second branch.",
    "legend": [["new commits", "mine"], ["a question to origin", "req"], ["the answer", "back"], ["a push with force", "heavy"]],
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
