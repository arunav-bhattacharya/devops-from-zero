"""The lesson diagram of d08, "How Git keeps your work": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d08_stage.py      writes redo/content/stage/d08.stage.json (only the object `stage`)

The map, the same places in each step (a grid of two rows on the axes of the floor):
  upper row     the three places of Git: the working folder, the staging area, the repository
  lower row     Grace, the reflog, the branch main (an album with the commits of ten, eleven and twelve o'clock: an empty place means
                that the branch does not lead to this commit now)

The building site of the film is not in the diagram. All facts come from redo/brief/runs/d08. Places: see d38_stage.py.
"""
import json
import pathlib

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d08.stage.json"

GRACE = {"role": "engineer", "cut": "long", "hair": "#241D1B", "shirt": "#B0757C", "wears": "jumper", "skin": "deep", "face": "right", "hold": "none"}
ALL = ["work", "tray", "repo", "grace", "log", "main"]
LINK = ["edit", "add", "commit", "name", "note", "read"]

THINGS = {
    "work": {"kind": "Form", "at": [-5, -10], "phone": [-4, -6], "name": "Working folder", "opts": {"scale": 1.35}},
    "tray": {"kind": "LetterTray", "at": [-5, 0], "phone": [-4, 0], "name": "Staging area", "tag": "over"},
    "repo": {"kind": "Cabinet", "at": [-5, 10], "phone": [-4, 6], "name": "Repository", "tag": "over"},
    "grace": {"kind": "Person", "at": [5, -10], "phone": [4, -6], "name": "Grace", "opts": GRACE},
    "log": {"kind": "NameList", "at": [5, 0], "phone": [4, 0], "name": "Reflog"},
    "main": {"kind": "PhotoAlbum", "at": [5, 10], "phone": [4, 6], "name": "Branch main"},
}
LINKS = {"edit": ["grace", "work"], "add": ["work", "tray"], "commit": ["tray", "repo"], "name": ["main", "repo"], "note": ["main", "log"], "read": ["grace", "log"]}
SLOTS = {   # a note stands under the name of its thing, or over the name (phone) and under the thing (wide) when the name is above it
    "work": {"wide": [-210, 129], "phone": [-140, 108]},
    "tray": {"wide": [-70, 12], "phone": [-72, -96]},
    "repo": {"wide": [70, -19], "phone": [28, -134]},
    "grace": {"wide": [-70, 194], "phone": [-28, 160]},
    "log": {"wide": [70, 154], "phone": [60, 148]},
    "main": {"wide": [210, 65], "phone": [146, 88]},
}
CART, NOCART = {"rows": [{"label": "cart.py", "mark": "ok"}, {"label": "ideas"}]}, {"rows": [{"label": "cart.py", "mark": "bad"}, {"label": "ideas"}]}
IN, OUT_ = {"letters": 1}, {"letters": 0}


def pages(*p): return {"pages": (list(p) + ["", "", ""])[:3]}


def beat(say, voice=None, mark=(), move=(), notes=(), **sets):
    b = {"say": say}
    if voice: b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes])
    b["set"] = sets
    return b


def step(title, beats, rule, **sets):
    out = []
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in LINK}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": ALL, "set": sets, "beats": out, "callout": list(rule)}


