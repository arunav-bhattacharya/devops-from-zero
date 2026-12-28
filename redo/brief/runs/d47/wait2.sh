#!/bin/bash
# The wait for a new commit one more time, with pushes at different moments after the last one was seen (wait.sh pushed always within one minute, so it saw no short wait).
export P=dfz-d47v PORT=20479; . "$(dirname "$0")/lib.sh"; exec > >(tee "$HERE/wait2.log") 2>&1; up; date; uptime
A="kubectl -n argocd"; kubectl apply -f $LAB/calendar.yaml; ready calendar; argo
echo "timeout.reconciliation in argocd-cm: '$($A get configmap argocd-cm -o jsonpath='{.data.timeout\.reconciliation}')' (empty: the default, 120 s plus 0 to 60 s)"
gitserver; cp -R $LAB/booking $HOME/booking; cd $HOME/booking; git init -q; git add .; git commit -qm one; git remote add origin http://localhost:$PORT/booking.git; git push -qu origin main; kubectl apply -f application.yaml; $A wait application/clinic --for=jsonpath='{.status.health.status}'=Healthy --timeout=180s
change() { echo "# $1" >> k8s/service.yaml; git commit -qam "$1"; git push -q; r=$(git rev-parse HEAD); t=$(now); }
seen() { for x in $(seq 1 3000); do [ "$($A get application clinic -o jsonpath='{.status.sync.revision}' 2>/dev/null)" = $r ] && { echo "$1: seen after $(since $t), load $(sysctl -n vm.loadavg)"; return; }; sleep .2; done; echo "$1: NOT seen after $(since $t)"; }
for d in 5 60 120 170 30 90 150 200; do sleep $d; change "after $d"; seen "push $d s after the last one was seen"; done
echo end; date
