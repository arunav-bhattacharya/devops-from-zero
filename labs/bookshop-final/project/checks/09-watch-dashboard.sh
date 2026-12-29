#!/bin/bash
# Each graph of the dashboard gets values.
. checks/lib.sh
page=$(ask http://localhost:3068/api/dashboards/uid/bookshop) || stop "Grafana does not show the page Bookshop"
count=0
while read -r query; do
  ask -G http://localhost:3068/api/datasources/proxy/uid/prometheus/api/v1/query --data-urlencode "query=$query" |
    jq -e '.data.result | length > 0' > /dev/null || stop "no values for: $query"
  count=$((count + 1))
done < <(jq -r '.dashboard.panels[] | select(.type == "timeseries") | .targets[0].expr' <<< "$page")
echo "all $count graphs of the page Bookshop have values"
