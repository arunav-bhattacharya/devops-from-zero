"""Reads `crictl stats -o json` and prints the memory of each container of the lab."""
import json, sys
for s in json.load(sys.stdin)["stats"]:
    l = s["attributes"]["labels"]; ns = l["io.kubernetes.pod.namespace"]
    if ns in ("rowboat", "bare", "envoy", "linkerd", "istio-system") and "memory" in s:
        print(f"{ns:13} {l['io.kubernetes.pod.name'][:36]:37} {l['io.kubernetes.container.name']:16} {int(s['memory']['workingSetBytes']['value']) / 1e6:.1f} MB")
