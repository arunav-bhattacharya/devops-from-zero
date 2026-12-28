#!/usr/bin/env python3
"""Writes the three dashboards of labs/campus/grafana/dashboards. Run: python3 redo/brief/runs/d53/boards.py
campus.json is the good one, campus-old.json has 44 lines in one graph, windows.json compares two windows on seven days."""
import json, pathlib
OUT = pathlib.Path(__file__).resolve().parents[4] / "labs/campus/grafana/dashboards"
DS = {"type": "prometheus", "uid": "prometheus"}
R = 'campus_responses_total{service="$service"'
SEC = 'campus_response_seconds_bucket{service="$service"}'


def err(w, by=""):
    all_ = f'sum{by}(rate({R}}}[{w}]))'
    return f'(sum{by}(rate({R}, code=~"5.."}}[{w}])) or 0 * {all_}) / {all_}'


def target(expr, legend="", ref="A", instant=False, **k):
    return {"refId": ref, "datasource": DS, "expr": expr, "legendFormat": legend, "instant": instant, "range": not instant, **k}


def limits(*steps, mode="absolute"):
    return {"mode": mode, "steps": [{"color": c, "value": v} for c, v in steps]}


PLAIN = limits(("text", None))
ERR = limits(("green", None), ("orange", 0.01), ("red", 0.05))
n = 0


def panel(type_, title, pos, targets, unit, steps=PLAIN, options=None, custom=None, text="", mappings=(), decimals=None, color="thresholds", overrides=(), **k):
    global n
    n += 1
    d = {"unit": unit, "thresholds": steps, "mappings": list(mappings), "color": {"mode": color}, "custom": custom or {}}
    if decimals is not None: d["decimals"] = decimals
    return {"id": n, "type": type_, "title": title, "description": text, "datasource": DS, "gridPos": dict(zip("xywh", pos)), "targets": targets,
            "fieldConfig": {"defaults": d, "overrides": list(overrides)}, "options": options or {}, **k}


def stat(title, x, expr, unit, text, steps=PLAIN, bg="none", **k):
    return panel("stat", title, (x, 0, 6, 5), [target(expr, instant=True)], unit, steps, text=text,
                 options={"colorMode": bg, "graphMode": "none", "textMode": "value", "justifyMode": "center", "reduceOptions": {"calcs": ["lastNotNull"], "fields": "", "values": False}}, **k)


def graph(title, pos, targets, unit, text, steps=PLAIN, line="off", **k):
    return panel("timeseries", title, pos, targets, unit, steps, text=text, color=k.pop("color", "palette-classic"),
                 options={"legend": {"showLegend": k.pop("legend", True), "displayMode": "list", "placement": "bottom", "calcs": []}, "tooltip": {"mode": "multi", "sort": "desc"}},
                 custom={"lineWidth": 2, "fillOpacity": 8, "showPoints": "never", "thresholdsStyle": {"mode": line}, "axisSoftMin": 0, **k.pop("custom", {})}, **k)


def board(uid, title, panels, time="now-30m", refresh="15s", variables=(), text=""):
    return {"uid": uid, "title": title, "description": text, "tags": ["campus"], "timezone": "browser", "editable": True, "graphTooltip": 1, "schemaVersion": 42,
            "time": {"from": time, "to": "now"}, "refresh": refresh, "templating": {"list": list(variables)}, "annotations": {"list": []}, "links": [], "panels": panels}


def write(name, b): (OUT / name).write_text(json.dumps(b, indent=2) + "\n")


I = "$__rate_interval"
SERVICE = {"name": "service", "label": "Service", "type": "query", "datasource": DS, "query": {"query": "label_values(campus_responses_total, service)", "refId": "service"},
           "refresh": 2, "sort": 1, "multi": False, "includeAll": False, "current": {"text": "courses", "value": "courses"}, "options": [], "hide": 0}
RED = [{"matcher": {"id": "byRegexp", "options": "/^5/"}, "properties": [{"id": "color", "value": {"mode": "fixed", "fixedColor": "red"}}]}]
P95 = f"histogram_quantile(0.95, sum by (le) (rate({SEC}[%s])))"
row = {"id": 90, "type": "row", "title": "Where? One line for each path", "collapsed": True, "gridPos": {"x": 0, "y": 14, "w": 24, "h": 1}, "panels": []}
top = [stat("Errors", 0, err("1m"), "percentunit", "The share of requests that failed in the last minute. Orange from 1%, red from 5%.", ERR, "background", decimals=1),
       stat("Requests", 6, f"sum(rate({R}}}[1m]))", "reqps", "All requests in the last minute.", decimals=1),
       stat("Time (95 of 100)", 12, P95 % "1m", "s", "95 of 100 requests are faster than this.", decimals=0),
       stat("Does it answer?", 18, 'min(up{service="$service"})', "none", "Can Prometheus read the page /metrics of the service?", limits(("red", None), ("green", 1)), "value",
            mappings=[{"type": "value", "options": {"0": {"text": "no", "index": 0}, "1": {"text": "yes", "index": 1}}}])]
