#!/bin/bash
# Alertmanager with the file of the lab: 24 servers of rack-7, one mail server of rack-2, and then the network box
cd "$(dirname "$0")/../../../.." || exit 1; N=dfz-d69-alerts; I=prom/alertmanager:v0.35.1; L=redo/brief/runs/d69/alertmanager.log
trap 'docker rm -f $N >/dev/null 2>&1' EXIT
amt() { docker exec $N amtool --alertmanager.url=http://localhost:9093 "$@"; }
{ docker run -d --name $N -v "$PWD/labs/alarm-storm/alertmanager.yml:/etc/alertmanager/alertmanager.yml:ro" $I >/dev/null; sleep 4
  echo '$ amtool check-config alertmanager.yml'; docker exec $N amtool check-config /etc/alertmanager/alertmanager.yml
  for n in $(seq 11 34); do amt alert add alertname=ServerDown server=web-$n rack=rack-7; done; amt alert add alertname=CertificateOld server=mail-1 rack=rack-2; sleep 2
  groups() { docker exec $N wget -qO- 'http://localhost:9093/api/v2/alerts/groups' | python3 -c 'import json,sys
for g in json.load(sys.stdin): print(g["labels"], len(g["alerts"]), "alarms, muted:", sum(a["status"]["state"]=="suppressed" for a in g["alerts"]))'; }
  echo "## before the alarm of the box"; groups
  amt alert add alertname=NetworkBoxDown rack=rack-7; sleep 2
  echo "## after the alarm of the box"; groups; echo '$ amtool alert query'; amt alert query; echo "with --inhibited: $(amt alert query --inhibited -o json | python3 -c 'import json,sys; print(len(json.load(sys.stdin)))')"
} 2>&1 | tee $L
