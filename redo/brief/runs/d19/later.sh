#!/bin/bash
# Step 13: why a step after a new step runs again. Step 2 copies a text, step 3 counts its words. One word more, and the old result of step 3 is wrong.
R=$(cd "$(dirname "$0")" && pwd); W=$(mktemp -d); cd "$W" || exit 1
printf 'FROM python:3.13-slim\nCOPY words.txt .\nRUN wc -w < words.txt > count.txt\n' > Dockerfile
b() { echo '$ docker build -t words .'; docker build --progress=plain --label dfz=d19 -t dfz-d19-words . 2>&1 | grep -E '^#[0-9]+ (\[[23]/3\]|CACHED|DONE)' ; echo '$ docker run --rm words cat count.txt'; docker run --rm --name dfz-d19-w dfz-d19-words cat count.txt; }
{ cat Dockerfile; echo "hammer saw drill" > words.txt; b; echo "--- no change"; b; echo "--- one more word"; echo "hammer saw drill lamp" > words.txt; b; } > "$R/later.log" 2>&1
docker rmi dfz-d19-words >/dev/null; docker image prune -f --filter label=dfz=d19 >/dev/null; rm -rf "$W"; cat "$R/later.log"
