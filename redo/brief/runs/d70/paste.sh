#!/bin/bash
# the boxes of the page, pasted at once, on a Mac with Docker and with no model
cd "$(dirname "$0")" || exit 1
python3 paste.py > paste-no-model.log 2>&1
docker ps -a --format '{{.Names}}' | grep dfz-d70; tail -5 paste-no-model.log
