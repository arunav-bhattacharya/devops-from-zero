"""The lesson diagram of d23, "Pull requests and code review": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d23_stage.py      writes redo/content/stage/d23.stage.json (only the object `stage`)

The map, the same places in each step:
  left           Olivia with her laptop
  middle         GitHub, the shared repository
  right          Tom with his laptop, the reviewer
  below, left    main: each row is one commit after "Start the prices"
  below, right   the pull request (its rows: the change, the test, the reviewer), or the shop of the customers

The two pilots belong to the film only. All numbers come from redo/brief/runs/d23. Places: see d15_stage.py.
"""
import json
import pathlib

from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d23.stage.json"

POST = ["post", "pl", "pd", "p1", "p2"]
BASE = POST + ["olivia", "tom", "main"]

THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "GitHub", "opts": {"on": "store"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "olivia": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Olivia", "opts": person("Olivia", hold="laptop")},
    "tom": {"kind": "Person", "at": [2, 13], "phone": [0, 10], "name": "Tom", "opts": person("Tom", "left", "laptop")},
    "main": {"kind": "Form", "at": [1, -11], "phone": [1, -10], "name": "main", "opts": {"scale": 2.2}},
    "pr": {"kind": "Form", "at": [11, -1], "phone": [10, -1], "name": "Pull request", "opts": {"scale": 2.2}},
    "shop": {"kind": "Till", "at": [11, -1], "phone": [10, -1], "name": "The shop", "opts": {"scale": 1.4}},
}
LINKS = {"olivia": ["olivia", "pl", "both"], "tom": ["tom", "pd", "both"], "main": ["p1", "main"], "pr": ["p2", "pr"], "live": ["p2", "shop"]}
SLOTS = {
    "olivia": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "tom": {"wide": [210, 20], "phone": [140, 27]},
    "main": {"wide": [-140, 194], "phone": [-126, 190]},
    "pr": {"wide": [140, 194], "phone": [126, 190]},
}


def rows(*names):
    """A list: "x:0.5" is a wrong row, "ok:test" is a good one, a plain name is not decided."""
    out = []
    for n in names:
        mark, _, label = n.rpartition(":")
        out.append({"label": label, **({"mark": "bad" if mark == "x" else mark} if mark else {})})
    return {"rows": out}


def beat(say, voice=None, mark=(), move=(), notes=(), **sets):
    return {"say": say, "voice": voice, "mark": list(mark), "move": [list(m) for m in move], "notes": [list(n) for n in notes], "set": sets}


def step(title, show, links, beats, rule, **sets):
    out = []
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": BASE + show, "set": sets, "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


