#!/bin/bash
cd "$(dirname "$0")"; python3 paste.py > paste.log 2>&1; docker ps -a --format '{{.Names}}' | grep dfz-d76 >> paste.log; true
