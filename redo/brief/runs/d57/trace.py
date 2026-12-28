"""trace.py PORT [TRACE_ID]: prints the spans of the traces of the last hour from the API of Jaeger (/api/v3), sorted by time. Without an ID: all traces with a span of the service ticket."""
import json, sys, time, urllib.request, urllib.parse
P, ID = sys.argv[1], (sys.argv[2:] or [""])[0]; B = f"http://localhost:{P}/api/v3/traces"
iso = lambda t: time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime(t)); SVC = (sys.argv[3:] or ["ticket"])[0]
q = {"query.service_name": SVC, "query.start_time_min": iso(time.time() - 3600), "query.start_time_max": iso(time.time() + 5), "query.search_depth": "500"}
try: raw = urllib.request.urlopen(f"{B}/{ID}" if ID else f"{B}?{urllib.parse.urlencode(q)}").read().decode()
except Exception as e: sys.exit(str(e))
T = {}
for part in raw.replace("}{", "}\n{").split("\n"):
    if not part.strip(): continue
    d = json.loads(part)
    for rs in d.get("result", d)["resourceSpans"]:
        svc = next(a["value"]["stringValue"] for a in rs["resource"]["attributes"] if a["key"] == "service.name")
        for ss in rs["scopeSpans"]:
            for s in ss["spans"]: T.setdefault(s["traceId"], []).append((int(s["startTimeUnixNano"]), int(s["endTimeUnixNano"]), svc, s, ss["scope"].get("name", "").split(".")[-1]))
for t, spans in sorted(T.items(), key=lambda x: min(x[1])[0]):
    spans.sort(key=lambda s: s[:2]); z = spans[0][0]; print(f"\ntrace {t}  {len(spans)} spans  {len({s[2] for s in spans})} services  {(max(s[1] for s in spans) - z) / 1e6:.1f} ms")
    if len(sys.argv) > 4: continue
    for a, b, svc, s, sc in spans:
        print(f"  +{(a - z) / 1e6:8.1f} ms  {(b - a) / 1e6:8.1f} ms  {svc:8} {s['name']:26} {str(s['kind']).replace('SPAN_KIND_', ''):8} id {s['spanId']} parent {s.get('parentSpanId') or '-':16} {(s.get('status') or {}).get('code', '')}")
        if ID: print("      " + ", ".join(f"{x['key']}={list(x['value'].values())[0]}" for x in s.get("attributes", [])))
