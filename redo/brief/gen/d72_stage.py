"""The lesson diagram of d72, "Run an AI app": the map of the page in eight steps, one for each part.

    python3 redo/brief/gen/d72_stage.py      writes redo/content/stage/d72.stage.json (only the object `stage`)

The map, the same places in each step. The chat helper is in the middle:
  lower left     the customer, who asks
  upper right    the AI model
  upper left     the page with the rules and the instruction. Tom stands behind it and changes it
  lower right    three gauges in one row: time, cost, quality
  below          the list with the test cases

The call centre and the vending machine of the film are not in the diagram. The numbers come from redo/brief/runs/d72.
"""
import json
import pathlib
from people import person

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d72.stage.json"
CUSTOMER = {"role": "user", "cut": "long", "hair": "#8A5A3A", "shirt": "#8A8D94", "wears": "jumper", "skin": "mid", "face": "right", "hold": "phone"}
CORE = ["cust", "helper", "model"]
TEXT = CORE + ["page", "tom"]
GAUGE = ["time", "cost", "qual"]
ALL = TEXT + GAUGE + ["cases"]
THINGS = {
    "helper": {"kind": "App", "at": [0, 0], "phone": [0, 0], "name": "Chat helper"},
    "cust": {"kind": "Person", "at": [0, -14], "phone": [0, -10], "name": "Customer", "opts": CUSTOMER},
    "model": {"kind": "Model", "at": [0, 14], "phone": [0, 10], "name": "AI model", "tag": "over"},
    "page": {"kind": "Docs", "at": [-10, 0], "phone": [-8, 0], "name": "Instruction", "tag": "over"},
    "tom": {"kind": "Person", "at": [-10, 9], "phone": [-8, 7], "name": "Tom", "tag": "over", "opts": person("Tom", face="left", hold="laptop")},
    "time": {"kind": "Gauge", "at": [11, 7], "phone": [7, 5], "name": "Time", "opts": {"value": .1}},
    "cost": {"kind": "Gauge", "at": [11, 0], "phone": [7, 0], "name": "Cost", "opts": {"value": .1}},
    "qual": {"kind": "Gauge", "at": [11, -7], "phone": [7, -5], "name": "Quality", "opts": {"value": .1}},
    "cases": {"kind": "Form", "at": [11, -14], "phone": [7, -11], "name": "Test cases", "opts": {"rows": [{}, {}, {}]}},
}
LINKS = {"ask": ["cust", "helper", "both"], "gen": ["helper", "model", "both"], "text": ["page", "helper"], "edit": ["tom", "page"], "meas": ["helper", "cost"], "judge": ["cases", "qual"]}
SLOTS = {
    "cust": {"wide": [-205, 26], "phone": [-128, 0]},
    "helper": {"wide": [0, -52], "phone": [0, -48]},
    "model": {"wide": [215, -158], "phone": [130, -140]},
    "page": {"wide": [-225, -92], "phone": [-120, -128]},
    "tom": {"wide": [0, -205], "phone": [-10, -178]},
    "row": {"wide": [225, 150], "phone": [126, 142]},
    "cases": {"wide": [-160, 218], "phone": [-120, 175]},
}


def beat(say, voice=None, mark=(), move=(), notes=(), **sets):
    return {"say": say, "voice": voice, "mark": list(mark), "move": [list(m) for m in move], "notes": [list(n) for n in notes], "set": sets}


def step(title, beats, rule, show, links):
    out = []
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": show, "links": {i: "hide" for i in LINKS if i not in links}, "beats": out, "callout": list(rule)}


