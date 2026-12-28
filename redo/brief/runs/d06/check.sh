#!/bin/bash
# The run of the fresh checker: two boxes and the task again.
export HOME=$(mktemp -d)   # never the real home folder
cd "$(dirname "$0")" || exit 1
bash up.sh && python3 session.py dfz-d06-bookshop check.cmds > check.log
docker rm -f dfz-d06-bookshop >/dev/null; docker rmi dfz-d06-bookshop-server:1 >/dev/null
