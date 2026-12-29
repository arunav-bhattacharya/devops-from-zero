# Two short names for all checks. k is kubectl for this cluster only.
k() { kubectl --context kind-bookshop-final --request-timeout=10s "$@"; }
stop() { echo "$*"; exit 1; }
ask() { curl -fs --max-time 10 "$@"; }