mid = [graph("Errors since when?", (0, 5, 8, 9), [target(err(I), "errors")], "percentunit", "The same share as a line. The dashed line is the limit of 5%.", limits(("transparent", None), ("red", 0.05)), "dashed", color="palette-classic", legend=False,
             custom={"axisSoftMax": 1}, overrides=[{"matcher": {"id": "byName", "options": "errors"}, "properties": [{"id": "color", "value": {"mode": "fixed", "fixedColor": "red"}}]}]),
       graph("Requests, by code", (8, 5, 8, 9), [target(f"sum by (code) (rate({R}}}[{I}]))", "{{code}}")], "reqps", "200 is a good answer, 503 is a failed one.", overrides=RED),
       graph("Time (95 of 100)", (16, 5, 8, 9), [target(P95 % I, "95 of 100")], "s", "95 of 100 requests are faster than this.", legend=False)]
row["panels"] = [panel("table", "Paths, in the last minute", (0, 15, 24, 7),
                       [target(err("1m", " by (path) "), ref="A", instant=True, format="table"), target(f"sum by (path) (rate({R}}}[1m]))", ref="B", instant=True, format="table")], "none",
                       options={"showHeader": True, "cellHeight": "md", "sortBy": [{"displayName": "Errors", "desc": True}]}, text="Which pages fail, and which ones are good?",
                       transformations=[{"id": "merge", "options": {}}, {"id": "organize", "options": {"excludeByName": {"Time": True}, "indexByName": {"path": 0, "Value #A": 1, "Value #B": 2}, "renameByName": {"path": "Path", "Value #A": "Errors", "Value #B": "Requests"}}}],
                       overrides=[{"matcher": {"id": "byName", "options": "Errors"}, "properties": [{"id": "unit", "value": "percentunit"}, {"id": "decimals", "value": 1}, {"id": "thresholds", "value": ERR}, {"id": "custom.cellOptions", "value": {"type": "color-background", "mode": "basic"}}]},
                                  {"matcher": {"id": "byName", "options": "Requests"}, "properties": [{"id": "unit", "value": "reqps"}, {"id": "decimals", "value": 1}]}])]
write("campus.json", board("campus", "Campus", top + mid + [row], variables=[SERVICE], text="Is it broken? Since when? Where?"))

# the old one: each query came in for a good reason
C = 'campus_responses_total{service="courses"'
old = [("sum by (service, path, code) (rate(campus_responses_total[1m]))", "{{path}} {{code}}"),
       (f'sum(rate({C}, code=~"5.."}}[1m])) / sum(rate({C}}}[1m]))', "value"),
       (f"sum(rate({C}}}[1m]))", "value"),
       ("histogram_quantile(0.95, sum by (le, service, path) (rate(campus_response_seconds_bucket[1m])))", "p95 {{path}}"),
       ("histogram_quantile(0.5, sum by (le, service, path) (rate(campus_response_seconds_bucket[1m])))", "p50 {{path}}"),
       ("up", "up {{instance}}"),
       ("rate(process_cpu_seconds_total[1m])", "cpu {{instance}}"),
       ('sum by (service) (rate(python_gc_collections_total{service!=""}[1m]))', "gc {{service}}"),
       ('sum(rate(campus_responses_total{service="library"}[1m]))', "req lib"),
       ('sum(rate(campus_responses_total{service="homework"}[1m]))', "req hw")]
n = 0
write("campus-old.json", board("campus-old", "Campus (old)", [
    graph("Campus", (0, 0, 24, 18), [target(q, l, ref=chr(65 + i)) for i, (q, l) in enumerate(old)], "none", "", custom={"lineWidth": 1, "fillOpacity": 0, "lineInterpolation": "linear"},
          overrides=[{"matcher": {"id": "byRegexp", "options": "/.*/"}, "properties": [{"id": "color", "value": {"mode": "fixed", "fixedColor": "blue"}}]}])]))

W = 'week_responses_total'
share = lambda w: f'sum(rate({W}{{code="503"}}[{w}])) / sum(rate({W}[{w}]))'
n = 0
write("windows.json", board("windows", "Seven days, two windows", [
    graph("Window [1m]", (0, 0, 24, 9), [target(share("1m"), "errors")], "percentunit", "Between two points, nobody looks.", legend=False, maxDataPoints=1000, custom={"axisSoftMax": .5}),
    graph("Window [$$__rate_interval]".replace("$$", "$"), (0, 9, 24, 9), [target(share(I), "errors")], "percentunit", "The window is as long as the way to the next point.", legend=False, maxDataPoints=1000, custom={"axisSoftMax": .5})],
    time="now-7d", refresh="", text="The numbers are invented: python3 make_week.py"))

# the page for the task of the lab: four faults
n = 0
write("practice.json", board("practice", "Practice", [
    panel("stat", "Errors", (0, 0, 8, 6), [target(err("1m"), instant=True)], "percentunit", limits(("green", None), ("red", 80)), decimals=1,
          options={"colorMode": "background", "graphMode": "none", "textMode": "value", "justifyMode": "center", "reduceOptions": {"calcs": ["lastNotNull"], "fields": "", "values": False}}),
    stat("Time (95 of 100)", 8, P95 % "1m", "none", ""),
    stat("Requests", 16, 'sum(rate(campus_responses_total{service="courses"}[1m]))', "reqps", "", decimals=1),
    graph("Errors since when?", (0, 6, 24, 9), [target(err("1m"), "errors")], "percentunit", "", limits(("transparent", None), ("red", 0.05)), "dashed", legend=False)], variables=[SERVICE]))
b = json.loads((OUT / "practice.json").read_text())
b["panels"][1]["gridPos"].update(w=8, h=6); b["panels"][2]["gridPos"].update(w=8, h=6)
write("practice.json", b)
