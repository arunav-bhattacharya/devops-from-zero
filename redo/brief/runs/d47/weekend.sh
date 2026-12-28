#!/bin/bash
# The case of the opening, with no Argo CD: Friday, the weekend and Monday with kubectl alone.
. "$(dirname "$0")/lib.sh"; exec > >(tee "$HERE/weekend.log") 2>&1; up; date
cp -R $LAB/booking $HOME/booking; cd $HOME/booking; sed -i.x 's/clinic:1.3/clinic:1.2/' k8s/deployment.yaml; rm k8s/*.x; git init -q; git add .; git commit -qm "Booking page 1.2"
kubectl config set-context --current --namespace=clinic
echo "## before Friday: the old address works"; kubectl apply -f $LAB/calendar.yaml; kubectl rollout status deployment/calendar | tail -1; kubectl expose deployment calendar --name=calendar-old --port=80 --target-port=8000
say kubectl apply -f k8s/; ready; book
echo "## Friday: the calendar moves"; kubectl delete service calendar-old; sleep 6; book; say kubectl logs deployment/clinic --tail=2
J='{"data":{"CALENDAR_URL":"http://calendar-new"}}'
echo "## the repair by hand"; say kubectl patch configmap clinic-config --type merge -p "$J"; say kubectl rollout restart deployment/clinic; ready; book
echo "## the drift"; say git status --short; say git diff; say kubectl diff -f k8s/
echo "## apply the same files with no change: the ConfigMap goes back, the copies stay"; say kubectl apply -f k8s/; sleep 3; book; say kubectl get configmap clinic-config -o jsonpath='{.data}'; echo
kubectl patch configmap clinic-config --type merge -p "$J"; kubectl rollout restart deployment/clinic; ready; book
echo "## Monday: version 1.3 from the files"; sed -i.x 's/clinic:1.2/clinic:1.3/' k8s/deployment.yaml; rm k8s/*.x; git commit -qam "Booking page 1.3"; say kubectl diff -f k8s/; say kubectl apply -f k8s/; ready; book; book; say kubectl logs deployment/clinic --tail=3; say git log --oneline -- k8s/configmap.yaml; say kubectl get configmap clinic-config -o yaml
echo "## the patients wait: the repair by hand again"; say kubectl patch configmap clinic-config --type merge -p "$J"; say kubectl rollout restart deployment/clinic; ready; book
echo "## a value that is only in the cluster stays after apply"; say kubectl patch configmap clinic-config --type merge -p '{"data":{"EXTRA":"1"}}'; say kubectl apply -f k8s/; say kubectl get configmap clinic-config -o jsonpath='{.data}'; echo
echo end; date
