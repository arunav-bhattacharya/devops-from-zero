"""The lesson diagram of d57, "Follow one request with OpenTelemetry": the map of the page in seven steps, one for each part.

    python3 redo/brief/gen/d57_stage.py      writes redo/content/stage/d57.stage.json (only the object `stage`)

The map, the same places in each step. The ticket service is in the middle:
  lower left     Ivo, who buys
  lower right    the three services price, seat and payment, in one row
  upper right    the store
  upper left     the Collector, and Jaeger behind it

Only the way of the spans of the ticket service is drawn. The three others send their spans to the Collector too (step 4 says it).
The parcel of the film is not in the diagram. The numbers come from redo/brief/runs/d57.
"""
import json
import pathlib

OUT = pathlib.Path(__file__).resolve().parents[2] / "content/stage/d57.stage.json"
IVO = {"role": "engineer", "cut": "short", "hair": "#1F1B1A", "shirt": "#5E6168", "wears": "jumper", "skin": "light", "face": "right", "hold": "phone"}
ALL = ["ivo", "ticket", "price", "seat", "pay", "store", "coll", "jaeger"]
SHOP = ["ivo", "ticket", "price", "seat", "pay", "store"]
LINK = ["buy", "ask", "write", "spans", "show"]

THINGS = {
    "ticket": {"kind": "Container", "at": [0, 0], "phone": [0, 0], "name": "ticket", "opts": {"mat": "blue"}},
    "ivo": {"kind": "Person", "at": [0, -15], "phone": [0, -10], "name": "Ivo", "opts": IVO},
    "price": {"kind": "Container", "at": [11, 7], "phone": [8, 6], "name": "price", "opts": {"mat": "orange"}},
    "seat": {"kind": "Container", "at": [11, 0], "phone": [8, 0], "name": "seat", "opts": {"mat": "orange"}},
    "pay": {"kind": "Container", "at": [11, -7], "phone": [8, -6], "name": "payment", "opts": {"mat": "orange"}},
    "store": {"kind": "Cylinder", "at": [0, 12], "phone": [0, 8], "name": "the store", "tag": "over", "opts": {"rx": 30, "h": 30, "icon": "database"}},
    "coll": {"kind": "Funnel", "at": [-10, 0], "phone": [-8, 0], "name": "Collector", "tag": "over"},
    "jaeger": {"kind": "Lens", "at": [-10, 9], "phone": [-9, 7], "name": "Jaeger", "tag": "over"},
}
LINKS = {"buy": ["ivo", "ticket", "both"], "ask": ["ticket", "seat", "both"], "write": ["ticket", "store", "both"], "spans": ["ticket", "coll"], "show": ["coll", "jaeger"]}
SLOTS = {
    "ivo": {"wide": [-210, 34], "phone": [-128, 14]},
    "ticket": {"wide": [0, -52], "phone": [0, -48]},
    "row": {"wide": [225, 150], "phone": [165, 140]},
    "store": {"wide": [190, -140], "phone": [120, -128]},
    "coll": {"wide": [-225, -92], "phone": [-120, -128]},
    "jaeger": {"wide": [0, -190], "phone": [-20, -172]},
}
BUY, ASK, ANS, WR, WR2, OUT1, OUT2 = ("buy", "msg"), ("ask", "msg", 700), ("ask", "back", 1700, "back"), ("write", "msg", 500), ("write", "back", 1600, "back"), ("spans", "write"), ("show", "write", 1000)


def beat(say, voice=None, mark=(), move=(), notes=(), add=(), **sets):
    b = {"say": say}
    if voice:
        b["voice"] = voice
    b.update(mark=list(mark), move=[list(m) for m in move], notes=[list(n) for n in notes], add=list(add))
    b["set"] = sets
    return b


def step(title, beats, rule, show, links):
    out = []
    for b in beats:
        used = {m[0] for m in b["move"]}
        b["links"] = {i: "solid" if i in used else "dashed" for i in links}
        out.append({k: v for k, v in b.items() if v})
    return {"title": title, "show": show, "links": {i: "hide" for i in LINK if i not in links}, "beats": out, "callout": list(rule)}


