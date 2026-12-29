"""The stage of lesson d03, "The shell and the file system": the map of the page in six steps, one for each part.

    python3 redo/brief/gen/d03_stage.py      writes redo/content/stage/d03.stage.json (only the object `stage`); then run d03.py

The film tells the story (videos/story/d03/STORYBOARD.md). The stage shows where each part runs and what moves between the parts.
The clerk, the slip and the shredder belong to the film only.

The map, the same places in each step:
  left           Jack at his laptop, with the terminal
  middle         the shell on the server. When it makes a list of names, the list stands there on a clipboard
  right          the program that the shell starts: rm, ls or echo. In step 3 the sign of the working directory, at the end of step 5 the folder trash
  below          the folders of /srv/bookshop: logs at the left, and app, config and photos at the right. A grey cabinet is deleted
"""
import json
import pathlib

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d03.stage.json"

JACK = {"role": "engineer", "cut": "short", "hair": "#D0B17A", "shirt": "#A9744F", "wears": "hoodie", "skin": "light", "face": "right", "hold": "laptop"}
POST = ["post", "pl", "pd", "p1", "p2"]
BASE = POST + ["jack", "logs", "rest"]

THINGS = {
    "post": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "Shell on the server", "opts": {"on": "api"}},
    "pl": {"kind": "LinkPoint", "at": [0, -2], "phone": [0, 0]},
    "pd": {"kind": "LinkPoint", "at": [2, 0], "phone": [0, 0]},
    "p1": {"kind": "LinkPoint", "at": [1, 0], "phone": [1, 0]},
    "p2": {"kind": "LinkPoint", "at": [0, -1], "phone": [0, -1]},
    "jack": {"kind": "Person", "at": [-13, -2], "phone": [-10, 0], "name": "Jack, terminal", "opts": JACK},
    "rm": {"kind": "Bin", "at": [2, 13], "phone": [0, 10], "name": "Program rm"},
    "echo": {"kind": "Mic", "at": [2, 13], "phone": [0, 10], "name": "Program echo"},
    "ls": {"kind": "Lens", "at": [2, 13], "phone": [0, 10], "name": "Program ls"},
    "tool": {"kind": "Tool", "at": [2, 13], "phone": [0, 10], "name": "logrotate"},
    "place": {"kind": "Signpost", "at": [2, 13], "phone": [0, 10], "name": "Working directory", "opts": {"arms": [{"dir": "V", "on": True}, {"dir": "-U"}]}},
    "trash": {"kind": "Cabinet", "at": [2, 13], "phone": [0, 10], "name": "Folder trash"},
    "logs": {"kind": "Cabinet", "at": [1, -11], "phone": [1, -10], "name": "logs"},
    "rest": {"kind": "Cabinet", "at": [11, -1], "phone": [10, -1], "name": "app, config, photos"},
}
LINKS = {
    "jack": ["jack", "pl", "both"], "prog": ["pd", "rm"], "say": ["pd", "echo", "both"], "list": ["pd", "ls", "both"], "tool": ["pd", "tool"],
    "place": ["place", "pd"], "trash": ["pd", "trash"], "logs": ["p1", "logs", "both"], "rest": ["p2", "rest", "both"],
}
SLOTS = {   # a note stands under the name of its thing
    "jack": {"wide": [-210, 20], "phone": [-140, 27]},
    "post": {"wide": [0, 101], "phone": [0, 101]},
    "logs": {"wide": [-140, 204], "phone": [-126, 196]},
    "rest": {"wide": [140, 204], "phone": [126, 196]},
    "prog": {"wide": [210, 20], "phone": [140, 27]},
}


def beat(say, voice=None, mark=(), move=(), notes=(), dim=(), **sets):
    """sets: the state of a thing from this beat on. A link is solid in the beat that uses it, and dashed in the others."""
    b = {"say": say}
    if voice:
        b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes], dim=list(dim))
    b["set"] = {k: v for k, v in sets.items() if k in THINGS}
    b["off"] = sets.get("off", [])
    return b


