#!/usr/bin/env bash
# pay.sh: buys parcel labels, one after the other.   ./pay.sh 9
for n in $(seq 1 "${1:-9}"); do
  printf '%s  %s\n' "$n" "$(curl -s -X POST http://localhost:8080/pay)"
done
