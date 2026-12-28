#!/bin/bash
# The checker: the boxes and the lab of the page. The second Mac has no aws command, so run it here. Log: boxes-check.log
O=$PWD/redo/brief/runs/d35; export W=$(mktemp -d); export UV_CACHE_DIR=${UV_CACHE_DIR:-$W/uv}
bash "$O/boxes.sh" > "$O/boxes-check.log" 2>&1; rm -rf "$W"
