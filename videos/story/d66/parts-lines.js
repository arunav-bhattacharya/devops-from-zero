// the commands of this film with their colours, made from commands.txt by redo/tools/zshlines.py
Object.assign(KIT.LINES, {
 "$ python3 agent.py one-job 61": "<tspan fill=\"#3FD36B\">python3</tspan> <tspan fill=\"#D392F0\">agent.py</tspan> one-job 61",
 "$ python3 agent.py draft-job 61": "<tspan fill=\"#3FD36B\">python3</tspan> <tspan fill=\"#D392F0\">agent.py</tspan> draft-job 61",
 "$ python3 check_draft.py public/61.md": "<tspan fill=\"#3FD36B\">python3</tspan> <tspan fill=\"#D392F0\">check_draft.py</tspan> <tspan fill=\"#D392F0\">public/61.md</tspan>",
 "$ python3 check_draft.py draft/61.md": "<tspan fill=\"#3FD36B\">python3</tspan> <tspan fill=\"#D392F0\">check_draft.py</tspan> <tspan fill=\"#D392F0\">draft/61.md</tspan>",
 "$ python3 post.py 61": "<tspan fill=\"#3FD36B\">python3</tspan> <tspan fill=\"#D392F0\">post.py</tspan> 61",
 "$ python3 check_draft.py draft/62.md": "<tspan fill=\"#3FD36B\">python3</tspan> <tspan fill=\"#D392F0\">check_draft.py</tspan> <tspan fill=\"#D392F0\">draft/62.md</tspan>",
 "$ python3 post.py 62": "<tspan fill=\"#3FD36B\">python3</tspan> <tspan fill=\"#D392F0\">post.py</tspan> 62",
 "$ kubectl apply -f agent-reader.yaml": "<tspan fill=\"#3FD36B\">kubectl</tspan> apply <tspan fill=\"#3CCFE0\">-f</tspan> <tspan fill=\"#D392F0\">agent-reader.yaml</tspan>",
 "$ bash agent-kubeconfig.sh": "<tspan fill=\"#3FD36B\">bash</tspan> <tspan fill=\"#D392F0\">agent-kubeconfig.sh</tspan>",
 "$ export KUBECONFIG=agent.kubeconfig": "<tspan fill=\"#E9CF5E\">export</tspan> KUBECONFIG=agent.kubeconfig",
 "$ kubectl get pods": "<tspan fill=\"#3FD36B\">kubectl</tspan> get pods",
 "$ kubectl delete deployment search": "<tspan fill=\"#3FD36B\">kubectl</tspan> delete deployment search",
 "$ kubectl delete serviceaccount agent-reader -n bookshop": "<tspan fill=\"#3FD36B\">kubectl</tspan> delete serviceaccount agent-reader <tspan fill=\"#3CCFE0\">-n</tspan> bookshop"
});
