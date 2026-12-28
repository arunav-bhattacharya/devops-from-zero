#!/bin/bash
# cluster A: the worker with the most copies loses power. The wait of 5 minutes is the thing that we measure.
export KUBECONFIG=/private/tmp/claude-501/s/313854131829/scratchpad/run/kubeconfig
ts(){ python3 -c 'import time;print("%.2f"%time.time())'; }
d(){ python3 -c "print(round($2-$1))"; }
kubectl scale deployment web --replicas=3; sleep 6; kubectl get pods -o wide
N=$(kubectl get pods -l app=web --no-headers -o custom-columns=H:.spec.nodeName | sort | uniq -c | sort -rn | awk 'NR==1{print $2}'); A=$(ts); docker stop -t 0 $N >/dev/null; echo "$N stopped"
until kubectl get node $N --no-headers | grep -q NotReady; do sleep .5; done; echo "node NotReady after $(d $A $(ts)) s"; kubectl get nodes; kubectl get pods -o wide; kubectl get deployment web
until kubectl get pods -l app=web --no-headers | grep -q Terminating; do sleep .5; done; echo "copies of the dead node marked for deletion after $(d $A $(ts)) s"
until [ "$(kubectl get pods -l app=web --no-headers | grep -v Terminating | grep -c '1/1')" = 3 ]; do sleep .5; done; echo "3 ready again after $(d $A $(ts)) s"; kubectl get pods -o wide
kubectl get pod $(kubectl get pods -l app=web --no-headers | grep -v Term | awk 'NR==1{print $1}') -o jsonpath='{.spec.tolerations}'; echo
B=$(ts); docker start $N >/dev/null; until kubectl get node $N --no-headers | grep -qw Ready; do sleep .5; done; echo "node back: Ready after $(d $B $(ts)) s"; sleep 5; kubectl get pods -o wide
