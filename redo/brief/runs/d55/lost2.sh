# lost2.sh LABCOPY: which lines get lost when the store or the collector stops for a short time. Each case two times, then with fluentd-request-ack
cd "$1"; n() { curl -s "localhost:20551/tickets-logs-*/_search?q=order:$1&sort=@timestamp" | jq -r '[.hits.hits[]._source.event]|join(", ")'; }
q() { docker compose "$@" >/dev/null 2>&1; }
round() {
  for i in 1 2; do o=$(( $1 + i ))
    q stop elasticsearch; curl -s -d amount=10 localhost:20550/orders/$o >/dev/null; sleep 8; q start elasticsearch; until curl -sf localhost:20551/_cluster/health >/dev/null; do sleep 2; done; sleep 60
    echo "store away for some seconds, order $o: $(n $o)"
  done
  for i in 3 4; do o=$(( $1 + i ))
    q stop fluent-bit; curl -s -d amount=10 localhost:20550/orders/$o >/dev/null; sleep 8; q start fluent-bit; sleep 50
    echo "collector away for some seconds, order $o: $(n $o)"
  done
}
echo "## as in the lab"; round 4820
sed -i '' 's/^        tag: tickets.app/        fluentd-request-ack: "true"\n        tag: tickets.app/' compose.yaml; q up -d app; sleep 3
echo "## with fluentd-request-ack: true"; round 4830
