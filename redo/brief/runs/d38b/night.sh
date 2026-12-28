#!/bin/bash
# One coherent run for the film and the page: make the cluster, ask for three copies, delete one, stop one server, bring it back.
# Each command is printed as "$ ...", with the output as the terminal shows it.
cd "$(dirname "$0")"; ROOT=../../../..
now() { python3 -c 'import time;print(f"{time.time():.2f}")'; }
say() { echo; echo "\$ $*"; "$@" 2>&1; }
ready() { kubectl get deploy web -o jsonpath='{.status.readyReplicas}'; }
wait3() { local a=$1; while [ "$(ready)" != 3 ] || [ "$(kubectl get pods --no-headers | grep -c '1/1.*Running')" -lt 3 ]; do sleep 0.1; done; python3 -c "import time;print(f'{time.time()-$a:.1f}')"; }
T=$(now); say kind create cluster --name devops --config $ROOT/labs/hello-devops/kind-config.yaml; echo "cluster after $(python3 -c "import time;print(f'{time.time()-$T:.1f}')") s"
kubectl wait --for=condition=Ready node --all --timeout=120s >/dev/null; say kubectl get nodes
kind load docker-image nginx:1.28 --name devops >/dev/null 2>&1   # the film says "some seconds": the image comes from the laptop when the network is slow
T=$(now); say kubectl create deployment web --image=nginx:1.28 --replicas=3; say kubectl get pods; echo "three ready after $(wait3 $T) s"; say kubectl get pods; say kubectl get pods -o wide
kubectl create service nodeport web --tcp=80:80 --node-port=30080 >/dev/null
sleep 20
N=$(kubectl get pods -o jsonpath='{range .items[*]}{.spec.nodeName}{"\n"}{end}' | sort | uniq -c | sort -rn | awk 'NR==1{print $2}'); O=$(kubectl get pods -o jsonpath='{range .items[*]}{.metadata.name}{" "}{.spec.nodeName}{"\n"}{end}' | grep "$N\$" | head -1 | cut -d' ' -f1)
kubectl get deploy web -w -o custom-columns=PLAN:.spec.replicas,READY:.status.readyReplicas > watch.txt & WP=$!
T=$(now); say kubectl delete pod $O --wait=false; sleep .15; echo "ready now: $(ready)"; echo "three ready after $(wait3 $T) s"; say kubectl get pods -o wide; kill $WP; echo "watch:"; cat watch.txt
for i in 1 2 3; do sleep 6; O=$(kubectl get pods --no-headers | awk 'NR==1{print $1}'); T=$(now); kubectl delete pod $O --wait=false >/dev/null; sleep .1; echo "delete $i: three ready after $(wait3 $T) s"; done
sleep 8; say kubectl get pods -o wide
V=$(kubectl get pods -o jsonpath='{range .items[*]}{.spec.nodeName}{"\n"}{end}' | sort | uniq -c | sort -rn | awk 'NR==1{print $2}')
( while :; do t=$(now); c=$(curl -s -o /dev/null -m 1 -w '%{http_code}' http://localhost:8081/); echo "$t $c"; sleep 0.4; done ) > requests2.txt & R=$!
sleep 15; T0=$(now); say docker stop -t 0 $V
( while :; do echo "$(now) node=$(kubectl get node $V -o jsonpath='{.status.conditions[?(@.type=="Ready")].status}') ready=$(ready) pods=$(kubectl get pods --no-headers | awk '{print $3}' | sort | uniq -c | tr -s ' ' | tr '\n' ' ')"; sleep .7; done ) > states2.txt & W=$!
sleep 30; echo "--- 30 s"; say kubectl get nodes; say kubectl get pods -o wide
sleep 30; echo "--- 60 s"; say kubectl get nodes; say kubectl get pods -o wide; say kubectl get deployment web
sleep 310; echo "--- 370 s"; say kubectl get pods -o wide; say kubectl get deployment web; kill $R $W 2>/dev/null
python3 - "$T0" <<'P'
import sys
t0=float(sys.argv[1]); rows=[l.split() for l in open('requests2.txt') if len(l.split())==2]; b={}
for t,c in rows:
    d=float(t)-t0; k=-1 if d<0 else int(d//15); b.setdefault(k,[0,0]); b[k][0]+=1; b[k][1]+=c!='200'
for k in sorted(b): print('before' if k<0 else f'{k*15}-{k*15+15}s','requests',b[k][0],'failed',b[k][1])
bad=[float(t)-t0 for t,c in rows if c!='200']; print('first fail',min(bad,default=None),'last fail',max(bad,default=None),'failed',len(bad),'of',len(rows))
last=None
for l in open('states2.txt'):
    t,_,s=l.strip().partition(' ')
    if s!=last: print(f'{float(t)-t0:.0f}s',s); last=s
P
say docker start $V; for i in $(seq 40); do [ "$(kubectl get node $V -o jsonpath='{.status.conditions[?(@.type=="Ready")].status}')" = True ] && break; sleep 1; done; sleep 5; say kubectl get nodes; say kubectl get pods -o wide
say kind delete cluster --name devops
