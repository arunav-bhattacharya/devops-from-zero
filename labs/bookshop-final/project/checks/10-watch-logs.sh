#!/bin/bash
# The store of the logs has lines of the shop from the last five minutes.
. checks/lib.sh
lines=$(ask -G http://localhost:3168/loki/api/v1/query --data-urlencode \
  'query=sum(count_over_time({app="bookshop"}[5m]))' | jq -r '.data.result[0].value[1] // 0')
[ "${lines:-0}" -gt 0 ] || stop "Loki has no line of the last five minutes"
echo "Loki has $lines lines of the last five minutes"
