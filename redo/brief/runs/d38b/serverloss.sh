#!/bin/bash
# What does a customer see when one server of the cluster stops? One request each 0.5 s, 1 s limit, for 7 minutes.
# Also: what does the restart rule of Docker do when only the program stops?
cd "$(dirname "$0")"; ROOT=../../../..
now() { python3 -c 'import time;print(f"{time.time():.2f}")'; }
echo "### restart rule"
docker run -d --name shop1 --restart always nginx:1.28 >/dev/null; sleep 2
docker exec shop1 nginx -s stop; sleep 3; docker ps -a --filter name=shop1 --format '{{.Status}}'; docker inspect -f 'restarts={{.RestartCount}}' shop1; docker rm -f shop1 >/dev/null
echo "### cluster"
kind create cluster --name devops --config $ROOT/labs/hello-devops/kind-config.yaml -q
C="kubectl --context kind-devops"
$C wait --for=condition=Ready node --all --timeout=120s >/dev/null
$C create deployment web --image=nginx:1.28 --replicas=3
$C rollout status deployment web --timeout=180s | tail -1
$C create service nodeport web --tcp=80:80 --node-port=30080
sleep 5
$C get pods -o wide
# stop the worker that runs two copies
V=$($C get pods -o jsonpath='{range .items[*]}{.spec.nodeName}{"\n"}{end}' | sort | uniq -c | sort -rn | awk 'NR==1{print $2}')
echo "victim $V"
( for i in $(seq 1 900); do t=$(now); c=$(curl -s -o /dev/null -m 1 -w '%{http_code}' http://localhost:8081/); echo "$t $c"; sleep 0.4; done ) > requests.txt &
R=$!
sleep 10; T0=$(now); echo "stop at $T0"; docker stop -t 0 $V >/dev/null
( while sleep 1; do echo "$(now) node=$($C get node $V -o jsonpath='{.status.conditions[?(@.type=="Ready")].status}') ready=$($C get deploy web -o jsonpath='{.status.readyReplicas}') pods=$($C get pods --no-headers | awk '{print $3}' | sort | uniq -c | tr '\n' ' ')"; done ) > states.txt &
W=$!
sleep 400; kill $R $W 2>/dev/null
$C get pods -o wide; $C get nodes
echo "$T0" > t0.txt
python3 - <<'P'
t0=float(open('t0.txt').read()); rows=[l.split() for l in open('requests.txt') if len(l.split())==2]
b={}
for t,c in rows:
    d=float(t)-t0; k=-1 if d<0 else int(d//15)
    b.setdefault(k,[0,0]); b[k][0]+=1; b[k][1]+=c!='200'
for k in sorted(b): print('before' if k<0 else f'{k*15}-{k*15+15}s', 'requests',b[k][0],'failed',b[k][1])
bad=[float(t)-t0 for t,c in rows if c!='200']; print('first fail',min(bad,default=None),'last fail',max(bad,default=None),'total',len(bad),'of',len(rows))
last=None
for l in open('states.txt'):
    t,_,s=l.strip().partition(' ')
    if s!=last: print(f'{float(t)-t0:.0f}s',s); last=s
P
docker start $V >/dev/null; sleep 5
kind delete cluster --name devops -q; kind get clusters
