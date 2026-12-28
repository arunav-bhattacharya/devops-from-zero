#!/bin/bash
# The run of the fresh checker: the line numbers of the errors, and two boxes again.
export HOME=$(mktemp -d)   # never the real home folder
cd "$(dirname "$0")" || exit 1
bash up.sh && python3 session.py dfz-d07-bookshop check.cmds > check.log
bash down.sh image >/dev/null