ASK, ANS = ("ask", "msg"), ("ask", "back", 1700, "back")
GEN, GOT = ("gen", "msg", 700), ("gen", "back", 1300, "back")
LOW, HIGH = {"value": .15}, {"value": .95}
A3, A4 = ["ask", "gen"], ["ask", "gen", "text", "edit"]
STEPS = [
    step("An answer came, and nobody read it", [
        beat("A customer asks the chat helper how long she can send back a bag.", None, ["cust"], [ASK], [("cust", "a bag: how long?", "sand")]),
        beat("The helper gives the question to an AI model, and an answer comes back.", None, ["model"], [("gen", "msg"), GOT], [("model", "writes the answer", "violet")]),
        beat("The health check sees only the status code: 200, healthy.", "The health check sees only the status code: two hundred, healthy.", ["helper"], [], [("helper", "200 healthy", "mint")]),
        beat("But the answer says 30 days, and the shop has no such rule.", "But the answer says thirty days, and the shop has no such rule.", ["cust"], [("ask", "back", 0, "back")], [("cust", "30 days: invented", "danger")]),
    ], ("warn", "The trap", "A status code says that an answer came. It does not say what is in it."), CORE, A3),

    step("Each answer gets three gauges", [
        beat("Tom puts three gauges beside the helper, because one green light is not enough.", None, ["helper"], [("meas", "write")], [("row", "3 numbers", "violet")]),
        beat("The first one asks: how long did the customer wait?", None, ["time"], [("meas", "write")], [("row", "seconds", "sand")]),
        beat("The second one asks: how much text went in, and how much came out?", None, ["cost"], [("meas", "write")], [("row", "tokens in and out", "sand")]),
        beat("The third one asks if the answer was right. For this, Tom needs a list.", None, ["qual"], [], [("row", "right or wrong?", "sand")]),
    ], ("insight", "Key idea", "Ask about each answer: how fast, how expensive, how right?"), CORE + GAUGE, A3 + ["meas"]),

    step("The model adds one likely piece after the other", [
        beat("The model gets a text, and it gives each possible next piece a chance.", None, ["model"], [("gen", "msg")], [("model", "days: 61 percent", "violet")]),
        beat("One piece goes to the end of the text, and then it starts again.", None, ["model"], [("gen", "back", 0, "back"), ("gen", "msg", 1100)], [("model", "piece after piece", "violet")]),
        beat("Such a piece is a token, for example a word or one digit.", None, ["helper"], [("gen", "back", 0, "back")], [("helper", "I · do · not · know", "sand")]),
        beat("No step checks a fact. So a likely end, such as 30 days, can be false.", "No step checks a fact. So a likely end, such as thirty days, can be false.", ["model"], [("gen", "back", 0, "back")], [("model", "likely, not checked", "danger")]),
    ], ("insight", "Key idea", "A model writes what is likely. It does not know if it is true."), CORE, A3),

    step("One changed page, another helper", [
        beat("The helper sends the rules and the instruction with each question.", None, ["page"], [("text", "write"), GEN], [("page", "about 250 tokens", "sand")]),
        beat("The old instruction has the sentence: I do not know, please call us.", None, ["page"], [("text", "write")], [("page", "I do not know", "mint")]),
        beat("Tom writes a warmer one, and this sentence is gone.", None, ["tom"], [("edit", "write")], [("tom", "warm and complete", "sand"), ("page", "sentence is gone", "danger")]),
        beat("Now the helper names 14 days for a bag, but this rule is for shoes.", "Now the helper names fourteen days for a bag, but this rule is for shoes.", ["cust"], [("ask", "back", 0, "back")], [("cust", "14 days: for shoes", "danger")]),
    ], ("warn", "The trap", "No line of code is new, and the helper behaves in another way."), TEXT + GAUGE, A4),

    step("Long answers cost time and money", [
        beat("The old version writes 25 tokens for each answer, and usually needs 0.4 seconds.", "The old version writes twenty-five tokens for each answer, and usually needs less than half a second.",
             ["helper"], [("gen", "back", 0, "back"), ("meas", "write", 900)], [("row", "0.4 s, 25 tokens", "mint")], time=LOW, cost=LOW),
        beat("The new version writes 302 tokens, one after the other.", "The new version writes three hundred and two tokens, one after the other.", ["model"], [("gen", "back", 0, "back"), ("gen", "back", 500, "back"), ("gen", "back", 1000, "back")], [("model", "302 tokens", "danger")]),
        beat("So its last word comes after 4.6 seconds, and one time after 19.3.", "So its last word usually comes after more than four seconds, and one time after nineteen.", ["time"], [("meas", "write")], [("row", "4.6 s, slowest 19.3", "danger")], time=HIGH),
        beat("And 1,000 answers cost $1.72, and not $0.38.", "And one thousand answers cost one dollar seventy-two, and not thirty-eight cents.", ["cost"], [("meas", "write")], [("row", "$1.72 for 1,000", "danger")], cost=HIGH),
    ], ("insight", "Key idea", "The model makes one token after the other, so each one costs time and money."), CORE + GAUGE, A3 + ["meas"]),

    step("A list of questions gives the third number", [
        beat("Tom writes twenty questions, each one with the words of a right answer.", None, ["cases"], [], [("cases", "20 questions", "sand")]),
        beat("Eight of them have no answer in the rules. There, the helper must say so.", None, ["cases"], [("judge", "write")], [("cases", "8 with no rule", "violet")]),
        beat("The old version gets 15 of 20, and the new one gets 12.", "The old version gets fifteen of twenty, and the new one gets twelve.", ["qual"], [("judge", "write")], [("row", "15 of 20, then 12 of 20", "sand")], qual={"value": .7}),
        beat("The program compares only words, so Tom also reads some answers himself.", None, ["tom"], [], [("tom", "reads, right and wrong", "mint")]),
    ], ("tip", "Do this", "Put questions on the list that your app cannot answer."), CORE + ["tom"] + GAUGE + ["cases"], ["ask", "gen", "judge"]),

    step("The gate has three limits", [
        beat("Tom writes a limit for each gauge, a little wider than the old version.", None, ["tom"], [], [("row", "6 s, $0.5, 70 percent", "violet")], time=LOW, cost=LOW, qual=LOW),
        beat("The new version breaks all three, so the pipeline stops before the release.", None, ["cost"], [("meas", "write"), ("judge", "write")], [("row", "STOP, exit code 1", "danger")], time=HIGH, cost=HIGH, qual=HIGH),
        beat("Tom writes a third page: warm, short, and with the old hard sentence.", None, ["page"], [("edit", "write"), ("text", "write", 900)], [("page", "warm and short", "mint")]),
        beat("It gets 90 percent, and all three gauges are green. So it goes out.", "It gets ninety percent, and all three gauges are green. So it goes out.", ["qual"], [("meas", "write"), ("judge", "write")], [("row", "GO, 90 percent", "mint")], time=LOW, cost=LOW, qual=LOW),
    ], ("tip", "Do this", "Start the gate when the instruction or the model changes."), ALL, A4 + ["meas", "judge"]),

    step("When you need the three gauges", [
        beat("A helper for your own team needs only ten answers that you read.", None, ["tom"], [], [("tom", "reads 10 answers", "sand")]),
        beat("When customers believe the answers, use the three numbers and a gate.", None, ["cost"], [("meas", "write")], [("row", "3 numbers, 1 gate", "mint")]),
        beat("A wrong answer from the live shop becomes a new line on the list.", None, ["cases"], [("judge", "write")], [("cases", "one more case", "mint")]),
        beat("Now the customer hears: I do not know, please call us. And this is true.", None, ["cust"], [ASK, GEN, ANS], [("cust", "short and true", "mint")]),
    ], ("tip", "Do this", "Write five questions that your app must answer, and one that it cannot know."), ALL, A4 + ["meas", "judge"]),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. The chat helper is in the middle. The customer is at the lower left, and the AI model is at the upper right. "
           "The page with the instruction is at the upper left, and Tom stands behind it. Three gauges for time, cost and quality stand in a row at the lower right, and the list of test cases stands below them.",
    "legend": [["a question", "msg"], ["an answer", "back"], ["a text or a number", "write"]],
    "view": {"wide": [-300, -225, 620, 500], "phone": [-207, -200, 414, 425]},
    "slots": SLOTS, "things": THINGS,
    "links": {k: [a[0], a[1], {"heads": a[2] if len(a) > 2 else "end", "variant": "dashed"}] for k, a in LINKS.items()},
    "steps": STEPS,
}

if __name__ == "__main__":
    OUT.write_text(json.dumps(STAGE, ensure_ascii=False, indent=1) + "\n")
    for i, s in enumerate(STEPS):
        n = [len(b["say"].split()) for b in s["beats"]]
        print(i + 1, s["title"], n, sum(n), "WORDS" if [w for w in n if not 6 <= w <= 16] else "")
