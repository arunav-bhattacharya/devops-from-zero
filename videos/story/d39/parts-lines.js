// the commands of this film with their colours, made from commands.txt by redo/tools/zshlines.py
Object.assign(KIT.LINES, {
 "$ kubectl get pods": "<tspan fill=\"#3FD36B\">kubectl</tspan> get pods",
 "$ kubectl run reader \\": "<tspan fill=\"#3FD36B\">kubectl</tspan> run reader \\",
 "    --image=reader:1.0 \\": "    <tspan fill=\"#3CCFE0\">--image=reader:1.0</tspan> \\",
 "    --labels=app=reader \\": "    <tspan fill=\"#3CCFE0\">--labels=app=reader</tspan> \\",
 "    --dry-run=client -o yaml \\": "    <tspan fill=\"#3CCFE0\">--dry-run=client</tspan> <tspan fill=\"#3CCFE0\">-o</tspan> yaml \\",
 "    &gt; reader.yaml": "    &gt; <tspan fill=\"#D392F0\">reader.yaml</tspan>",
 "$ kubectl get pods -l app=reader": "<tspan fill=\"#3FD36B\">kubectl</tspan> get pods <tspan fill=\"#3CCFE0\">-l</tspan> app=reader",
 "$ kubectl get pods -A": "<tspan fill=\"#3FD36B\">kubectl</tspan> get pods <tspan fill=\"#3CCFE0\">-A</tspan>",
 "$ kubectl apply -f reader.yaml": "<tspan fill=\"#3FD36B\">kubectl</tspan> apply <tspan fill=\"#3CCFE0\">-f</tspan> <tspan fill=\"#D392F0\">reader.yaml</tspan>",
 "$ kubectl get pods -w": "<tspan fill=\"#3FD36B\">kubectl</tspan> get pods <tspan fill=\"#3CCFE0\">-w</tspan>",
 "$ kubectl describe pod reader": "<tspan fill=\"#3FD36B\">kubectl</tspan> describe pod reader",
 "$ kubectl logs reader --previous": "<tspan fill=\"#3FD36B\">kubectl</tspan> logs reader <tspan fill=\"#3CCFE0\">--previous</tspan>",
 "$ kubectl replace --force \\": "<tspan fill=\"#3FD36B\">kubectl</tspan> replace <tspan fill=\"#3CCFE0\">--force</tspan> \\",
 "    -f reader.yaml": "    <tspan fill=\"#3CCFE0\">-f</tspan> <tspan fill=\"#D392F0\">reader.yaml</tspan>",
 "$ kubectl port-forward \\": "<tspan fill=\"#3FD36B\">kubectl</tspan> port-forward \\",
 "    pod/reader 8000:8000": "    pod/reader 8000:8000",
 "$ kubectl apply -f reader-helpers.yaml": "<tspan fill=\"#3FD36B\">kubectl</tspan> apply <tspan fill=\"#3CCFE0\">-f</tspan> <tspan fill=\"#D392F0\">reader-helpers.yaml</tspan>",
 "$ kubectl delete pod reader": "<tspan fill=\"#3FD36B\">kubectl</tspan> delete pod reader",
 "$ kubectl config current-context": "<tspan fill=\"#3FD36B\">kubectl</tspan> config current-context"
});
