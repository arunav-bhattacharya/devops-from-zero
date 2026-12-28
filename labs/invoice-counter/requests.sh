#!/usr/bin/env bash
# Show the requests in the log of the practice AWS: the status, the kind of request, and the thing in the bucket.
#   ./requests.sh new   empty the log first
#   ./requests.sh       show the requests since then
set -eu
cd "$(dirname "$0")"
if [ "${1:-}" = new ]; then : > practice/log; echo "the log is empty now"; exit 0; fi
sed -E $'s/\x1b\\[[0-9;]*m//g' practice/log |
  sed -nE 's/.*"(GET|PUT|DELETE) \/bookshop-invoices([^ ]*) HTTP[^"]*" ([0-9]+).*/\3 \1 \2/p' |
  sed -E 's/&(delimiter|encoding-type)=[^&]*//g; s/list-type=2&//' |
  while read -r status kind thing; do printf '%s %-6s %s\n' "$status" "$kind" "$thing"; done
