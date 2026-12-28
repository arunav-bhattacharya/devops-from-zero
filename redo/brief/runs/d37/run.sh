#!/usr/bin/env bash
# run.sh WORKFOLDER LIST NAME: fresh servers, then each command of LIST.cmds. The output without paths and without the DSA and callback warnings goes to NAME.log.
# In a list, EDIT name = edit.py name (a change in the editor), LOCK = the command ansible-vault encrypt_string --prompt with its two answers, and then the locked text goes into group_vars/web.yml.
set -uo pipefail
W=$1; H=$(cd "$(dirname "$0")" && pwd); T=$(cd "$H/../../../.." && pwd)
bash "$H/copy.sh" "$W"; docker rm -f $(docker ps -aq --filter name=dfz-d37-) > /dev/null 2>&1; cd "$W/parcelpost/emails"; export PATH="$W/bin:$PATH" UV_TOOL_DIR="$W/tools" UV_TOOL_BIN_DIR="$W/bin" PYTHONWARNINGS=ignore; trap './setup.sh down > /dev/null 2>&1' EXIT
./setup.sh || exit 1
sed -e "s|^EDIT |python3 $H/edit.py |" -e "s|^LOCK\$|python3 $H/hidden.py mail_password practice-mail-two -- ansible-vault encrypt_string --prompt > ../lock.txt; cat ../lock.txt; python3 $H/paste.py ../lock.txt|" "$H/$2.cmds" > "$W/$2.cmds"
python3 "$T/redo/tools/runbox.py" d37 . "$W/$2.cmds" 2>&1 < /dev/null | sed -e '/DSA /d' -e '/asymmetric.dsa/d' -e '/oneline/d' -e '/^tree$/d' -e '/\] tree has been/d' -e '/DEPRECATION WARNING/d' -e '/Deprecation warnings can/d' -e "s|/private$W|<work>|g; s|$W|<work>|g; s|$H/||g" -e 's|[^ ]*/.ansible/tmp/[^ ]*/|<temporary>/|' -e '/cannot be used for caching/d' -e '/for caching.$/d' -e '/cache_dir = /d' -e '/^Origin: <unknown>/d' -e 's|/var/folders/[^ ]*/|<temporary>/|g' -e "s|$HOME|~|g" > "$H/$3.log"
