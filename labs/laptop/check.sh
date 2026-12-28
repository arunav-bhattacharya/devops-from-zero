#!/usr/bin/env bash
# Ask each tool for its version. Nothing on your computer changes.
#   bash check.sh          the tools that you need now
#   bash check.sh all      also the tools for later lessons
# The exit code is 0 when each tool answers, and 1 when one does not.
missing=0

check() {   # check NAME COMMAND...
  name=$1; shift
  if out=$("$@" 2>/dev/null); then
    printf 'ok       %-11s %s\n' "$name" "$(printf '%s\n' "$out" | head -n 1)"
  else
    printf 'MISSING  %-11s %s\n' "$name" "$1 $2"
    missing=1
  fi
}

check git        git --version
check gh         gh --version
check python     python3.14 --version
check kind       kind --version
check docker     docker --version
check engine     docker version --format 'the engine answers: {{.Server.Version}}'

if [ "${1:-}" = "all" ]; then
  check uv         uv --version
  check jq         jq --version
  check kubectl    kubectl version --client
  check helm       helm version --short
  check terraform  terraform version
  check java       java --version
  check multipass  multipass version
fi

exit "$missing"
