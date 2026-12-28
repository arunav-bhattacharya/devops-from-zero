#!/usr/bin/env python3
"""Look for five faults in the file of a dashboard: python3 check_page.py grafana/dashboards/campus.json

It reads only the file. It cannot say if a query is right, or if a person understands the page.
"""
import json
import re
import sys

if len(sys.argv) != 2:
    sys.exit("Use: python3 check_page.py grafana/dashboards/campus.json")
page = json.load(open(sys.argv[1]))
panels = []
for p in page["panels"]:
    panels += p.get("panels", []) if p["type"] == "row" else [p]
faults = 0


def fault(panel, words):
    global faults
    faults += 1
    print(f"{panel.get('title') or 'no title'}: {words}")


for p in panels:
    settings = p.get("fieldConfig", {})
    default = settings.get("defaults", {})
    own = [x["value"] for o in settings.get("overrides", []) for x in o["properties"] if x["id"] == "unit"]
    unit = default.get("unit", "none")
    if unit in ("none", "short") and not own and not default.get("mappings"):
        fault(p, "no unit")
    queries = p.get("targets", [])
    if len(queries) > 4:
        fault(p, f"{len(queries)} queries in one panel")
    text = " ".join(q.get("expr", "") for q in queries if not q.get("instant"))
    if re.search(r"\[\d+[smhd]\]", text):
        fault(p, "a fixed window in a graph, use [$__rate_interval]")
    if re.search(r'service="[a-z]', " ".join(q.get("expr", "") for q in queries)):
        fault(p, 'a fixed service, use service="$service"')
    limits = [s["value"] for s in default.get("thresholds", {}).get("steps", []) if s.get("value")]
    if unit == "percentunit" and limits and max(limits) > 1:
        fault(p, f"the limit {max(limits)} is {max(limits) * 100:g}%, so the colour never comes")

print(f"{len(panels)} panels, {faults} faults")
sys.exit(1 if faults else 0)
