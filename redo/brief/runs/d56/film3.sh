# film3.sh: the rule with an age, the template for new indices, and the old indices
source redo/brief/runs/d56/env.sh; S=localhost:20560; D=$(date -u +%Y.%m.%d); J="-H 'Content-Type: application/json'"
list="curl -s '$S/_cat/indices/k8s-logs-*?h=index,store.size&s=index'"
{ date -u; say "$list"
say "curl -s -X PUT $S/_ilm/policy/seven-days $J -d @seven-days.json"; echo
say "curl -s -X PUT $S/_index_template/k8s-logs $J -d @template.json"; echo
sleep 30; echo "## the old indices have no rule"; say "$list"
say "curl -s '$S/k8s-logs-*/_ilm/explain' | jq -c '.indices[] | {index, managed}'"
say "curl -s -X PUT '$S/k8s-logs-*/_settings' $J -d @old-indices.json"; echo
for i in $(seq 12); do echo "$(date -u +%T) $(curl -s "$S/_cat/indices/k8s-logs-*?h=index" | wc -l) indices, disk $(curl -s "$S/_cat/allocation?h=disk.percent" | head -1)"; sleep 5; done
say "$list"; say "curl -s '$S/_cat/allocation?v&h=node,disk.percent'"
say "curl -s '$S/k8s-logs-*/_ilm/explain' | jq -c '.indices[] | {index, age, phase}'"
echo "## a new index gets the rule and the types"; N=k8s-logs-$(date -u -v+1d +%Y.%m.%d)
say "curl -s -X PUT $S/$N"; echo; say "curl -s $S/$N/_settings | jq -c '.[].settings.index | {lifecycle, number_of_replicas}'"; say "curl -s $S/$N/_mapping | jq -c '.[].mappings.properties'"; say "curl -s -X DELETE $S/$N"; echo
} 2>&1 | tidy | tee $R/film3.log
