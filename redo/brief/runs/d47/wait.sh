#!/bin/bash
# How long Argo CD needs to see a new commit: with nothing, with a refresh, with a webhook. Then a repair by hand against the next commit (self-heal off).
export P=dfz-d47w PORT=20478; . "$(dirname "$0")/lib.sh"; exec > >(tee "$HERE/wait.log") 2>&1; up; date
A="kubectl -n argocd"; K="kubectl -n clinic"; kubectl apply -f $LAB/calendar.yaml; ready calendar; argo
$A patch service argocd-server --type merge -p '{"spec":{"type":"NodePort"}}'; N=$($A get service argocd-server -o jsonpath='{.spec.ports[?(@.name=="https")].nodePort}'); gitserver -e HOOK=
cp -R $LAB/booking $HOME/booking; cd $HOME/booking; git init -q; git add .; git commit -qm one; git remote add origin http://localhost:$PORT/booking.git; git push -qu origin main; kubectl apply -f application.yaml; $A wait application/clinic --for=jsonpath='{.status.health.status}'=Healthy --timeout=180s; kubectl config set-context --current --namespace=argocd; argocd login --core
change() { echo "# $1" >> k8s/service.yaml; git commit -qam "$1"; git push -q; r=$(git rev-parse HEAD); t=$(now); }
seen() { until [ "$($A get application clinic -o jsonpath='{.status.sync.revision}')" = $r ]; do sleep .2; done; echo "$1: the commit is seen after $(since $t)"; }
for i in 1 2 3 4 5 6; do change "plain $i"; seen "normal wait $i"; sleep $((i*23%60)); done
for i in 1 2 3; do change "refresh $i"; argocd app get clinic --refresh >/dev/null; seen "refresh $i"; sleep 3; done
echo "## a repair by hand, and then another commit (self-heal off)"; $K patch configmap clinic-config --type merge -p '{"data":{"CALENDAR_URL":"http://calendar-new"}}'; sleep 5; app; change "another commit"; argocd app get clinic --refresh >/dev/null; seen "another commit"; sleep 4; app; $K get configmap clinic-config -o jsonpath='{.data}'; echo
echo "## webhook"; docker cp $G:/srv/git $W/git >/dev/null; docker rm -f $G >/dev/null; docker create --name $G --network $P-net --network-alias clinic-git -p $PORT:8000 -e HOOK=https://$C-control-plane:$N/api/webhook $G:1 >/dev/null; docker cp $W/git $G:/srv/ >/dev/null; docker start $G >/dev/null; until curl -sf localhost:$PORT/booking.git/info/refs?service=git-upload-pack >/dev/null; do sleep .5; done; docker exec $G git config --global --add safe.directory '*'
for i in 1 2 3; do change "webhook $i"; seen "webhook $i"; sleep 3; done; docker logs $G
echo "## a new image and self-heal: kubectl set image, kubectl scale, kubectl delete"; kubectl apply -f steps/heal/application.yaml; sleep 5; t=$(now); $K scale deployment clinic --replicas=4; until [ "$($K get deployment clinic -o jsonpath='{.spec.replicas}')" = 2 ]; do sleep .1; done; echo "scale 4: back to 2 after $(since $t)"; sleep 90; t=$(now); $K delete service clinic; until $K get service clinic >/dev/null 2>&1; do sleep .1; done; echo "deleted Service: back after $(since $t)"
echo "## does a new commit begin the count again?"; heal() { t=$(now); $K patch configmap clinic-config --type merge -p '{"data":{"CALENDAR_URL":"http://calendar-new"}}' >/dev/null; until $K get configmap clinic-config -o yaml | grep -q "CALENDAR_URL: http://calendar-old"; do sleep .1; done; echo "$1: old value after $(since $t)"; sleep 2; }
for i in 1 2 3; do heal "patch $i"; done; change "commit between"; argocd app get clinic --refresh >/dev/null; seen "commit between"; sleep 8; for i in 1 2; do heal "after the commit, patch $i"; done
echo "## self-heal does not touch a field that Git does not name"; sleep 30; $K annotate configmap clinic-config note=hello; $K patch configmap clinic-config --type merge -p '{"data":{"EXTRA":"1"}}'; sleep 30; app; $K get configmap clinic-config -o yaml | head -12
echo "## delete the Application: does the page stay?"; $A delete application clinic; sleep 5; $K get deployment
echo end; date
