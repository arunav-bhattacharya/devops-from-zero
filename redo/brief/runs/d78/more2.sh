#!/bin/bash
# The second half of more.sh: the strict rule, other numbers, a Pod with no Deployment, old forms.
V=b PORT=20785; . "$(dirname "$0")/lib.sh"; exec > "$R/more2.log" 2>&1; up; kubectl apply -f orders.yaml; quiet
echo "## spread, the two other files"
sed '/matchLabelKeys/d' orders-spread.yaml > s2.yaml; kubectl get deployment orders -o yaml >/dev/null
for f in s2.yaml orders.yaml; do kubectl delete deployment orders >/dev/null; kubectl apply -f $f >/dev/null; quiet; echo "file $f"; for i in 1 2 3 4 5; do both ${W}2 >/dev/null; kubectl rollout restart deployment/orders >/dev/null; quiet; short | awk '{print $NF}' | sort | tr '\n' ' '; echo; done; done
echo "## DoNotSchedule"; sed 's/ScheduleAnyway/DoNotSchedule/' orders-spread.yaml > s3.yaml; kubectl delete deployment orders >/dev/null; kubectl apply -f s3.yaml; quiet; short; say kubectl drain $W --ignore-daemonsets --timeout=60s; sleep 15; say kubectl get pods -l app=orders -o wide; kubectl get events --field-selector reason=FailedScheduling | tail -1; open $W; quiet; short
echo "with nodeTaintsPolicy Honor"; sed 's/ScheduleAnyway/DoNotSchedule/; s/^\( *\)maxSkew: 1/\1maxSkew: 1\n\1nodeTaintsPolicy: Honor/' orders-spread.yaml > s4.yaml; grep -n Honor s4.yaml; kubectl apply -f s4.yaml; quiet; short; say kubectl drain $W --ignore-daemonsets --timeout=60s; sleep 15; say kubectl get pods -l app=orders -o wide; open $W; quiet
echo "## three copies, two must run"; kubectl apply -f orders-spread.yaml -f rule-two.yaml; kubectl scale deployment orders --replicas=3; quiet; short; kubectl get pdb; guests 60 > g.txt & sleep 5; say kubectl drain $W --ignore-daemonsets --timeout=60s; wait; cat g.txt; quiet; short; open $W
echo "## one copy, one must run"; kubectl apply -f rule-one.yaml; kubectl scale deployment orders --replicas=1; quiet; short; n=$(kubectl get pods -l app=orders -o jsonpath='{.items[0].spec.nodeName}'); say kubectl drain $n --ignore-daemonsets --timeout=20s; say kubectl get pdb; open $n; kubectl scale deployment orders --replicas=2; quiet
echo "## a Pod with no Deployment"; kubectl run alone --image=$I --overrides='{"spec":{"nodeName":"'$W'"}}'; sleep 3; say kubectl drain $W --ignore-daemonsets --timeout=20s; kubectl delete pod alone; open $W
echo "## a rollout, a delete and the rule"; kubectl apply -f rule-two.yaml; quiet; say kubectl rollout restart deployment/orders; say kubectl rollout status deployment/orders --timeout=90s; quiet; kubectl get pdb; say kubectl delete pod -l app=orders; quiet
echo "## old APIs in the counter of the API server"; say kubectl get endpoints orders; kubectl get --raw /metrics | grep '^apiserver_requested_deprecated_apis'; kubectl get --raw /apis/policy/v1beta1; echo; kubectl get --raw /apis/policy; echo
docker stats --no-stream --format '{{.Name}} {{.MemUsage}}' | grep $C | clean
echo end; date -u
