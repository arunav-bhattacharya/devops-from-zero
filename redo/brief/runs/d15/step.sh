#!/bin/zsh
# A step of a pipeline, as GitHub starts it: bash -e FILE (no "shell" key) and bash --noprofile --norc -eo pipefail FILE ("shell: bash").
LAB=$1; W=$2; rm -rf ${W:?}/step; mkdir -p $W/step; cp -R $LAB/. $W/step; cd $W/step; cp steps/4-report.py logsum.py
t() { print -r -- "$1" > step.sh; for sh in "bash -e" "bash --noprofile --norc -eo pipefail"; do print -r -- "--- $sh  <<  $1"; ${=sh} step.sh; print "exit code $?"; done; print }
t 'uv run logsum.py shop/access.log --max-error-rate 5'
t 'uv run logsum.py shop/access.log'
t 'uv run logsum.py logs/access.log'
t 'uv run logsum.py logs/access.log --json | jq .server_errors'
t 'uv run logsum.py shop/access.log --json | jq .server_errors'
cp steps/1-silent.py logsum.py; t 'uv run logsum.py'
