#!/bin/bash
# The short questions: a webhook, a new commit and the count of self-heal, a name that is not in Git, a deleted Service, a deleted Application.
export P=dfz-d47w PORT=20478; . "$(dirname "$0")/lib.sh"; exec > >(tee "$HERE/after.log") 2>&1; up; date
A="kubectl -n argocd"; K="kubectl -n clinic"; kubectl apply -f $LAB/calendar.yaml; ready calendar; argo
$A patch service argocd-server --type merge -p '{"spec":{"type":"NodePort"}}'; N=$($A get service argocd-server -o jsonpath='{.spec.ports[?(@.name=="https")].nodePort}'); gitserver -e HOOK=https://$C-control-plane:$N/api/webhook
cp -R $LAB/booking $HOME/booking; cd $HOME/booking; cp steps/heal/application.yaml .; git init -q; git add .; git commit -qm one; git remote add origin http://localhost:$PORT/booking.git; git push -qu origin main; kubectl apply -f application.yaml; $A wait application/clinic --for=jsonpath='{.status.sync.status}'=Synced --timeout=180s; ready
change() { echo "# $1" >> k8s/service.yaml; git commit -qam "$1"; git push -q || echo "NO PUSH"; r=$(git rev-parse HEAD); t=$(now); }
until_() { m=$1; shift; n=0; until eval "$@"; do sleep .1; n=$((n+1)); [ $n -gt 2400 ] && { echo "$m: not in time"; return; }; done; echo "$m after $(since $t)"; }
for i in 1 2 3; do change "webhook $i"; until_ "webhook $i: the commit is seen" '[ "$($A get application clinic -o jsonpath="{.status.sync.revision}")" = $r ]'; sleep 3; done; docker logs $G
heal() { t=$(now); $K patch configmap clinic-config --type merge -p '{"data":{"CALENDAR_URL":"http://calendar-new"}}' >/dev/null; until_ "$1: old value" '$K get configmap clinic-config -o yaml | grep -q "CALENDAR_URL: http://calendar-old"'; sleep 2; }
for i in 1 2 3; do heal "patch $i"; done; change "commit between"; sleep 8; for i in 1 2; do heal "after the commit, patch $i"; done
change "one more"; sleep 8; t=$(now); $K delete service clinic; until_ "deleted Service: back" '$K get service clinic >/dev/null 2>&1'
echo "## a name that Git does not have"; $K patch configmap clinic-config --type merge -p '{"data":{"EXTRA":"1"}}'; sleep 20; app; $K get configmap clinic-config -o jsonpath='{.data}'; echo
echo "## delete the Application"; $A delete application clinic; sleep 5; $K get deployment,service,configmap
echo end; date
