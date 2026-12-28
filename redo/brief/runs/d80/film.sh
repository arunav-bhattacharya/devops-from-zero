#!/usr/bin/env bash
# Runs each command of the film, in its order, and prints it with its output. HOME must be a scratch folder. Ports 20800 and 20801.
cd "$(dirname "$0")/../../../../labs/tea-orders" || exit 1
export PORT="${PORT:-20800}" MAIL_PORT="${MAIL_PORT:-20801}"
r() { echo "\$ $*"; "$@"; }
s() { echo; echo "## step $1"; }
s 3; r ./practice.sh || exit 1; source practice/env
r python order_direct.py ingrid
s 4; r ./mailer.sh start; r python order_direct.py ingrid; r python look.py payments
s 9; echo '$ echo $AWS_ENDPOINT_URL'; echo "$AWS_ENDPOINT_URL"
EMAILS=$(aws sqs create-queue --queue-name emails --attributes VisibilityTimeout=10 --query QueueUrl --output text); echo '$ echo $EMAILS'; echo "$EMAILS"
s 11; r python empty.py; r ./mailer.sh stop; r python order.py ingrid; r python look.py queue
s 12; r ./mailer.sh start; r python worker.py; r python look.py emails queue
s 14; python empty.py; python order.py ingrid > /dev/null; r ./take.sh; r ./take.sh; r sleep 10; r ./take.sh
s 15; r python empty.py; r python order.py ingrid; r python worker.py --die; r python worker.py; r python look.py emails
s 17; python empty.py; python order.py ingrid > /dev/null; (python worker.py --slow 15 2>&1 | sed 's/^/A  /') & sleep 2; python worker.py --seconds 13 2>&1 | sed 's/^/          B  /'; wait $!; python look.py emails
s 20; r python empty.py; r python order.py ingrid; r python worker_once.py --die; r python worker_once.py; r python look.py emails
s 22; r python empty.py; r python order_key.py 4711 ingrid; r python order_key.py 4711 ingrid; r python look.py payments
s 23; r python empty.py; r python order.py otto.example.com; r python worker.py --seconds 35
s 24; r aws sqs create-queue --queue-name emails-failed --query QueueUrl --output text; r aws sqs set-queue-attributes --queue-url "$EMAILS" --attributes file://failed.json; r python worker.py; r python look.py queue
s 25; r python repair.py 4711 otto@example.com; r python worker_once.py; r python look.py emails queue
for n in 1 2 3; do s "28, run $n"; python empty.py; (sleep 3; python order.py ingrid > /dev/null; python order.py otto@example.com > /dev/null; sleep 9; python order.py nina > /dev/null) & r python cloud.py --seconds 20; wait; done
s 32; r python empty.py; r ./mailer.sh stop; r python order_key.py 4711 ingrid; r python order_key.py 4711 ingrid; r ./mailer.sh start; r python worker_once.py; r python look.py
r ./practice.sh stop
