#!/usr/bin/env bash
# copy.sh FOLDER: a copy of labs/parcelpost with the names and the ports of this lesson (20360 to 20363), and Ansible in a folder beside it.
set -euo pipefail
W=$1; HERE=$(cd "$(dirname "$0")/../../../.." && pwd)
mkdir -p "$W"; rm -rf "$W/parcelpost"; cp -R "$HERE/labs/parcelpost" "$W/parcelpost"; cd "$W/parcelpost"
sed -i '' -e 's/220\([123]\)/2036\1/' compose.yaml ssh_config
sed -i '' -e 's/8080/20360/' compose.yaml pay.sh
sed -i '' -e 's/^name: parcelpost/name: dfz-d36-parcelpost/' compose.yaml
sed -i '' -e 's/parcelpost-server:1/dfz-d36-parcelpost-server:1/' compose.yaml setup.sh
UV_TOOL_DIR="$W/tools" UV_TOOL_BIN_DIR="$W/bin" uv tool install -q ansible-core==2.22.1
