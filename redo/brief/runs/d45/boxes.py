"""Runs each box of the page in its order, then the task with its solution and the drill, in a cluster of its own. boxes.sh starts it."""
import json, pathlib, re, subprocess, sys, time
ROOT = pathlib.Path(sys.argv[1]); W = pathlib.Path(sys.argv[2]); L = json.loads((ROOT / "redo/content/lessons/d45.json").read_text())
def back(o): return re.sub(r"/Users/\w+", "~", re.sub(r"dfz-d45-", "", o.replace("dfz-d45-shop", "bookshop")).replace("/private" + str(W), "<this folder>").replace(str(W), "<this folder>"))
def run(c):
    print("$ " + c, flush=True); r = subprocess.run(["bash", "-c", c], cwd=W, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
    print(back(r.stdout).rstrip() + (f"\n[exit {r.returncode}]" if r.returncode else ""), flush=True); return r.stdout
def edit(f, a, b, n=1):
    p = W / f; t = p.read_text(); assert t.count(a) >= 1, (f, a); p.write_text(t.replace(a, b, n)); print(f"(the reader changes {f}: {a!r} becomes {b!r})", flush=True)
BEFORE = {(1, 8): lambda: time.sleep(20), (5, 8): lambda: time.sleep(20), (2, 2): lambda: edit("two-files/bookshop-test.yaml", "periodSeconds: 2", "periodSeconds: 5"), (3, 2): lambda: edit("hole/values.yaml", "6", "1"),
    (3, 3): lambda: edit("hole/templates/one.yaml", "}}\n", "}}\nmemory: {{ .Values.memory }}\n"), (3, 4): lambda: edit("hole/values.yaml", "\n", "\nmemory: 256Mi\n"), (6, 4): lambda: edit("values-prod.yaml", "2.0", "2.1"),
    (7, 7): lambda: edit("overlays/test/kustomization.yaml", "  - ../../base\n", "  - ../../base\nimages:\n  - name: bookshop\n    newTag: \"2.1\"\n")}      # box, line: what the box tells the reader to do before this line
for i, s in enumerate(L["sections"], 1):
    print(f"\n## box {i}: {s['try']['title']}", flush=True)
    for n, c in enumerate(s["try"]["code"]["src"].split("\n")): BEFORE.get((i, n), lambda: 0)(); run(c)
    if i == 2: edit("two-files/bookshop-test.yaml", "periodSeconds: 5", "periodSeconds: 2")
print("\n## the task", flush=True); run(L["lab"]["run"]); g = W / "gifts"; (g / "templates").mkdir(parents=True)
(g / "Chart.yaml").write_text("apiVersion: v2\nname: gifts\nversion: 1.0.0\n")
t = (W / "task/gifts-test.yaml").read_text()
for a, b in (("replicas: 1", "replicas: {{ .Values.copies }}"), ("128Mi", "{{ .Values.memory }}"), ("Gifts for tests", "{{ .Values.text }}"), ('"off"', '"{{ .Values.wrap }}"'), ("bookshop:2.0", "bookshop:{{ .Values.version }}")): assert t.count(a) == 1, a; t = t.replace(a, b)
(g / "templates/gifts.yaml").write_text(t); (g / "values.yaml").write_text('copies: 1\nmemory: 128Mi\ntext: Gifts for tests\nwrap: "off"\nversion: "2.0"\n'); v = W / "gifts-prod-values.yaml"
v.write_text('copies: 4\nmemory: 256Mi\ntext: Gifts for the summer\nwrap: on\nversion: "2.0"\n'); CMP = "helm template gifts ./gifts -f gifts-prod-values.yaml | diff - task/gifts-prod.yaml"; run(CMP); edit("gifts-prod-values.yaml", "wrap: on", 'wrap: "on"'); run(CMP); run("helm template gifts ./gifts | diff - task/gifts-test.yaml")
R = "kubectl rollout status deployment/gifts --timeout=90s"; G = "kubectl get deployment gifts -o wide"
run("helm install gifts ./gifts -f gifts-prod-values.yaml"); run(R); edit("gifts-prod-values.yaml", "2.0", "2.1"); run("helm upgrade gifts ./gifts -f gifts-prod-values.yaml"); run(R); run(G); run("helm rollback gifts 1"); run(R); run(G); run("helm history gifts")
print("\n## the drill", flush=True); m = W / "mail-chart"; (m / "templates").mkdir(parents=True); (m / "Chart.yaml").write_text("apiVersion: v2\nname: mail\nversion: 1.0.0\n"); (m / "templates/one.yaml").write_text("image: mail:{{ .Values.version }}\n"); (W / "mail-prod.yaml").write_text('version: "3.5"\n'); run("helm template mail ./mail-chart -f mail-prod.yaml")
run("kind delete cluster --name bookshop"); print("end")
