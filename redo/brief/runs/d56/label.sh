# label.sh: two labels that do not go together in one index
source redo/brief/runs/d56/env.sh; S=localhost:20560; J='Content-Type: application/json'
{ curl -s -X PUT "$S/label-test/_doc/1" -H "$J" -d '{"labels": {"app": "tickets"}}' | jq -c '[.status, .result]'
curl -s -X PUT "$S/label-test/_doc/2" -H "$J" -d '{"labels": {"app.kubernetes.io/name": "tickets"}}' | jq -c '[.status, .error.reason]'
curl -s -X DELETE "$S/label-test"; } 2>&1 | tidy | tee $R/label.log
