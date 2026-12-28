#!/usr/bin/env bash
# start.sh SERVICE TEAM: turns a fresh copy of the template into a new service.
# Example: ./start.sh parcel-photo delivery
set -euo pipefail
cd "$(dirname "$0")"
service=${1:-} team=${2:-}
for word in "$service" "$team"; do
  if [[ ! $word =~ ^[a-z][a-z0-9-]*$ ]]; then
    echo "Usage: ./start.sh SERVICE TEAM   (small letters, digits and -)"
    exit 2
  fi
done
files=(app.py test_app.py catalog-info.yaml chart)
grep -rlE "parcel-track|my-team" "${files[@]}" |
  xargs perl -pi -e "s/parcel-track/$service/g; s/my-team/$team/g"
mv chart/parcel-track "chart/$service"
rm start.sh
echo "$service belongs to the team $team now. Next: ./check.sh"
