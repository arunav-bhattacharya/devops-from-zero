#!/usr/bin/env bash
# Asks Cloudbird for many boarding passes, 8 at the same time, and counts the answers.
# Use: ./load.sh [number of passes]     The address is http://localhost:8080, or the variable CLOUDBIRD.
passes=${1:-300}
address=${CLOUDBIRD:-http://localhost:8080}

seq "$passes" | xargs -P 8 -I {} \
  curl -s -o /dev/null -w '%{http_code}\n' --max-time 20 "$address/pass" 2>/dev/null |
  sort | uniq -c | awk '
    $2 == "200" { print $1 " passes arrived"; next }
    $2 == "000" { print $1 " got no answer"; next }
                { print $1 " got the error " $2 }'
