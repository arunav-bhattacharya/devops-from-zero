"""The lesson diagram of d48, "From test to production with GitOps": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d48_stage.py      writes redo/content/stage/d48.stage.json (only the object `stage`)

The map is a square, the same places in each step:
  top            the files in Git: a sheet with two lines, the image of the test and the image of production
  top left       Grace with her laptop
  top right      Argo CD (from step 5 on)
  left, right    the server of the test shop and the server of production, with their copies
  bottom         the registry

A copy has the colour of its content: purple = the image of Monday, orange = the one of Wednesday, green = 1.4.3. The theatre of the film is not in the diagram.
The digests come from redo/brief/runs/d48/film.log.
"""
import json
import pathlib
from d48_values import V
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d48.stage.json"
A, B, N = V["A4"], V["B4"], V["N4"]
THINGS = {
    "files": {"kind": "CommandPost", "at": [0, 0], "phone": [0, 0], "name": "Files in Git", "opts": {"on": "plan", "rows": [{}, {}]}},
    "grace": {"kind": "Person", "at": [-11, 0], "phone": [-10, 0], "name": "Grace", "opts": person("Grace", hold="laptop")},
    "argo": {"kind": "CommandPost", "at": [0, 11], "phone": [0, 10], "name": "Argo CD", "opts": {"on": "api"}},
    "test": {"kind": "ClusterNode", "at": [0, -11], "phone": [0, -10], "name": "Test"},
    "prod": {"kind": "ClusterNode", "at": [11, 0], "phone": [10, 0], "name": "Production"},
    "reg": {"kind": "Cabinet", "at": [11, -11], "phone": [10, -10], "name": "Registry", "opts": {"mat": "purple"}},
}
LINKS = {"write": ["grace", "files"], "read": ["argo", "files", "both"], "ptest": ["files", "test"], "pprod": ["files", "prod"], "gtest": ["reg", "test", "both"], "gprod": ["reg", "prod", "both"]}
SLOTS = {
    "grace": {"wide": [-154, 24], "phone": [-140, 27]},
    "files": {"wide": [0, 62], "phone": [0, 62]},
    "argo": {"wide": [154, -8], "phone": [140, -10]},
    "test": {"wide": [-172, 136], "phone": [-140, 142]},
    "prod": {"wide": [178, 136], "phone": [140, 142]},
    "reg": {"wide": [0, 206], "phone": [0, 192]},
}
P, O, G = "purple", "orange", "green"


def node(*pods): return {"pods": list(pods), "kubelet": True}


def plan(t, p): return {"rows": [{"label": "test: " + t} if t else {}, {"label": "prod: " + p} if p else {}]}


def beat(say, voice=None, mark=(), move=(), notes=(), **state):
    b = {"say": say}
    if voice: b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes]); b["set"] = state
    return b


def step(title, beats, rule, argo=False, **state):
    show = ["files", "grace", "test", "prod", "reg"] + (["argo"] if argo else [])
    links = [k for k in LINKS if argo or k != "read"]; out = []
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": show, "set": state, "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


