#!/usr/bin/env bash
# copy.sh FOLDER: a copy of labs/parcelpost with the names and the ports of this lesson (20370 to 20374), and Ansible in a folder beside it.
set -euo pipefail
W=$1; HERE=$(cd "$(dirname "$0")/../../../.." && pwd)
mkdir -p "$W"; rm -rf "$W/parcelpost"; cp -R "$HERE/labs/parcelpost" "$W/parcelpost"; cd "$W/parcelpost/emails"; rm -rf .keys .vault_pass .ansible
sed -i '' -e 's/221\([123]\)/2037\1/' compose.yaml ssh_config
sed -i '' -e 's/8081/20370/' compose.yaml parcels.sh
sed -i '' -e 's/8025/20374/' compose.yaml inbox.sh
sed -i '' -e 's/^name: parcelpost/name: dfz-d37-parcelpost/' compose.yaml
sed -i '' -e 's/parcelpost-server:1/dfz-d37-parcelpost-server:1/' compose.yaml setup.sh
export UV_TOOL_DIR="$W/tools" UV_TOOL_BIN_DIR="$W/bin"
[[ -x "$W/bin/ansible" ]] || uv tool install -q ansible-core==2.22.1
[[ -x "$W/bin/ansible-lint" ]] || uv tool install -q ansible-lint
