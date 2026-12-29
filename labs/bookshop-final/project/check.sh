#!/bin/bash
# Checks each stage of the project: ./check.sh, or one group only: ./check.sh run
# Each file in checks/ prints one line and ends with 0 (pass) or another number (fail).
cd "$(dirname "$0")" || exit 2
pass=0; fail=0
for file in checks/*"${1:-}"-*.sh; do
  name=$(basename "$file" .sh); number=${name%%-*}; stage=${name##*-}
  words=$(perl -e 'alarm 90; exec @ARGV' bash "$file" 2> /dev/null); code=$?
  words=${words##*$'\n'}
  if [ $code = 0 ]; then mark=PASS; pass=$((pass + 1)); else mark=FAIL; fail=$((fail + 1)); fi
  printf '%s  %s %-10s %s\n' "$mark" "$number" "$stage" "${words:-no answer}"
done
echo "$pass pass, $fail fail"
[ $fail = 0 ]