CALLS, SEND = ["buy", "ask", "write"], ["spans", "show"]
STEPS = [
    step("Eight seconds and no owner", [
        beat("Ivo buys a ticket, and the order goes to the ticket service.", None, ["ticket"], [BUY], [("ivo", "order 4902", "violet")]),
        beat("The ticket service asks for the price, the seat and the payment, and all are fast.", None,
             ["ticket", "seat"], [("ask", "msg"), ("ask", "back", 1200, "back")], [("row", "46 ms for all three", "mint")]),
        beat("Then it writes the order to the store, and the store is fast too.", None, ["store"], [("write", "msg")], [("store", "under 1 microsecond", "mint")]),
        beat("But Ivo waits eight seconds, and no part has a number for this wait.", None, ["ivo"], [], [("ivo", "8 seconds", "danger")]),
    ], ("warn", "The trap", "Each part starts its clock only when its own work begins."), SHOP, CALLS),

    step("One number for one request", [
        beat("The order comes in, and the ticket service gives it a random number.", None, ["ticket"], [BUY], [("ticket", "trace ID 5f62...", "violet")]),
        beat("Each step of the work is a span, with a start and a length.", None, ["ticket"], [], [("ticket", "span: 7.9 s", "violet")]),
        beat("One call makes two spans: one here, and one in the other service.", None, ["ticket", "seat"], [("ask", "msg")], [("ticket", "call: 7.1 ms", "sand"), ("row", "work: 1.2 ms", "sand")]),
        beat("All eight spans have the same number, so together they are one trace.", None, ["ticket", "seat"], [], [("ticket", "5 spans: 5f62...", "violet"), ("row", "3 spans: 5f62...", "violet")]),
    ], ("insight", "Key idea", "A trace is all spans with the same trace ID."), SHOP, CALLS),

    step("The number travels", [
        beat("The other services do not know the number of this order.", None, ["seat"], [], [("row", "which order?", "sand")]),
        beat("So the ticket service writes it into a header of each call.", None, ["ticket"], [("ask", "msg")], [("ticket", "traceparent: 5f62...", "violet")]),
        beat("The payment service reads the header and uses the same number.", None, ["pay"], [], [("row", "5f62... here too", "mint")]),
        beat("Without the header, it makes a new number, and the trace breaks.", None, ["pay"], [("ask", "msg")], [("ticket", "no header", "danger"), ("row", "a new trace", "danger")]),
    ], ("insight", "Key idea", "The number goes with the call. The services do not ask each other."), SHOP, CALLS),

    step("Trace a program without a change", [
        beat("Max puts one word in front of the start command of each service.", None, ["ticket"], [], [("ticket", "one word more", "violet")]),
        beat("Now the ticket service sends its spans to the Collector.", None, ["coll"], [OUT1], [("coll", "gets all spans", "violet")]),
        beat("The three others send their spans there too, on ways that are not drawn.", None, ["seat"], [], [("row", "spans go there too", "sand")]),
        beat("The Collector takes personal data out, and Jaeger shows the trace.", None, ["coll", "jaeger"], [("show", "write")], [("coll", "no IP address", "mint"), ("jaeger", "8 spans, 37 ms", "mint")]),
    ], ("tip", "Do this", "Take personal data out at one place, in the Collector."), ALL, ["buy", "ask", "write", "spans", "show"]),

    step("Find the slow part", [
        beat("Max plays the order again, and Jaeger shows one long bar at the end.", None, ["jaeger"], [("spans", "write"), OUT2], [("jaeger", "SET: 7.8 s", "danger")]),
        beat("The bar belongs to the ticket service, because this service measured it.", None, ["ticket"], [], [("ticket", "it waits", "danger"), ("store", "it is fast", "mint")]),
        beat("All orders share four connections to the store, and the clean-up job holds all four.", None, ["ticket"], [], [("ticket", "4 of 4 taken", "danger")]),
        beat("With one worker for the clean-up, three connections stay free.", None, ["ticket"], [WR, WR2], [("ticket", "1 of 4 taken", "mint"), ("jaeger", "SET: 2.5 ms", "mint")]),
    ], ("insight", "Key idea", "The long bar belongs to the service that waits."), ALL, ["buy", "ask", "write", "spans", "show"]),

    step("Keep the right traces", [
        beat("A shop with many orders makes many spans, and all of them cost space.", None, ["coll"], [OUT1], [("coll", "102 orders", "sand")]),
        beat("The Collector waits until a trace is complete, and then it decides.", None, ["coll"], [], [("coll", "waits 30 s", "violet")]),
        beat("It keeps each slow order and each order with an error.", None, ["jaeger"], [("show", "write")], [("jaeger", "slow: 1, error: 1", "mint")]),
        beat("Of one hundred good orders, it keeps only eight in this test.", None, ["jaeger"], [("show", "write")], [("jaeger", "good: 8 of 100", "sand")]),
    ], ("warn", "The trap", "A choice at the start does not know which order gets slow."), ALL, ["buy", "ask", "write", "spans", "show"]),

    step("When you need it", [
        beat("With one program and one database, a log line with the time is enough.", None, ["ticket", "store"], [("write", "msg")], [("ticket", "a log line is enough", "sand")]),
        beat("With four services, only a trace shows all calls in one picture.", None, ["jaeger"], [("spans", "write"), OUT2], [("jaeger", "where is the time?", "mint")]),
        beat("The trace shows the place, and the log of this service tells the reason.", None, ["ticket"], [], [("ticket", "log: why?", "mint")]),
        beat("Now Ivo has his ticket at once, although the clean-up runs.", None, ["ivo"], [BUY, ("buy", "back", 1300, "back")], [("ivo", "seat 3C, 83 ms", "mint")]),
    ], ("tip", "Do this", "Add the times of all parts, and compare the sum with the wait."), ALL, ["buy", "ask", "write", "spans", "show"]),
]
for i, s in enumerate(STEPS):
    s["part"] = i

STAGE = {
    "alt": "The map of the lesson, on an isometric floor. The ticket service is in the middle. Ivo is at the lower left. The services price, seat and payment stand in a row at the lower right, "
           "and the store is at the upper right. The Collector is at the upper left, and Jaeger is behind it.",
    "legend": [["a call", "msg"], ["an answer", "back"], ["spans", "write"]],
    "view": {"wide": [-285, -210, 620, 412], "phone": [-175, -195, 414, 385]},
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
