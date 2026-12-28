#!/usr/bin/env bash
# run.sh WORKFOLDER LIST NAME: fresh servers, then each command of LIST.cmds. The output without paths and without the DSA warning goes to NAME.log.
set -uo pipefail
W=$1; H=$(cd "$(dirname "$0")" && pwd); T=$(cd "$H/../../../.." && pwd)
bash "$H/copy.sh" "$W"; cd "$W/parcelpost"; export PATH="$W/bin:$PATH" UV_TOOL_DIR="$W/tools" UV_TOOL_BIN_DIR="$W/bin"; trap './setup.sh down > /dev/null 2>&1' EXIT
./setup.sh || exit 1
python3 "$T/redo/tools/runbox.py" d36 . "$H/$2.cmds" 2>&1 | sed -e '/CryptographyDeprecationWarning/d' -e '/primitives.asymmetric.dsa import/d' -e "s|/private$W|<work>|g; s|$W|<work>|g" -e '/^+[A-Za-z0-9+\/=]\{16,64\}$/d' > "$H/$3.log"
