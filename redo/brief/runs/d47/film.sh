#!/bin/bash
# The commands of the film with Argo CD, in the order of the story.
. "$(dirname "$0")/lib.sh"; exec > >(tee "$HERE/film.log") 2>&1; up; date
A="kubectl -n argocd"; K="kubectl -n clinic"
say kubectl apply -f $LAB/calendar.yaml; ready calendar; argo; say $A get pods
gitserver; cp -R $LAB/booking $HOME/booking; cd $HOME/booking
say git init; say git add .; say git commit -m "Booking page 1.3"; say git remote add origin http://localhost:$PORT/booking.git; say git push -u origin main
echo "## the first sync"; t=$(now); say kubectl apply -n argocd -f application.yaml; app; $A wait application/clinic --for=jsonpath='{.status.health.status}'=Healthy --timeout=180s; echo "Healthy after $(since $t)"; app; ready; book; say $K get all; say $K get configmap clinic-config -o yaml
echo "## argocd, the command, with --core"; kubectl config set-context --current --namespace=argocd; say argocd login --core; say argocd app get clinic
echo "## by hand, self-heal off"; J='{"data":{"CALENDAR_URL":"http://calendar-new"}}'
t=$(now); say $K patch configmap clinic-config --type merge -p "$J"; until [ "$($A get application clinic -o jsonpath='{.status.sync.status}')" = OutOfSync ]; do sleep .1; done; echo "OutOfSync after $(since $t)"; app; say argocd app diff clinic; say $K rollout restart deployment/clinic; ready; book; app; sleep 200; echo "after 200 s:"; app; say $K get configmap clinic-config -o jsonpath='{.data}'; echo
echo "## self-heal on"; t=$(now); say kubectl apply -n argocd -f steps/heal/application.yaml; until $K get configmap clinic-config -o yaml | grep -q "CALENDAR_URL: http://calendar-old"; do sleep .1; done; echo "old value after $(since $t)"; sleep 2; app; book
echo "## a patch with self-heal on, six times, one after the other"
for i in 1 2 3 4 5 6; do t=$(now); $K patch configmap clinic-config --type merge -p "$J" >/dev/null; until $K get configmap clinic-config -o yaml | grep -q "CALENDAR_URL: http://calendar-old"; do sleep .1; done; echo "patch $i: old value after $(since $t)"; sleep 2; done
for i in 1 2 3; do sleep 100; t=$(now); $K patch configmap clinic-config --type merge -p "$J" >/dev/null; until $K get configmap clinic-config -o yaml | grep -q "CALENDAR_URL: http://calendar-old"; do sleep .1; done; echo "patch after a rest of 100 s: old value after $(since $t)"; done
say $K rollout restart deployment/clinic; ready; sleep 5; app; book
echo "## the repair in Git"; cp steps/repair/*.yaml k8s/; say git diff; say git commit -am "Calendar has a new address"; say git push; r=$(git rev-parse HEAD); t=$(now); say argocd app get clinic --refresh; $A wait application/clinic --for=jsonpath='{.status.operationState.syncResult.revision}'=$r --timeout=300s; echo "new commit applied after $(since $t)"; ready; $A wait application/clinic --for=jsonpath='{.status.health.status}'=Healthy --timeout=100s; echo "ready after $(since $t)"; app; say argocd app get clinic; book; say $K get configmap
echo "## prune"; say kubectl apply -n argocd -f steps/prune/application.yaml; t=$(now); until ! $K get configmap clinic-config >/dev/null 2>&1; do sleep .1; [ "${t%.*}" -lt $(($(date +%s)-240)) ] && break; done; echo "gone after $(since $t)"; sleep 3; app; say $K get configmap; book
echo "## a wrong image name"; cp steps/wrong-name/deployment.yaml k8s/; say git diff; say git commit -am "Booking page 1.4"; say git push; r=$(git rev-parse HEAD); argocd app get clinic --refresh >/dev/null; $A wait application/clinic --for=jsonpath='{.status.sync.revision}'=$r --timeout=300s; t=$(now); sleep 8; app; say $K get pods; book; $A wait application/clinic --for=jsonpath='{.status.health.status}'=Degraded --timeout=200s; echo "Degraded after $(since $t)"; app; say argocd app get clinic; book
echo "## back"; say git revert --no-edit HEAD; say git push; t=$(now); argocd app get clinic --refresh >/dev/null; $A wait application/clinic --for=jsonpath='{.status.health.status}'=Healthy --timeout=200s; echo "Healthy after $(since $t)"; app; ready; say $K get pods; book; say git log --oneline; say argocd app history clinic
echo "## the note on each object"; $K get deployment clinic -o jsonpath='{.metadata.annotations}'; echo; docker stats --no-stream --format '{{.Name}} {{.MemUsage}} {{.CPUPerc}}' $C-control-plane | clean
echo end; date
