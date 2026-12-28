#!/usr/bin/env bash
# The mail program of the shop, as a small server on this computer. It sends nothing: it writes each email into a list.
#   ./mailer.sh start    ./mailer.sh stop
cd "$(dirname "$0")" || exit 1
case "${1:-}" in
  start)
    [ -f practice/mailer.pid ] && kill "$(cat practice/mailer.pid)" 2> /dev/null
    python mailer.py > practice/mailer.log 2>&1 &
    echo $! > practice/mailer.pid
    for _ in $(seq 50); do curl -s -o /dev/null "localhost:$MAIL_PORT" && break; sleep 0.1; done
    curl -s -o /dev/null "localhost:$MAIL_PORT" && echo "mail program: up" || { echo "mail program: NOT up, see practice/mailer.log"; exit 1; } ;;
  stop)
    [ -f practice/mailer.pid ] && kill "$(cat practice/mailer.pid)" 2> /dev/null
    rm -f practice/mailer.pid
    echo "mail program: down" ;;
  *) echo "start or stop?"; exit 2 ;;
esac
