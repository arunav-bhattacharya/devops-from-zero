// the commands of this film with their colours, made from commands.txt by redo/tools/zshlines.py
Object.assign(KIT.LINES, {
 "$ kubectl rollout status deployment/bookshop": "<tspan fill=\"#3FD36B\">kubectl</tspan> rollout status deployment/bookshop",
 "$ kubectl exec deployment/bookshop \\": "<tspan fill=\"#3FD36B\">kubectl</tspan> exec deployment/bookshop \\",
 "    -- python pay.py": "    <tspan fill=\"#3CCFE0\">--</tspan> python <tspan fill=\"#D392F0\">pay.py</tspan>",
 "$ kubectl apply -f bookshop.yaml": "<tspan fill=\"#3FD36B\">kubectl</tspan> apply <tspan fill=\"#3CCFE0\">-f</tspan> <tspan fill=\"#D392F0\">bookshop.yaml</tspan>",
 "$ kubectl get replicasets -l app=bookshop": "<tspan fill=\"#3FD36B\">kubectl</tspan> get replicasets <tspan fill=\"#3CCFE0\">-l</tspan> app=bookshop",
 "$ kubectl rollout undo deployment/bookshop": "<tspan fill=\"#3FD36B\">kubectl</tspan> rollout undo deployment/bookshop",
 "$ kubectl rollout history deployment/bookshop": "<tspan fill=\"#3FD36B\">kubectl</tspan> rollout history deployment/bookshop",
 "$ kubectl get pods -l app=bookshop": "<tspan fill=\"#3FD36B\">kubectl</tspan> get pods <tspan fill=\"#3CCFE0\">-l</tspan> app=bookshop",
 "$ kubectl rollout status \\": "<tspan fill=\"#3FD36B\">kubectl</tspan> rollout status \\",
 "    deployment/bookshop --timeout=60s": "    deployment/bookshop <tspan fill=\"#3CCFE0\">--timeout=60s</tspan>",
 "$ kubectl logs bookshop-5558f66c4f-fctpk": "<tspan fill=\"#3FD36B\">kubectl</tspan> logs bookshop-5558f66c4f-fctpk"
});
