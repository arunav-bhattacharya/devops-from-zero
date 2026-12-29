#!/bin/bash
# Prometheus gets numbers from each copy of the shop.
. checks/lib.sh
want=$(k -n shop get deployment bookshop -o jsonpath='{.spec.replicas}')
got=$(ask -G http://localhost:9068/api/v1/query --data-urlencode 'query=count(up{job="bookshop"} == 1)' |
  jq -r '.data.result[0].value[1] // 0')
[ "${got:-0}" -ge "${want:-1}" ] || stop "numbers from ${got:-0} copies of the shop"
paid=$(ask -G http://localhost:9068/api/v1/query --data-urlencode \
  'query=sum(rate(bookshop_orders_total{result="paid"}[1m])) * 60' | jq -r '.data.result[0].value[1] // "0"')
printf '%s copies answer, %.0f paid orders in the last minute\n' "$got" "$paid"
