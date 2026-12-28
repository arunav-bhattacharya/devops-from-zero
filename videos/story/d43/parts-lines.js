// the commands of this film with their colours, made from commands.txt by redo/tools/zshlines.py
Object.assign(KIT.LINES, {
 "$ kubectl get pods -l app=bookshop": "<tspan fill=\"#3FD36B\">kubectl</tspan> get pods <tspan fill=\"#3CCFE0\">-l</tspan> app=bookshop",
 "$ kubectl describe pod \\": "<tspan fill=\"#3FD36B\">kubectl</tspan> describe pod \\",
 "    bookshop-548b65cccb-56nxt": "    bookshop-548b65cccb-56nxt",
 "$ kubectl logs --previous \\": "<tspan fill=\"#3FD36B\">kubectl</tspan> logs <tspan fill=\"#3CCFE0\">--previous</tspan> \\",
 "$ kubectl exec bookshop-69d854cff5-j79bm \\": "<tspan fill=\"#3FD36B\">kubectl</tspan> exec bookshop-69d854cff5-j79bm \\",
 "    -- python close.py": "    <tspan fill=\"#3CCFE0\">--</tspan> python <tspan fill=\"#D392F0\">close.py</tspan>",
 "$ kubectl exec bookshop-69d854cff5-zhdjv \\": "<tspan fill=\"#3FD36B\">kubectl</tspan> exec bookshop-69d854cff5-zhdjv \\",
 "    -- python stuck.py": "    <tspan fill=\"#3CCFE0\">--</tspan> python <tspan fill=\"#D392F0\">stuck.py</tspan>",
 "$ kubectl get pods -l app=bookshop-slow": "<tspan fill=\"#3FD36B\">kubectl</tspan> get pods <tspan fill=\"#3CCFE0\">-l</tspan> app=bookshop-slow",
 "    bookshop-59fb884ddb-qch9k": "    bookshop-59fb884ddb-qch9k",
 "$ kubectl exec crowd -- python crowd.py 45": "<tspan fill=\"#3FD36B\">kubectl</tspan> exec crowd <tspan fill=\"#3CCFE0\">--</tspan> python <tspan fill=\"#D392F0\">crowd.py</tspan> 45",
 "$ kubectl exec crowd -- python crowd.py 150": "<tspan fill=\"#3FD36B\">kubectl</tspan> exec crowd <tspan fill=\"#3CCFE0\">--</tspan> python <tspan fill=\"#D392F0\">crowd.py</tspan> 150",
 "$ kubectl top pods -l app=bookshop": "<tspan fill=\"#3FD36B\">kubectl</tspan> top pods <tspan fill=\"#3CCFE0\">-l</tspan> app=bookshop",
 "$ kubectl apply -f bookshop.yaml": "<tspan fill=\"#3FD36B\">kubectl</tspan> apply <tspan fill=\"#3CCFE0\">-f</tspan> <tspan fill=\"#D392F0\">bookshop.yaml</tspan>",
 "$ kubectl apply -f bookshop-hpa.yaml": "<tspan fill=\"#3FD36B\">kubectl</tspan> apply <tspan fill=\"#3CCFE0\">-f</tspan> <tspan fill=\"#D392F0\">bookshop-hpa.yaml</tspan>",
 "$ kubectl get hpa -w": "<tspan fill=\"#3FD36B\">kubectl</tspan> get hpa <tspan fill=\"#3CCFE0\">-w</tspan>",
 "$ kubectl patch hpa bookshop \\": "<tspan fill=\"#3FD36B\">kubectl</tspan> patch hpa bookshop \\",
 "    -p '{\"spec\":{\"minReplicas\":6}}'": "    <tspan fill=\"#3CCFE0\">-p</tspan> <tspan fill=\"#E9CF5E\">'{\"spec\":{\"minReplicas\":6}}'</tspan>",
 "$ kubectl drain web-1 --ignore-daemonsets": "<tspan fill=\"#3FD36B\">kubectl</tspan> drain web-1 <tspan fill=\"#3CCFE0\">--ignore-daemonsets</tspan>",
 "$ kubectl apply -f bookshop-pdb.yaml": "<tspan fill=\"#3FD36B\">kubectl</tspan> apply <tspan fill=\"#3CCFE0\">-f</tspan> <tspan fill=\"#D392F0\">bookshop-pdb.yaml</tspan>"
});
