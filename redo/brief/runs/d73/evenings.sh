#!/usr/bin/env bash
# The two evenings, in real time and at the same time in two namespaces of one cluster. t = seconds after 18:00 of the story.
# Not the source of the payments: the second Mac went away in the middle of the full run. See evenings.py. The short test is short.log.
# m2.sh d73 lab redo/brief/runs/d73/evenings.sh     about 38 minutes. FAST=20 makes a short test of the commands (its numbers mean nothing)
set -uo pipefail
cd "$(dirname "$0")/../../../.."; R=$PWD/redo/brief/runs/d73; C=dfz-d73-evening F=${FAST:-1}
export KUBECONFIG=$(mktemp); [ $F = 1 ] || { R=$(mktemp -d); echo "$R"; }; exec > >(tee "$R/evenings.log") 2>&1
end() { kind delete cluster --name $C; docker rmi -f bookshop:2.3 bookshop:2.4 bookshop:2.5 >/dev/null 2>&1; rm -f "$KUBECONFIG"; }
trap end EXIT
kind create cluster --name $C --wait 120s || exit 1
bash labs/first-thirty/cluster/build.sh || exit 1
for v in 2.3 2.4 2.5; do kind load docker-image bookshop:$v --name $C || exit 1; done
one() {      # one NAME T0 PLAN...: a plan is "second|command"
  local ns=$1 t0=$2; shift 2
  for p in "$@"; do
    local at=$(( ${p%%|*} / F )) cmd=${p#*|} now; now=$(date +%s); (( t0 + at > now )) && sleep $((t0 + at - now))
    echo "[$ns $(python3 -c "import sys;t=18*3600+int(sys.argv[1]);print('%02d:%02d:%02d'%(t//3600,t//60%60,t%60))" $(( $(date +%s) - t0 )))] \$ $cmd"
    (cd labs/first-thirty/cluster && eval "$cmd") 2>&1 | sed "s/^/[$ns] /"
    echo "[$ns done $(( $(date +%s) - t0 - at )) s later]"
  done
}
for ns in first second; do
  kubectl create namespace $ns; kubectl -n $ns apply -f labs/first-thirty/cluster/bookshop.yaml -f labs/first-thirty/cluster/town.yaml
  kubectl -n $ns rollout status deployment/bookshop --timeout=120s; kubectl -n $ns rollout status deployment/bank --timeout=120s; kubectl -n $ns rollout status deployment/customers --timeout=120s
done
T0=$(( $(date +%s) + 330 / F )); echo "T0=$T0"      # five minutes before 18:00, so that the average has its full window
ship() { echo "kubectl -n $1 set image deployment/bookshop shop=bookshop:$2 && kubectl -n $1 rollout status deployment/bookshop"; }
undo() { echo "kubectl -n $1 rollout undo deployment/bookshop && kubectl -n $1 rollout status deployment/bookshop"; }
one first $T0 "120|$(ship first 2.4)" "1080|$(undo first)" "1140|$(ship first 2.5)" "1800|kubectl -n first rollout history deployment/bookshop" \
  "1801|kubectl -n first rollout history deployment/bookshop --revision=3 | grep Image" "1802|kubectl -n first logs deployment/customers --tail=-1 > $R/first.raw" \
  "1803|$(undo first)" "1830|kubectl -n first logs deployment/customers --tail=4" "1831|kubectl -n first rollout history deployment/bookshop" &
A=$!
one second $T0 "120|$(ship second 2.4)" "720|$(undo second)" "1500|kubectl -n second rollout history deployment/bookshop" "1501|kubectl -n second logs deployment/customers --tail=-1 > $R/second.raw" &
B=$!
wait $A; wait $B
python3 labs/first-thirty/cluster/to_csv.py $T0 "$R/first.raw" > "$R/payments-1.csv"
python3 labs/first-thirty/cluster/to_csv.py $T0 "$R/second.raw" > "$R/payments-2.csv"
wc -l "$R"/payments-?.csv
