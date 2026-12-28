// the commands of this film with their colours, made from commands.txt by redo/tools/zshlines.py
Object.assign(KIT.LINES, {
 "$ kubectl get deployment bookshop": "<tspan fill=\"#3FD36B\">kubectl</tspan> get deployment bookshop",
 "$ diff two-files/bookshop-test.yaml \\": "<tspan fill=\"#3FD36B\">diff</tspan> <tspan fill=\"#D392F0\">two-files/bookshop-test.yaml</tspan> \\",
 "    two-files/bookshop-prod.yaml": "    <tspan fill=\"#D392F0\">two-files/bookshop-prod.yaml</tspan>",
 "$ helm template hole": "<tspan fill=\"#3FD36B\">helm</tspan> template hole",
 "$ helm template bookshop ./chart \\": "<tspan fill=\"#3FD36B\">helm</tspan> template bookshop <tspan fill=\"#D392F0\">./chart</tspan> \\",
 "    -f values-prod.yaml": "    <tspan fill=\"#3CCFE0\">-f</tspan> <tspan fill=\"#D392F0\">values-prod.yaml</tspan>",
 "$ helm install bookshop ./chart \\": "<tspan fill=\"#3FD36B\">helm</tspan> install bookshop <tspan fill=\"#D392F0\">./chart</tspan> \\",
 "$ helm get values bookshop": "<tspan fill=\"#3FD36B\">helm</tspan> get values bookshop",
 "$ helm upgrade bookshop ./chart \\": "<tspan fill=\"#3FD36B\">helm</tspan> upgrade bookshop <tspan fill=\"#D392F0\">./chart</tspan> \\",
 "    --set version=2.1": "    <tspan fill=\"#3CCFE0\">--set</tspan> version=2.1",
 "$ helm upgrade bookshop ./chart": "<tspan fill=\"#3FD36B\">helm</tspan> upgrade bookshop <tspan fill=\"#D392F0\">./chart</tspan>",
 "$ helm history bookshop": "<tspan fill=\"#3FD36B\">helm</tspan> history bookshop",
 "$ helm rollback bookshop 1": "<tspan fill=\"#3FD36B\">helm</tspan> rollback bookshop 1",
 "$ kubectl apply \\": "<tspan fill=\"#3FD36B\">kubectl</tspan> apply \\",
 "    -f chart/templates/bookshop.yaml": "    <tspan fill=\"#3CCFE0\">-f</tspan> <tspan fill=\"#D392F0\">chart/templates/bookshop.yaml</tspan>",
 "$ kubectl kustomize overlays/prod": "<tspan fill=\"#3FD36B\">kubectl</tspan> kustomize overlays/prod",
 "$ kubectl kustomize overlays/test": "<tspan fill=\"#3FD36B\">kubectl</tspan> kustomize overlays/test",
 "$ kubectl apply -k overlays/prod": "<tspan fill=\"#3FD36B\">kubectl</tspan> apply <tspan fill=\"#3CCFE0\">-k</tspan> overlays/prod"
});