def step(title, show, links, beats, rule, **sets):
    out = []
    for b in beats:
        used, off = {m[0] for m in b["move"]}, b.pop("off")
        b["links"] = {i: "hide" if i in off else "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": show, "set": dict(sets), "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


LIST = lambda *names, bad=False: {"on": "plan", "rows": [{"label": n, **({"mark": "bad" if bad else "ok"})} for n in names]}
SHELL = {"on": "api"}
STEPS = [
    step("One space too much", BASE + ["rm"], ["jack", "prog", "logs", "rest"], [
        beat("Jack sends one line from his terminal to the shell on the server.", None,
             ["jack"], [("jack", "req")], [("jack", "one space too much", "danger")]),
        beat("The shell makes a list of names from the star, and gives it to rm.", "The shell makes a list of names from the star, and gives it to the R M command.",
             ["post"], [("prog", "msg", 900)], [("post", "a list of 5 names", "danger")], post=LIST("logs", "app", bad=True)),
        beat("The program rm deletes each folder on the list, and it prints nothing.", "The program R M deletes each folder on the list, and it prints nothing.",
             ["rm"], [], [("logs", "deleted", "danger"), ("rest", "deleted", "danger")], ("logs", "rest"), off=["logs", "rest"]),
    ], ("warn", "The trap", "A wrong line and a correct line look the same: no output."), post=SHELL),

    step("How the shell reads a line", BASE + ["ls"], ["jack", "list", "logs", "rest"], [
        beat("The terminal is only a window, and it sends the line to the shell.", None,
             ["jack"], [("jack", "req")], [("jack", "ls logs", "violet")]),
        beat("The shell cuts the line at each space into a command and its arguments.", None,
             ["post"], [], [("post", "command and argument", "violet")], post=LIST("ls", "logs")),
        beat("The shell starts the program ls, and gives it the argument logs.", "The shell starts the program L S, and gives it the argument logs.",
             ["ls"], [("list", "msg")], [("prog", "gets: logs", "sand")]),
        beat("The program reads the folder, and the names go back to the terminal.", None,
             ["logs", "jack"], [("logs", "back", 0, "back"), ("jack", "back", 1200, "back")], [("jack", "4 names", "mint")]),
    ], ("insight", "Key idea", "The shell cuts at the spaces. It does not know what you mean."), post=SHELL),

    step("Where you are", BASE + ["place"], ["jack", "place", "logs", "rest"], [
        beat("The shell always stands in one folder, the working directory.", None,
             ["place"], [("place", "mine")], [("post", "/srv/bookshop", "violet")]),
        beat("A short path begins there, so the word logs finds the folder.", None,
             ["logs"], [("logs", "msg")], [("logs", "found", "mint")]),
        beat("Jack goes to the top folder, and now the same short path finds nothing.", None,
             ["place"], [("jack", "req"), ("place", "mine", 900)], [("post", "now at the top: /", "violet"), ("logs", "not found from here", "danger")], ("logs",), off=["logs"]),
        beat("A full path begins with a slash, so it is correct from each folder.", None,
             ["logs"], [("logs", "msg")], [("logs", "/srv/bookshop/logs", "mint")]),
    ], ("tip", "Do this", "Type `pwd` before a command that changes files."), post=SHELL),

    step("The star", BASE + ["rm"], ["jack", "prog", "logs", "rest"], [
        beat("Jack writes a star after the word old, and sends the line.", None,
             ["jack"], [("jack", "req")], [("jack", "logs/old*", "violet")]),
        beat("The shell looks into the folder logs, before it starts a program.", None,
             ["logs"], [("logs", "back", 0, "back")], [("logs", "2 of 4 names fit", "sand")], logs={"open": 1}),
        beat("It writes these two names into the line, in place of the star.", None,
             ["post"], [], [("post", "a list of 2 names", "mint")], post=LIST("old-09", "old-10")),
        beat("So rm gets two names, and it never sees a star.", "So R M gets two names, and it never sees a star.",
             ["rm"], [("prog", "msg")], [("prog", "gets 2 names", "mint")]),
    ], ("insight", "Key idea", "The shell makes the list, not the program. Hidden files are not on it."), post=SHELL),

    step("Look, then delete", BASE + ["echo", "rm", "trash"], ["jack", "say", "logs", "rest"], [
        beat("With echo in front, the shell makes the same list, but starts echo.", None,
             ["post"], [("jack", "req"), ("say", "msg", 900)], [("post", "a list of 2 names", "mint")], post=LIST("old-09", "old-10")),
        beat("The list goes back to the terminal, and Jack reads it.", None,
             ["jack"], [("say", "back", 0, "back"), ("jack", "back", 1200, "back")], [("jack", "2 names, both old", "mint")]),
        beat("Now he takes echo away, and rm deletes only the two old folders.", "Now he takes echo away, and R M deletes only the two old folders.",
             ["rm"], [("jack", "req"), ("prog", "msg", 900)], [("logs", "2 old folders gone", "mint"), ("rest", "still there", "mint")]),
        beat("When he is not sure, he moves a folder to trash and deletes it later.", None,
             ["trash"], [("logs", "back", 0, "back"), ("trash", "heavy", 1200)], [("logs", "1 folder moved", "sand")]),
    ], ("tip", "Do this", "Put `echo` in front, read the names, and then take it away."), post=SHELL),

    step("Dos and don’ts", BASE + ["tool"], ["jack", "tool", "logs", "rest"], [
        beat("For one file, Jack types its full name, and needs no star.", None,
             ["jack"], [("jack", "req")], [("jack", "one full name", "mint")], ("tool",), off=["tool"]),
        beat("For many files, he puts letters before the star and reads the list.", None,
             ["post"], [("jack", "back", 0, "back")], [("post", "look with echo", "mint")], ("tool",), off=["tool"]),
        beat("Old logs come back each month, so a tool deletes them by a rule.", None,
             ["tool"], [], [("logs", "old logs go by a rule", "mint"), ("rest", "still there", "mint")]),
    ], ("tip", "Do this", "Read the names first, and then delete."), post=SHELL),
]
for i, s in enumerate(STEPS):
    s["part"] = i
# one place in step 5: first echo stands there, then rm, then the folder trash
s = STEPS[4]
s["show"] = [t for t in s["show"] if t not in ("rm", "trash")]
s["beats"][2].update(remove=["echo"], add=["rm"], links={"jack": "solid", "say": "hide", "prog": "solid", "logs": "dashed", "rest": "dashed"})
s["beats"][3].update(remove=["rm"], add=["trash"], links={"jack": "dashed", "say": "hide", "prog": "hide", "trash": "solid", "logs": "solid", "rest": "dashed"})

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. Jack and his terminal are at the left. The shell on the server is in the middle, and the program "
           "that it starts is at the right. Below are the folders of the bookshop: logs, and app, config and photos.",
    "legend": [["your line", "req"], ["the names", "back"], ["the list", "msg"], ["your place", "mine"]],
    "view": {"wide": [-275, -136, 550, 360], "phone": [-207, -150, 414, 368]},
    "slots": SLOTS,
    "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": a[2] if len(a) > 2 else "end", "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    OUT.write_text(json.dumps(STAGE, ensure_ascii=False, indent=1) + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if any(not 6 <= w <= 16 for w in n) else "")
