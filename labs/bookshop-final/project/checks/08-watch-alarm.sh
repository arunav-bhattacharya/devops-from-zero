#!/bin/bash
# The rule of the alarm is there, its way to the phone is open, and nothing rings.
. checks/lib.sh
rule=$(ask http://localhost:9068/api/v1/rules | jq -r '.data.groups[].rules[] | select(.name == "OrdersFail") | .health')
[ "$rule" = ok ] || stop "the rule OrdersFail is not there"
ask http://localhost:9068/api/v1/alertmanagers | jq -e '.data.activeAlertmanagers | length > 0' > /dev/null ||
  stop "Prometheus does not know Alertmanager"
since=$(ask http://localhost:9068/api/v1/alerts | jq -r '.data.alerts[] | select(.state == "firing") | .activeAt[11:19]')
[ -z "$since" ] || stop "OrdersFail rings (the fault began $since UTC)"
echo "the rule OrdersFail is loaded, and nothing rings"
