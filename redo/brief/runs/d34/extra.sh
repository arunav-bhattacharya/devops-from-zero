#!/bin/bash
# The test with no stand-in, and with no Docker. W=<empty folder> bash extra.sh > extra.log 2>&1
. "$(dirname "$0")/lib.sh"
copy; cd done/modules/mailer; tf init -no-color > /dev/null
echo "## the test builds for real by default (command = apply)"
for i in 1 2 3; do s=$(perl -MTime::HiRes=time -e 'print time'); show "terraform test (mock, no Docker, run $i)" nodocker test -no-color; perl -MTime::HiRes=time -e "printf \"%.1f s\n\", time-$s"; done
sed -i '' '/mock_provider/d' tests/mailer.tftest.hcl
show "terraform test (no mock, no Docker)" nodocker test -no-color
docker network create ${P}tea-mail >/dev/null
( for i in $(seq 40); do docker ps --filter name=${P}mailer --format '{{.Names}}'; sleep 0.3; done | sort | uniq -c | back > "$W/seen" ) &
show "terraform test (no mock, with Docker)" tf test -no-color; wait
echo "containers that were seen during this test:"; cat "$W/seen"; echo "after it:"; docker ps -a --filter name=${P}mailer --format '{{.Names}}'