SHOP, PR = ["olivia", "main", "live"], ["olivia", "tom", "main", "pr"]
STEPS = [
    step("One line on a Friday", ["shop"], SHOP, [
        beat("Olivia pushes one line directly to main, and Tom sees nothing of it.", None,
             ["olivia", "main"], [("olivia", "mine"), ("main", "mine", 1200)], [("main", "the line says 0.5", "danger"), ("tom", "nobody asks him", "sand")], main=rows("x:0.5")),
        beat("Her test is green, because it reads the same line.", None,
             ["olivia"], [], [("olivia", "1 test, OK", "sand")]),
        beat("A machine brings main to the customers, and each book has half the price.", None,
             ["shop"], [("live", "mine")], [("pr", "20 euros become 10", "danger")]),
        beat("On Monday, git revert makes a new commit that takes the line back.", None,
             ["main"], [("olivia", "mine"), ("main", "mine", 1200)], [("main", "undone, not removed", "mint"), ("pr", "20 euros again", "mint")], main=rows("0.5", "ok:undo")),
    ], ("warn", "The trap", "A test that reads the same line as the code stays green."), main=rows()),

    step("A branch and a pull request", ["pr"], PR, [
        beat("On Tuesday, Olivia writes the line again, but now on a branch.", None,
             ["olivia"], [], [("olivia", "a branch of her own", "violet"), ("main", "not changed", "mint")]),
        beat("She pushes the branch to GitHub and opens a pull request.", None,
             ["pr"], [("olivia", "mine"), ("pr", "mine", 1200)], [("pr", "5 percent off, #12", "violet")], pr=rows("0.5", "test", "Tom")),
        beat("GitHub asks Tom for a review, and main does not move.", None,
             ["tom"], [("tom", "req")], [("tom", "please review", "violet")]),
        beat("The branch waits, so the shop still has the full price.", None,
             ["pr"], [], [("post", "nothing is live", "sand")]),
    ], ("insight", "Key idea", "A pull request asks a question. It does not change main."), main=rows("0.5", "undo"), pr=rows()),

    step("What the checks see, and what a person sees", ["pr"], PR, [
        beat("A machine joins the branch with main and runs the test: green.", None,
             ["post", "pr"], [("pr", "req")], [("post", "1 test, OK", "mint")], pr=rows("0.5", "ok:test", "Tom")),
        beat("Tom reads the title and the line, and they do not agree.", None,
             ["tom"], [("tom", "back", 0, "back")], [("tom", "5 percent or 50?", "danger")], pr=rows("x:0.5", "ok:test", "x:Tom")),
        beat("Olivia pushes the repair and a second test to the same branch.", None,
             ["olivia", "pr"], [("olivia", "mine"), ("pr", "mine", 1200)], [("olivia", "0.05, and a test", "mint")], pr=rows("ok:0.05", "test", "Tom")),
        beat("The same page shows the new commit, and the check runs again.", None,
             ["pr"], [("pr", "req")], [("post", "2 tests, OK", "mint"), ("tom", "he reads it again", "sand")], pr=rows("ok:0.05", "ok:test", "Tom")),
    ], ("insight", "Key idea", "A check knows the tests. A person knows what the change must do."), main=rows("0.5", "undo"), pr=rows("0.5", "test", "Tom")),

    step("The right person for each file", ["pr"], PR, [
        beat("The file CODEOWNERS is on main, and it names a team for prices.py.", "The file code owners is on main, and it names a team for the file prices.",
             ["main"], [], [("main", "prices.py: team prices", "violet")]),
        beat("A new pull request changes prices.py, and GitHub reads the file on main.", "A new pull request changes the file prices, and GitHub reads the list on main.",
             ["post"], [("pr", "req"), ("main", "req", 1100)], [("pr", "changes prices.py", "sand")], pr=rows("price")),
        beat("Then it asks the team for a review, and Tom is in this team.", None,
             ["tom"], [("tom", "req")], [("tom", "review requested", "mint")], pr=rows("price", "Tom")),
        beat("Olivia chooses nobody by hand, and she forgets nobody.", None,
             ["olivia"], [], [("olivia", "no name to find", "mint")]),
    ], ("insight", "Key idea", "GitHub reads the file on the branch that the change goes into."), main=rows("owners"), pr=rows()),

    step("Into main", ["pr"], PR, [
        beat("Main now has a rule, so GitHub refuses a direct push of Olivia.", None,
             ["olivia", "main"], [("olivia", "req"), ("olivia", "back", 1300, "back")], [("olivia", "refused", "danger"), ("main", "only by pull request", "violet")]),
        beat("Tom reads the correct line and approves the pull request.", None,
             ["tom", "pr"], [("tom", "mine", 0, "back"), ("pr", "mine", 1200)], [("tom", "approved", "mint")], pr=rows("ok:0.05", "ok:test", "ok:Tom")),
        beat("Squash makes one commit of the two on the branch, and main gets it.", None,
             ["main"], [("main", "mine")], [("main", "one new commit", "mint"), ("olivia", "she merges", "mint")], main=rows("0.5", "undo", "ok:0.05")),
        beat("The old branch goes away, because its work is in main.", None,
             ["pr"], [], [("pr", "merged, branch deleted", "sand")]),
    ], ("tip", "Do this", "Ask for one approval, because nobody can approve their own work."), main=rows("0.5", "undo"), pr=rows("ok:0.05", "ok:test", "Tom")),

    step("CI, delivery, deployment", ["shop"], ["olivia", "tom", "main", "live"], [
        beat("Continuous integration: all people send small changes to main, and a machine tests each one.", None,
             ["main"], [("olivia", "mine"), ("tom", "mine"), ("main", "mine", 1200)], [("main", "small and tested", "mint")]),
        beat("Continuous delivery: main is always ready, and a person decides when it goes live.", None,
             ["post"], [], [("post", "ready, but it waits", "sand")]),
        beat("Continuous deployment: each change on main goes live, and nobody clicks.", None,
             ["shop"], [("live", "mine")], [("post", "no person here", "violet"), ("pr", "live after minutes", "mint")]),
    ], ("insight", "Key idea", "Delivery has a person before the customer. Deployment has none."), main=rows("0.5", "undo", "0.05")),

    step("A name for each version", ["shop"], SHOP, [
        beat("The commit of Friday has the tag v1.4.0, and this name does not move.", "The commit of Friday has the tag one point four point zero, and this name does not move.",
             ["main"], [], [("main", "v1.4.0 is Friday", "sand")], main=rows("x:1.4.0", "undo", "0.05")),
        beat("Olivia gives the repair the next number, v1.4.1, and pushes the tag.", "Olivia gives the repair the next number, one point four point one, and pushes the tag.",
             ["olivia", "main"], [("olivia", "mine"), ("main", "mine", 1200)], [("main", "v1.4.1 is the repair", "mint")], main=rows("x:1.4.0", "undo", "ok:1.4.1")),
        beat("Now each person can say which state the shop has.", None,
             ["shop"], [("live", "mine")], [("pr", "19 euros, v1.4.1", "mint")]),
        beat("A new commit moves main, but the two tags stay where they are.", None,
             ["main"], [("main", "mine")], [("main", "the tags do not move", "violet")], main=rows("x:1.4.0", "undo", "ok:1.4.1", "new")),
    ], ("tip", "Do this", "Push a tag by its name. A normal push does not send it."), main=rows("0.5", "undo", "0.05")),

    step("Its limit, and when you need it", ["pr"], PR, [
        beat("Tom has a pull request with a new name for a function, and it is green.", None,
             ["tom", "pr"], [("tom", "mine", 0, "back"), ("pr", "mine", 1200)], [("tom", "the new name", "violet")], pr=rows("ok:name")),
        beat("Olivia has one that calls the old name, and it is green too.", None,
             ["olivia", "pr"], [("olivia", "mine"), ("pr", "mine", 1200)], [("olivia", "the old name", "sand"), ("pr", "both are green", "mint")], pr=rows("ok:name", "ok:cart")),
        beat("Both go into main, and there the test of the cart is red.", None,
             ["main"], [("main", "mine")], [("main", "the old name is away", "danger")], main=rows("name", "x:cart")),
        beat("So a check on main runs the tests again after each merge.", None,
             ["post"], [("main", "req")], [("post", "1 of 3 tests is red", "danger")]),
    ], ("warn", "The limit", "Two green pull requests can break main together."), main=rows(), pr={"name": "Pull requests", **rows()}),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Olivia with her laptop is at the left, and Tom, the reviewer, is at the right. GitHub is in the middle. "
           "Below it, a list shows the commits of main at the left. At the right is the pull request, or the shop of the customers.",
    "legend": [["a change", "mine"], ["a question", "req"], ["an answer", "back"]],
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
