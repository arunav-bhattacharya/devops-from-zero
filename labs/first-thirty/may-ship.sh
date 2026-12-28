#!/usr/bin/env bash
# may-ship.sh NAME [PAGE]: the first step of a pipeline.
# While an incident is open, only the worker can ship.
# Exit code 0: go on. Exit code 1: the pipeline stops here.
set -euo pipefail
who=$1 page=${2:-incident.md}
line() { sed -n "s/^$1: *//p" "$page"; }
go() { echo "GO: $1"; exit 0; }
stop() { echo "STOP: an incident is open. $1"; exit 1; }

# no page, or a page with no lead: nobody opened an incident
if [ ! -f "$page" ]; then go "no open incident"; fi
if [ -z "$(line Lead)" ]; then go "no open incident"; fi
if [ -n "$(line Over)" ]; then go "no open incident"; fi
worker=$(line Worker)
if [ -z "$worker" ]; then stop "It has no worker yet."; fi
if [ "$who" = "$worker" ]; then go "$who is the worker"; fi
stop "Only $worker ships. Ask $(line Lead)."
