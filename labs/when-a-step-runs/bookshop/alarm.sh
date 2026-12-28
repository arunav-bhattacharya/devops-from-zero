#!/usr/bin/env bash
# Sends one line of text to a phone. With no ALARM_URL, it only prints the line.
set -eu
echo "ALARM: $1"
if [ -n "${ALARM_URL:-}" ]; then
  curl -fsS --max-time 20 --data "$1" "$ALARM_URL"
fi
