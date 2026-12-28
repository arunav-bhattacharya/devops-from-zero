"""series.py FILE.csv NAME: from the csv of k6, the time of the answers against the second in which the guest came. One line for each 5 seconds: the guests who came in this second (half a second before to half a second after), middle value, slowest one (seconds)"""
import csv, statistics, sys
rows = [(int(r["timestamp"]), float(r["metric_value"]) / 1000) for r in csv.DictReader(open(sys.argv[1])) if r["metric_name"] == "http_req_duration"]
came = sorted((t - d, d) for t, d in rows); t0 = came[0][0]; b = {}
for t, d in came:
    s = round((t - t0) / 5) * 5
    if abs(t - t0 - s) <= .5: b.setdefault(s, []).append(d)
print(sys.argv[2], "requests", len(rows))
for k, v in sorted(b.items()): print(f"  at {k:2d} s: {len(v):4d} guests, middle {statistics.median(v):6.2f} s, slowest {max(v):6.2f} s")
