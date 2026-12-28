// the commands of this film with their colours, made from commands.txt by redo/tools/zshlines.py
Object.assign(KIT.LINES, {
 "$ kubectl get pods": "<tspan fill=\"#3FD36B\">kubectl</tspan> get pods",
 "$ kubectl exec deployment/bookshop \\": "<tspan fill=\"#3FD36B\">kubectl</tspan> exec deployment/bookshop \\",
 "    -- python book.py": "    <tspan fill=\"#3CCFE0\">--</tspan> python <tspan fill=\"#D392F0\">book.py</tspan>",
 "$ kubectl logs deployment/bookshop --tail=2": "<tspan fill=\"#3FD36B\">kubectl</tspan> logs deployment/bookshop <tspan fill=\"#3CCFE0\">--tail=2</tspan>",
 "$ kubectl get pods -l app=prices -o wide": "<tspan fill=\"#3FD36B\">kubectl</tspan> get pods <tspan fill=\"#3CCFE0\">-l</tspan> app=prices <tspan fill=\"#3CCFE0\">-o</tspan> wide",
 "$ kubectl apply -f prices-service.yaml": "<tspan fill=\"#3FD36B\">kubectl</tspan> apply <tspan fill=\"#3CCFE0\">-f</tspan> <tspan fill=\"#D392F0\">prices-service.yaml</tspan>",
 "$ kubectl get service prices": "<tspan fill=\"#3FD36B\">kubectl</tspan> get service prices",
 "$ kubectl get endpointslices": "<tspan fill=\"#3FD36B\">kubectl</tspan> get endpointslices",
 "$ kubectl apply -f bookshop.yaml": "<tspan fill=\"#3FD36B\">kubectl</tspan> apply <tspan fill=\"#3CCFE0\">-f</tspan> <tspan fill=\"#D392F0\">bookshop.yaml</tspan>",
 "$ kubectl delete pod -l app=prices": "<tspan fill=\"#3FD36B\">kubectl</tspan> delete pod <tspan fill=\"#3CCFE0\">-l</tspan> app=prices",
 "$ kubectl run stranger --image=bookshop:1.3 \\": "<tspan fill=\"#3FD36B\">kubectl</tspan> run stranger <tspan fill=\"#3CCFE0\">--image=bookshop:1.3</tspan> \\",
 "    --rm -i --restart=Never --quiet \\": "    <tspan fill=\"#3CCFE0\">--rm</tspan> <tspan fill=\"#3CCFE0\">-i</tspan> <tspan fill=\"#3CCFE0\">--restart=Never</tspan> <tspan fill=\"#3CCFE0\">--quiet</tspan> \\",
 "    -- python calls.py": "    <tspan fill=\"#3CCFE0\">--</tspan> python <tspan fill=\"#D392F0\">calls.py</tspan>",
 "$ kubectl apply -f prices-callers.yaml": "<tspan fill=\"#3FD36B\">kubectl</tspan> apply <tspan fill=\"#3CCFE0\">-f</tspan> <tspan fill=\"#D392F0\">prices-callers.yaml</tspan>"
});
