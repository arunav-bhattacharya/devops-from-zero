#!/bin/bash
# waits until the first script is finished, then starts the second one: both use the same cluster name and port
cd "$(dirname "$0")"; while pgrep -f serverloss.sh >/dev/null; do sleep 2; done; ./night.sh > night.log 2>&1
