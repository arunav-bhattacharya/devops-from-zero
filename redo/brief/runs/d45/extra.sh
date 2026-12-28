#!/bin/bash
# Two tests that film.sh could not end, because a number set by hand stopped each later upgrade: how to solve this conflict, and a file that goes out of the chart.
. "$(dirname "$0")/lib.sh"; exec > "$HERE/extra.log"; up > $W.up; date
echo "## a repair by hand"; helm install bookshop ./chart -f values-prod.yaml >/dev/null; ready; say helm upgrade bookshop ./chart --set version=2.1; ready; say kubectl scale deployment/bookshop --replicas=6; ready; say $GET
say helm upgrade bookshop ./chart -f values-prod.yaml --set version=2.1; say helm history bookshop; say helm upgrade bookshop ./chart -f values-prod.yaml --set version=2.1 --force-conflicts; ready; say $GET; say helm upgrade bookshop ./chart -f values-prod.yaml; ready; say $GET
echo "## a repair with a rollback"; say helm upgrade bookshop ./chart --set version=2.1; ready; say kubectl scale deployment/bookshop --replicas=3; ready; say helm rollback bookshop; say $GET
helm upgrade bookshop ./chart -f values-prod.yaml --force-conflicts >/dev/null; ready
echo "## a file goes away"; cp -R chart chart3; rm chart3/templates/service.yaml; say helm upgrade bookshop ./chart3 -f values-prod.yaml; say kubectl get service bookshop; echo end; date

# the boxes again, with the longer waits that the page now gives
cd "$ROOT"; gone; trap - EXIT; rm -f $W.up; bash "$HERE/boxes.sh"
