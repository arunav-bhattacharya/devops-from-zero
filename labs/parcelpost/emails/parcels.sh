#!/usr/bin/env bash
# parcels.sh: three customers bring a parcel, one after the other.
n=4821
for name in Ingrid Oscar Lena; do
  curl -s -d "name=$name&number=PP-$n" http://localhost:8081/parcel
  n=$((n + 1))
done