FULL = dict(work=CART, tray=IN, repo={"open": 1}, log={"lines": 5}, main=pages("10", "11", "12"))
LOST = dict(work=NOCART, tray=OUT_, repo={"open": 1}, log={"lines": 6, "hot": 2}, main=pages())
STEPS = [
    step("One line, three commits", [
        beat("The branch main has the three commits of the morning: ten, eleven and twelve.", None, ["main"], [], [("main", "3 commits", "sand")]),
        beat("Grace pastes a hard reset that goes three commits back.", None, ["grace"], [("edit", "req")], [("grace", "HEAD~3", "danger")]),
        beat("The cart leaves the working folder, the staging area and the branch.", None, ["work", "main"], [],
             [("work", "no cart", "danger"), ("tray", "no cart", "danger"), ("main", "3 back", "danger")], work=NOCART, tray=OUT_, main=pages(), log={"lines": 6}),
        beat("But the repository keeps the three commits, and the reflog keeps their ids.", None, ["repo", "log"], [("note", "write")],
             [("repo", "all there", "mint"), ("log", "3 ids", "mint")], log={"lines": 6, "hot": 2}),
    ], ("warn", "The trap", "Git does not say how many commits leave the history."), **FULL),

    step("Three places", [
        beat("Grace writes the cart in the working folder, where she opens and changes files.", None, ["work"], [("edit", "req")], [("work", "new: cart", "sand")]),
        beat("With git add, the cart goes into the staging area, and the ideas stay out.", None, ["tray"], [("add", "write")], [("tray", "git add", "violet")], tray=IN),
        beat("With git commit, the repository gets the full state of the project.", None, ["repo"], [("commit", "write")], [("repo", "git commit", "violet")], repo={"open": 1}, work=CART),
    ], ("insight", "Key idea", "The staging area is the next commit. You decide what is in it."),
        work={"rows": [{"label": "cart.py"}, {"label": "ideas"}]}, tray=OUT_, repo={"open": 0}, log={"lines": 2}, main=pages()),

    step("What a commit is", [
        beat("The first commit is in the repository, and the branch main leads to it.", None, ["main"], [("name", "back")], [("main", "at 10:00", "sand")], main=pages("10")),
        beat("At eleven, Grace stages the cart again, and makes the second commit.", None, ["repo"], [("add", "write"), ("commit", "write", 1200)], [("main", "at 11:00", "sand")], main=pages("10", "11"), log={"lines": 4}),
        beat("At twelve comes the third one, and each commit has one reason.", None, ["main"], [("add", "write"), ("commit", "write", 1200)], [("main", "at 12:00", "sand")], main=pages("10", "11", "12"), log={"lines": 5}),
        beat("The repository stores a file that did not change only one time.", None, ["repo"], [], [("repo", "no copies", "mint")]),
    ], ("insight", "Key idea", "A commit is the full state of all its files, with a name, a time and a reason."),
        work=CART, tray=IN, repo={"open": 1}, log={"lines": 3}, main=pages()),

    step("Branch and HEAD", [
        beat("The repository has all commits, and each one has an id.", "The repository has all commits, and each one has an I D number.", ["repo"], [], [("repo", "ids", "sand")]),
        beat("The branch main is a name for one of them: the newest one.", None, ["main"], [("name", "back")], [("main", "9d8d7c6", "violet")]),
        beat("HEAD points at main, so the next commit moves main.", None, ["main"], [], [("main", "HEAD is here", "violet")]),
        beat("The reflog writes down each place where HEAD was.", None, ["log"], [("note", "write")], [("log", "each move", "sand")]),
    ], ("insight", "Key idea", "A branch is a name that points at one commit."), **FULL),

    step("What a reset does", [
        beat("With the option soft, only the name moves one commit back.", None, ["main"], [("name", "back")],
             [("main", "moves", "danger"), ("tray", "stays", "mint"), ("work", "stays", "mint")], main=pages("10", "11"), log={"lines": 6}),
        beat("With no option, the staging area changes too, and the files stay.", None, ["tray"], [("commit", "back", 0, "back")],
             [("tray", "changes", "danger")]),
        beat("With the option hard, the files in the working folder change too.", None, ["work"], [("commit", "back", 0, "back"), ("add", "back", 1100, "back")],
             [("work", "changes", "danger")]),
        beat("In all three cases, the repository keeps the commit of twelve.", None, ["repo"], [], [("repo", "keeps it", "mint")]),
    ], ("warn", "The trap", "Of the three forms, only the hard one changes your files."), **FULL),

    step("Lost and found", [
        beat("The branch is three commits back, but the reflog still has the lost id.", "The branch is three commits back, but the reflog still has the lost I D number.", ["log"], [], [("main", "3 back", "danger"), ("log", "HEAD@{1}", "violet")]),
        beat("Grace reads this line, and gives the commit the name rescue.", None, ["grace"], [("read", "req")], [("repo", "rescue", "mint")]),
        beat("A hard reset to rescue brings the three commits and the files back.", None, ["main", "work"], [("name", "back"), ("commit", "back", 700, "back"), ("add", "back", 1600, "back")],
             [("main", "3 commits", "mint"), ("tray", "cart again", "mint"), ("work", "cart again", "mint")], main=pages("10", "11", "12"), tray=IN, work=CART, log={"lines": 7}),
        beat("A line that she never staged and never committed does not come back.", None, ["work"], [], [("work", "test line gone", "danger"), ("log", "no line for it", "danger")]),
    ], ("tip", "Do this", "Give the lost commit a name first. This changes no file."), **LOST),

    step("Choose the undo", [
        beat("If a change has no commit, git restore takes it out of the working folder.", None, ["work"], [("add", "back", 0, "back")], [("work", "git restore", "sand")]),
        beat("If only Grace has the commit, a soft reset moves the name, and her work stays.", None, ["main"], [("name", "back")], [("main", "reset --soft", "sand"), ("tray", "still staged", "mint")], main=pages("10", "11")),
        beat("She repairs the cart, and makes a new commit with a new id.", "She repairs the cart, and makes a new commit with a new I D number.", ["repo"], [("edit", "req"), ("add", "write", 900), ("commit", "write", 1800)], [("main", "1a63c4c", "mint")], main=pages("10", "11", "13")),
        beat("If the team has the commit, git revert adds a new one that takes it back.", None, ["repo"], [("commit", "write")], [("repo", "git revert", "sand"), ("main", "one more", "mint")]),
    ], ("tip", "Do this", "Ask two questions: is it committed, and is it pushed?"), **FULL),

    step("When, dos and don’ts", [
        beat("Before a hard reset, git status shows the work that is not committed.", None, ["work"], [("edit", "req")], [("work", "look first", "sand")]),
        beat("The file .gitignore keeps the password out of the staging area.", "The file git ignore keeps the password out of the staging area.", ["tray"], [], [("tray", "no .env", "mint")]),
        beat("After a mistake, the reflog is the first place to look.", None, ["log"], [("read", "req")], [("log", "look here", "mint")]),
        beat("All this is on one laptop, so push the commits to a second place.", None, ["repo"], [], [("repo", "no backup", "danger")]),
    ], ("tip", "Do this", "Commit small steps. What you committed comes back."), **FULL),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. The working folder, the staging area and the repository stand in the upper row. "
           "Grace, the reflog and the branch main stand in the lower row.",
    "legend": [["a command of Grace", "req"], ["git add and git commit", "write"], ["Git brings back or moves a name", "back"]],
    "view": {"wide": [-290, -190, 580, 405], "phone": [-207, -154, 414, 334]},
    "slots": SLOTS,
    "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": "end", "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    OUT.write_text(json.dumps(STAGE, ensure_ascii=False, indent=1) + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if [w for w in n if not 6 <= w <= 16] else "")
