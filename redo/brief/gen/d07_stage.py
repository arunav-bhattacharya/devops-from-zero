"""The lesson diagram of d07, "Scripts that you can trust": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d07_stage.py      writes redo/content/stage/d07.stage.json (only the object `stage`); then run d07.py

The map is a square on one point, the same places in each step:
  left     who starts the script: cron, or Zoe at her laptop
  top      the script backup.sh
  right    the export tool of the shop; from part 6 on, the second server, archive
  bottom   the folder with the backup; in part 8 the test database
  middle   the paper of the step: the log, the crontab, the settings, the exit codes, the list of keys, the checks

The recipe belongs to the film only. All numbers come from redo/brief/runs/d07. The shape of the code: d06_stage.py.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d07.stage.json"
THINGS = {
    "cron": {"kind": "Stopwatch", "at": [-7, -7], "phone": [-6, -6], "name": "cron", "opts": {"value": 0.17}},
    "zoe": {"kind": "Person", "at": [-7, -7], "phone": [-6, -6], "name": "Zoe", "opts": person("Zoe", hold="laptop")},
    "script": {"kind": "App", "at": [-7, 7], "phone": [-6, 6], "name": "backup.sh", "tag": "over"},
    "tool": {"kind": "Tool", "at": [7, 7], "phone": [6, 6], "name": "shop-export"},
    "archive": {"kind": "Server", "at": [7, 7], "phone": [6, 6], "name": "archive", "opts": {"units": 2}},
    "file": {"kind": "Docs", "at": [7, -7], "phone": [6, -6], "name": "Backup folder"},
    "test": {"kind": "Cylinder", "at": [7, -7], "phone": [6, -6], "name": "Test database", "tag": "over"},
    "paper": {"kind": "Form", "at": [0, 0], "phone": [0, 0], "name": "Log file", "tag": "over", "opts": {"rows": [{}, {}, {}]}},
}
LINKS = {"night": ["cron", "script"], "hand": ["zoe", "script"], "call": ["script", "tool"], "write": ["tool", "file"],
         "sign": ["script", "archive"], "ask": ["zoe", "archive"], "copy": ["file", "archive"], "back": ["archive", "test"], "count": ["zoe", "test"]}
SLOTS = {
    "left": {"wide": [-196, 86], "phone": [-150, 92]},
    "top": {"wide": [0, -160], "phone": [0, -150]},
    "right": {"wide": [196, 78], "phone": [158, 80]},
    "file": {"wide": [0, 178], "phone": [0, 164]},
    "mid": {"wide": [0, 62], "phone": [-14, 56]},
}


def beat(say, voice=None, mark=(), move=(), notes=(), dim=(), off=(), add=(), remove=(), **sets):
    return {"say": say, "voice": voice, "mark": list(mark), "move": [list(m) for m in move], "notes": [list(n) for n in notes],
            "dim": list(dim), "add": list(add), "remove": list(remove), "set": sets, "off": list(off)}


def step(title, show, links, beats, rule, **sets):
    out = []
    for b in beats:
        used, off = {m[0] for m in b["move"]}, b.pop("off")
        b["links"] = {i: "hide" if i in off else "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": show, "set": sets, "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


def rows(*r):
    return {"rows": [{"label": x.strip("!+"), **({"mark": "bad"} if x.endswith("!") else {"mark": "ok"} if x.endswith("+") else {})} for x in r]}


STEPS = [
    step("The log says done, and the folder is empty", ["cron", "script", "tool", "file", "paper"], ["night", "call", "write"], [
        beat("At night, cron starts the script for the backup.", None,
             ["cron"], [("night", "mine")], [("left", "each night at 02:00", "sand")]),
        beat("The script does not find its export tool, and it goes on.", None,
             ["tool"], [("call", "msg")], [("right", "command not found", "danger")]),
        beat("So no file comes into the folder, for eleven nights.", None,
             ["file"], [], [("file", "empty", "danger")], off=["write"]),
        beat("But the last line of the script writes backup done into the log.", None,
             ["paper"], [], [("mid", "11 times", "danger")], off=["write"], paper=rows("done!", "done!", "done!")),
    ], ("warn", "The trap", "The message and the result are two different things.")),

    step("cron starts the job, and it does not look at the result", ["cron", "script", "tool", "paper"], ["night"], [
        beat("The crontab has one line for each job: a time, a command, a log.", None,
             ["paper"], [], [("mid", "0 2 * * *", "sand")]),
        beat("At two in the morning, cron starts the command with a small shell.", None,
             ["cron"], [("night", "mine")], [("left", "/bin/sh", "sand"), ("top", "starts in /home/zoe", "sand")]),
        beat("The log of cron shows this start, and not the end of the work.", None,
             ["cron"], [], [("left", "started: yes", "mint"), ("top", "worked: nobody knows", "danger")]),
    ], ("insight", "Key idea", "A job that started is not yet a job that worked."), paper={"name": "Crontab", **rows("time", "command", "log")}),

    step("The one who starts gives the settings", ["zoe", "script", "tool", "paper"], ["hand", "night", "call"], [
        beat("Zoe starts the script, and it gets a list with ten folders.", None,
             ["zoe"], [("hand", "mine"), ("call", "mine", 1200)], [("left", "PATH: 10 folders", "mint"), ("right", "found", "mint")], off=["night"], paper=rows("company+", "system+", "system+")),
        beat("cron gives nine folders, and the folder of the company is not there.", None,
             ["cron"], [("night", "mine"), ("call", "msg", 1200)], [("left", "PATH: 9 folders", "danger"), ("right", "not found", "danger")], off=["hand"], add=["cron"], remove=["zoe"], paper=rows("company!", "system+", "system+")),
        beat("With env -i, Zoe gives only two folders, and she sees the error at once.", "With env minus i, Zoe gives only two folders, and she sees the error at once.",
             ["zoe"], [("hand", "mine"), ("call", "msg", 1200)], [("left", "env -i: 2 folders", "violet")], off=["night"], add=["zoe"], remove=["cron"]),
    ], ("tip", "Do this", "Start each night job one time with env -i."), paper={"name": "Settings", **rows("company", "system", "system")}),

    step("One line at the top changes the end", ["zoe", "script", "tool", "file", "paper"], ["hand", "call", "write"], [
        beat("The tool is not found, and this line has the exit code 127.", "The tool is not found, and this line has the exit code one hundred and twenty-seven.",
             ["tool"], [("hand", "mine"), ("call", "msg", 1200)], [("right", "code 127", "danger")], off=["write"], paper=rows("cd: 0+", "export!", "echo")),
        beat("Without strict mode, the last line still runs, and its code is 0.", "Without strict mode, the last line still runs, and its code is zero.",
             ["paper"], [], [("top", "code 0: a false good", "danger"), ("mid", "says done", "danger")], off=["write"], paper=rows("cd: 0+", "export!", "echo: 0+")),
        beat("With strict mode, the script stops at the first error.", None,
             ["script"], [("hand", "mine"), ("call", "msg", 1200)], [("top", "code 127: stopped", "mint"), ("mid", "no done", "mint")], off=["write"], paper=rows("cd: 0+", "export!", "")),
    ], ("insight", "Key idea", "Without strict mode, only the last line gives the code."), paper={"name": "Exit codes", **rows("cd", "export", "echo")}, file={"name": "Backup folder"}),

    step("New file, test, and then the old name", ["cron", "script", "tool", "file", "paper"], ["night", "call", "write"], [
        beat("The script has its own PATH now, so it finds the tool at night too.", None,
             ["script"], [("night", "mine"), ("call", "mine", 1200)], [("top", "its own PATH", "mint"), ("right", "found", "mint")]),
        beat("The tool writes a new file, and the old one stays beside it.", None,
             ["file"], [("write", "mine")], [("file", "shop.new and shop.dump", "sand")]),
        beat("After the test, the new file gets the name of the old one.", None,
             ["file"], [], [("file", "shop.dump, 212434 bytes", "mint")]),
        beat("If a night goes wrong, the reason goes into the log.", None,
             ["paper"], [], [("mid", "2>&1", "violet")], paper=rows("done+", "reason!", "done+")),
    ], ("tip", "Do this", "Do not delete the old file before the new one is good."), paper={"name": "Log file", **rows("", "", "")}),

    step("A signature proves who sent a text", ["zoe", "archive", "paper"], ["ask"], [
        beat("Zoe has the private part of a key, and the archive has the public part.", None,
             ["zoe"], [], [("left", "private part", "violet"), ("right", "public part", "violet")], paper=rows("I am Zoe", "")),
        beat("The private part calculates a signature from the text I am Zoe.", None,
             ["paper"], [], [("left", "makes the signature", "mint")], paper=rows("I am Zoe", "signature+")),
        beat("The archive checks the text and the signature, and they fit.", None,
             ["archive"], [("ask", "mine")], [("right", "they fit", "mint")]),
        beat("One letter of the text changes, and the same signature does not fit.", None,
             ["archive"], [("ask", "msg")], [("mid", "one letter", "danger"), ("right", "they do not fit", "danger")], paper=rows("I am Zoa!", "signature")),
    ], ("insight", "Key idea", "The public part checks a signature, but it cannot make one."), paper={"name": "Text", **rows("", "")}),

    step("One key, one server, one job", ["zoe", "script", "archive", "file", "paper"], ["sign", "copy"], [
        beat("Zoe puts the public part of the key on the list of the archive.", None,
             ["paper"], [], [("left", "ssh-copy-id", "violet"), ("mid", "public part", "violet"), ("right", "a second server", "sand")], off=["copy"]),
        beat("The script signs a new text with the private part, and the archive checks it.", None,
             ["archive"], [("sign", "req")], [("top", "private part", "violet"), ("right", "the key is on the list", "mint")], off=["copy"]),
        beat("Then the file goes to the archive, and nobody types a password.", None,
             ["file"], [("copy", "mine")], [("file", "shop.dump", "mint"), ("right", "shop.dump, a copy", "mint")]),
        beat("The limit in the list permits files only, so this key gives no shell.", None,
             ["paper"], [("sign", "msg")], [("top", "asks for a shell", "danger"), ("right", "sftp only", "mint"), ("mid", "the limit", "mint")], paper=rows("limit+", "key", "")),
    ], ("warn", "The limit", "This key can still change the copies on the archive."), paper={"name": "Permitted keys", **rows("", "key", "")}),

    step("Only a restore proves the backup", ["zoe", "script", "archive", "test", "paper"], ["sign", "back", "count"], [
        beat("Zoe takes the copy back and makes a test database from it.", None,
             ["test"], [("back", "mine")], [("file", "from the copy", "sand")], off=["sign"]),
        beat("She counts 4,120 orders, the same number as in the shop.", "She counts four thousand one hundred and twenty orders, the same number as in the shop.",
             ["zoe"], [("count", "req")], [("left", "SELECT count(*)", "violet"), ("file", "4120 orders", "mint")], off=["sign"], paper=rows("code 0+", "size+", "4120+")),
        beat("Each night, the script sends a new copy, and now the word done is true.", None,
             ["script"], [("sign", "mine")], [("top", "backup done", "mint"), ("right", "a new copy", "mint")]),
    ], ("tip", "Do this", "Restore one backup, and count the rows."), paper={"name": "Proof", **rows("code 0", "size", "count")}),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. At the left stands who starts the script: cron with a clock, or Zoe with her laptop. The script is at the top. "
           "The export tool or the second server is at the right, and the folder with the backup is at the bottom. In the middle stands one paper: a log, a timetable, settings, exit codes or keys.",
    "legend": [["a step that works", "mine"], ["an error or a refusal", "msg"], ["a question", "req"]],
    "view": {"wide": [-269, -180, 550, 382], "phone": [-212, -170, 436, 358]},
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
