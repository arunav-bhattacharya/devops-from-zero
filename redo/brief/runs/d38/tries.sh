#!/bin/bash
# each command of the boxes of the lesson, one time, as the text gives it
export KUBECONFIG=/private/tmp/claude-501/s/313854131829/scratchpad/run/kubeconfig
ts(){ python3 -c 'import time;print("%.2f"%time.time())'; }; d(){ python3 -c "print(round($2-$1,1))"; }
echo "## box 1"; docker run -d --name web1 nginx:1.28; docker kill web1; sleep 5; docker ps -a --filter name=web1; docker rm web1
echo "## reset"; kubectl delete deployment web --wait=true; sleep 3; kubectl create deployment web --image=nginx:1.28 --replicas=3; sleep 6; kubectl get pods -o wide
echo "## box 4"; P=$(kubectl get pods -l app=web --no-headers -o custom-columns=N:.metadata.name,H:.spec.nodeName | awk '$2=="devops-worker2"{print $1;exit}'); echo "pod $P"; docker exec devops-worker2 crictl ps --name nginx; C=$(docker exec devops-worker2 crictl ps --name nginx | grep $P | awk '{print $1}'); docker exec devops-worker2 crictl stop $C; sleep 2; kubectl get pods
echo "## box 5"; kubectl create deployment hello --image=nginx:1.28; sleep 3; kubectl get events --sort-by=.metadata.creationTimestamp -o custom-columns=FROM:.reportingComponent,REASON:.reason,MESSAGE:.message | tail -7; kubectl delete deployment hello
echo "## box 7"; kubectl expose deployment web --port=80 --type=LoadBalancer; sleep 5; kubectl get service web; kubectl delete service web
echo "## worked"; kubectl scale deployment web --replicas=5; sleep 5; kubectl get deployment web; kubectl scale deployment web --replicas=2; sleep 5; kubectl get deployment web; kubectl get pods
echo "## others"; docker info 2>/dev/null | grep -i cgroup; kind get clusters; kubectl config current-context; kubectl cluster-info | head -2; kubectl get pods -n kube-system -o wide | cut -c1-90; docker exec devops-worker crictl ps | head -3; kubectl api-resources | wc -l
