"""Runs five examples and four rules of the DQL reference through the model of labs/ticketline-report and compares the results.
The rows, the queries and the results of the examples, and the rules, come from docs.dynatrace.com/latest/reference/dynatrace-query-language/ (27 December 2026).
    python3 redo/brief/runs/d62/official_examples.py"""
import pathlib, sys
from datetime import datetime, timedelta
sys.dont_write_bytecode = True
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[4] / "labs/ticketline-report"))
from ask import answer
NOW = datetime(2026, 11, 19, 12); R = lambda *rows: [{"timestamp": NOW - timedelta(minutes=5), **r} for r in rows]
EV = R(dict(event="search failed", prodId=5, qty=6, host="A"), dict(event="product found", prodId=3, qty=3, host="A"), dict(event="search failed", prodId=4, qty=7, host="B"), dict(event="search failed", prodId=2, qty=7, host="C"))
V = R(*[dict(value=v) for v in (2, 3, 7, 7, 1)]); C = R(*[dict(value=v, cat=c) for v, c in ((2, "a"), (3, "b"), (7, "a"), (7, "b"), (1, "b"))])
G = R(dict(value=2), dict(value=3, category="b"), dict(value=7, category="a"), dict(value=7, category="b"), dict(value=1))
T = [
 ("filter, example 1", 'fetch x | filter event == "search failed" | fields prodId', EV, [{"prodId": 5}, {"prodId": 4}, {"prodId": 2}]),
 ("summarize, example 1", "fetch x | summarize sum(value)", V, [{"sum(value)": 20}]),
 ("summarize, example 2 (by, without the alias)", "fetch x | summarize sum = sum(value), by: {cat}", C, [{"cat": "a", "sum": 9}, {"cat": "b", "sum": 11}]),
 ("summarize, example 3: no records in, one record out", "fetch x | filter value > 7 | summarize count(), sum(value)", V, [{"count()": 0, "sum(value)": None}]),
 ("summarize, example 4: a null group", "fetch x | summarize sum(value), by: {category} | sort category", G, [{"category": "a", "sum(value)": 7}, {"category": "b", "sum(value)": 10}, {"category": None, "sum(value)": 3}]),
 ("operators: != drops a missing field", 'fetch x | filter category != "a" | summarize n = count()', G, [{"n": 2}]),
 ("operators: long / long is a long", "fetch x | limit 1 | fields a = 10 / 4, b = 10.0 / 4", V, [{"a": 2, "b": 2.5}]),
 ("a field that no record has", 'fetch x | filter nobody == "a" | summarize n = count()', G, [{"n": 0}]),
 ("guide: from and to", "fetch x, from:now() - 24h, to:now() - 2h | summarize n = count()", V, [{"n": 0}])]
bad = 0
for name, q, rows, want in T:
    got = answer(q, rows, NOW)[0]; ok = got == want; bad += not ok; print("same     " if ok else "DIFFERENT", name, "" if ok else got)
print(f"{len(T) - bad} of {len(T)} the same")
