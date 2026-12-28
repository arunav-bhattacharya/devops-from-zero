#!/usr/bin/env bash
# check.sh: all checks of this service with one command. The pipeline runs it too.
# PASS, FAIL, or SKIP when a tool is not on this computer.
# shellcheck disable=SC2329
set -uo pipefail
cd "$(dirname "$0")" || exit 1
name=$(sed -n 's/^NAME = "\(.*\)"$/\1/p' app.py)
failed=0

check() {
  local title=$1 tool=$2 out
  shift 2
  if ! command -v "$tool" >/dev/null; then
    echo "SKIP  $title ($tool is not here)"
  elif out=$("$@" 2>&1); then
    echo "PASS  $title"
  else
    echo "FAIL  $title"
    sed '/^$/d; s/^/      /' <<<"$out"
    failed=1
  fi
}

team_is_set() {
  if grep -rn "my-[t]eam" chart catalog-info.yaml; then
    return 1
  fi
}

chart_is_good() {
  helm lint --quiet "chart/$name" || return 1
  if command -v kubeconform >/dev/null; then
    helm template "chart/$name" | kubeconform -strict
  fi
}

check "tests" python3 python3 -B -m unittest -q
check "scripts" shellcheck shellcheck ./*.sh
check "workflow" actionlint actionlint .github/workflows/check.yml
check "team name" grep team_is_set
check "chart" helm chart_is_good
exit $failed
