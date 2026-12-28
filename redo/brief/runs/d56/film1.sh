# film1.sh: from the file on the node to the line with a name, then one error in one piece
source redo/brief/runs/d56/env.sh; S=localhost:20560 P=localhost:20561
{ date -u; W=dfz-d56-train-tickets-worker
say docker exec $W ls /var/log/containers
say "docker exec $W sh -c 'ls -lL /var/log/containers/tickets*; readlink -f /var/log/containers/tickets*; cat /var/log/containers/tickets*'"
say "kubectl get --raw /api/v1/nodes/$W/proxy/configz | jq -c '.kubeletconfig | {containerLogMaxSize, containerLogMaxFiles}'"
say helm upgrade --install fluent-bit fluent/fluent-bit -n logging --create-namespace --version 0.59.1 -f fluent-bit-values.yaml
time say kubectl -n logging rollout status ds/fluent-bit
say kubectl -n logging get pods -o wide
say kubectl -n logging get daemonset
sleep 20
say "kubectl -n logging logs ds/fluent-bit --tail 8 | cut -c1-300"
say "curl -s '$S/_cat/indices/k8s-logs-*?v'"
for n in 4820 4821 4822 4823; do say curl -s -d seat=12A $P/orders/$n; done
sleep 12
say "curl -s '$S/k8s-logs-*/_search?q=seat:12A&size=20&sort=@timestamp' | jq -c '.hits.hits[]._source | [.\"@timestamp\", .event, .order, .kubernetes.pod_name, .kubernetes.host]'"
say "curl -s '$S/k8s-logs-*/_search?q=order:4820' | jq '.hits.hits[0]'"
say curl -s -d seat=99Z $P/orders/4830
sleep 12
say "curl -s '$S/k8s-logs-*/_search?q=log:Traceback' | jq '.hits.total.value, .hits.hits[]._source.log'"
say "curl -s '$S/k8s-logs-*/_count?q=kubernetes.container_name:shop' | jq .count"
say "curl -s '$S/k8s-logs-*/_search?q=kubernetes.container_name:shop&size=50&sort=@timestamp' | jq -c '.hits.hits[]._source | [.\"@timestamp\", .event, .log]'"
say "curl -s '$S/_cat/indices?v'"; say "curl -s '$S/_cat/allocation?v'"
docker stats --no-stream | grep d56; kubectl -n logging exec deploy/elasticsearch -- cat /sys/fs/cgroup/memory.current /sys/fs/cgroup/memory.stat | head -8; } 2>&1 | tidy | tee $R/film1.log
