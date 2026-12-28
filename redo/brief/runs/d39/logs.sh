#!/bin/bash
# Which log command has the reason in which state? One Pod with the wrong setting, a look every 2 seconds for 2.5 minutes.
. "$(dirname "$0")/lib.sh"; up >/dev/null; load >/dev/null; kubectl apply -f reader-wrong.yaml; T0=$(date +%s); L=
while [ $(( $(date +%s)-T0 )) -lt 220 ]; do S=$(kubectl get pod reader --no-headers | awk '{print $3, $4}'); A=$(kubectl logs reader 2>&1 | tail -1 | cut -c1-60 | clean); B=$(kubectl logs reader --previous 2>&1 | tail -1 | cut -c1-60 | clean)
  X="$S | logs: $A | previous: $B"; [ "$X" != "$L" ] && echo "$(( $(date +%s)-T0 )) s | $X"; L=$X; sleep 1.5; done; echo end