STEPS = [
    step("Both places say 1.4.2", [
        beat("On Monday, the image 1.4.2 goes from the registry into the test.", "On Monday, the image one point four point two goes from the registry into the test.",
             ["test"], [("gtest", "mine")], [("test", "Voucher counted", "mint")], test=node(P)),
        beat("On Wednesday, a colleague pushes a second image with the same name.", None,
             ["reg"], [], [("reg", "1.4.2, again", "danger")]),
        beat("On Thursday, production gets the image that has this name now.", None,
             ["prod"], [("pprod", "msg"), ("gprod", "mine", 700)], [("prod", "Full price paid", "danger")], prod=node(O, O, O)),
        beat("In the files, both places have the same name, so nobody sees it.", None,
             ["files"], [], [("files", "same name", "sand")]),
    ], ("warn", "The trap", "Equal names do not mean equal programs."), files=plan("1.4.2", "1.4.2"), test=node(), prod=node()),

    step("A number from the content", [
        beat("Grace asks each server for the number of its image.", None,
             ["test", "prod"], [("write", "req")], [("grace", "which content?", "sand")]),
        beat(f"The number in the test begins with {A}.", "The number in the test begins with other characters than the one in production.",
             ["test"], [("ptest", "back", 0, "back")], [("test", f"{A}...", "violet")]),
        beat(f"In production, it begins with {B}, so the content is different.", "So the content in production is different.",
             ["prod"], [("pprod", "back", 0, "back")], [("prod", f"{B}...", "danger")]),
        beat("A computer calculates this number from the content: it is the digest.", None,
             ["reg"], [], [("reg", "a digest for each image", "mint")]),
    ], ("insight", "Key idea", "A person chooses a tag. The content makes the digest."), files=plan("1.4.2", "1.4.2"), test=node(P), prod=node(O, O, O)),

    step("Why the test stayed good", [
        beat("The server of the test keeps the image from Monday.", None,
             ["test"], [], [("test", "has 1.4.2 already", "sand")]),
        beat("When a copy starts there again, it does not ask the registry.", None,
             ["test"], [], [("test", "no question", "sand")]),
        beat("The server of production never had 1.4.2, so it asks on Thursday.", "The server of production never had this version, so it asks on Thursday.",
             ["prod", "reg"], [("gprod", "req", 0, "back")], [("prod", "1.4.2?", "violet")]),
        beat("At this moment, the name belongs to the image from Wednesday.", None,
             ["reg", "prod"], [("gprod", "mine")], [("reg", f"1.4.2 is {B}", "danger")], prod=node(O, O, O)),
    ], ("warn", "The trap", "Two servers ask for one name on different days, and get different programs."), files=plan("1.4.2", "1.4.2"), test=node(P), prod=node()),

    step("The digest goes into the files", [
        beat("Grace takes the digest that runs in the test.", None,
             ["test"], [("ptest", "back", 0, "back")], [("test", f"{A}, tested", "mint")]),
        beat("She writes it into the files, in place of the tag.", None,
             ["files"], [("write", "mine")], [("files", "digest, no tag", "violet")], files=plan(A, A)),
        beat("The server of production asks the registry for exactly this content.", None,
             ["prod", "reg"], [("pprod", "msg"), ("gprod", "req", 700, "back")], [("reg", f"{A} is still here", "mint")]),
        beat("Now both places run the tested image, and the voucher counts.", None,
             ["test", "prod"], [("gprod", "mine")], [("prod", "Voucher counted", "mint")], prod=node(P, P, P)),
    ], ("insight", "Key idea", "Build one time, and use this image in each place."), files=plan("1.4.2", "1.4.2"), test=node(P), prod=node(O, O, O)),

    step("Argo CD follows both folders", [
        beat("Grace applies one file: a pattern, and a list with test and prod.", None,
             ["grace"], [("write", "mine")], [("grace", "ApplicationSet", "violet")]),
        beat("Argo CD makes one Application for each word in the list.", "Argo C D makes one Application for each word in the list.",
             ["argo"], [], [("argo", "2 Applications", "mint")]),
        beat("It reads the folder of each place in Git.", None,
             ["files"], [("read", "mine", 0, "back")], [("files", "two folders", "sand")]),
        beat("Each place gets its own plan, and nobody can forget one.", None,
             ["test", "prod"], [("ptest", "msg"), ("pprod", "msg")], [("argo", "both Synced", "mint")]),
    ], ("insight", "Key idea", "A new place is one more word and one more folder."), argo=True, files=plan(A, A), test=node(P), prod=node(P, P, P)),

    step("Version 1.4.3 goes to the test first", [
        beat("Grace builds 1.4.3 one time and pushes it to the registry.", "Grace builds one point four point three one time and pushes it to the registry.",
             ["reg"], [], [("reg", f"1.4.3 is {N}", "mint")]),
        beat("She writes the new digest into the folder of the test.", None,
             ["files"], [("write", "mine")], [("files", "only the test", "violet")], files=plan(N, A)),
        beat("Argo CD brings it into the test, and production does not change.", "Argo C D brings it into the test, and production does not change.",
             ["test"], [("ptest", "msg"), ("gtest", "mine", 700)], [("prod", "no change", "sand")], test=node(G)),
        beat("The smoke test orders one book there with a voucher.", None,
             ["test"], [], [("test", "Voucher counted", "mint")]),
    ], ("tip", "Do this", "Order one book after each new version."), argo=True, files=plan(A, A), test=node(P), prod=node(P, P, P)),

    step("One line for production", [
        beat("Grace asks to write the same digest into the folder of production.", None,
             ["grace"], [("write", "mine")], [("grace", "pull request", "violet")]),
        beat("Sam compares it with the number in the test, and says yes.", None,
             ["test", "files"], [("ptest", "back", 0, "back")], [("files", "Sam: yes", "mint")], files=plan(N, N)),
        beat("Argo CD changes the three copies of production, one after the other.", "Argo C D changes the three copies of production, one after the other.",
             ["prod"], [("pprod", "msg"), ("gprod", "mine", 700)], [("prod", "same image", "mint")], prod=node(G, G, G)),
        beat("But the smoke test pays the full price: a setting is missing there.", None,
             ["prod"], [], [("prod", "no VOUCHERS", "danger")]),
    ], ("warn", "The trap", "The same image with other settings can give a different result."), argo=True, files=plan(N, A), test=node(G), prod=node(P, P, P)),

    step("Back, and then both together", [
        beat("A revert writes the old number into the line again.", None,
             ["files"], [("write", "mine")], [("files", "git revert", "violet")], files=plan(N, A)),
        beat("Production has its old copies back, and the voucher counts.", None,
             ["prod"], [("pprod", "msg")], [("prod", "Voucher counted", "mint")], prod=node(P, P, P)),
        beat("The next pull request has the digest and the missing setting.", None,
             ["files"], [("write", "mine")], [("files", "digest and setting", "violet")], files=plan(N, N)),
        beat("Now both places have the same image and the same names of settings.", None,
             ["test", "prod"], [("pprod", "msg"), ("gprod", "mine", 700)], [("test", "1.4.3", "mint"), ("prod", "Voucher counted", "mint")], prod=node(G, G, G)),
    ], ("next", "Your turn", "Ask two places of your app for the image ID. Are the numbers equal?"), argo=True, files=plan(N, N), test=node(G), prod=node(G, G, G)),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. The files in Git are in the middle at the top, with Grace at the left and Argo CD at the right. Below are two servers: "
           "the test shop at the left, and production at the right. The registry with the images is at the bottom.",
    "legend": [["a question", "req"], ["files or an image", "mine"], ["an order", "msg"], ["an answer", "back"]],
    "view": {"wide": [-275, -146, 550, 404], "phone": [-222, -150, 444, 404]},
    "slots": SLOTS, "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": a[2] if len(a) > 2 else "end", "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    OUT.write_text(json.dumps(STAGE, ensure_ascii=False, indent=1) + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if any(not 6 <= w <= 16 for w in n) else "")
