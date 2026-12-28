# part.sh: the days up to 60 percent, for lost.sh; and a line with a wrong type
source redo/brief/runs/d56/env.sh; python3 fill.py 60 | tail -1
curl -s -H 'Content-Type: application/json' localhost:20560/k8s-logs-$(date -u +%Y.%m.%d)/_doc -d '{"log": {"level": "INFO"}}' | jq -c '[.status, .error.reason]' | tee $R/type.log
