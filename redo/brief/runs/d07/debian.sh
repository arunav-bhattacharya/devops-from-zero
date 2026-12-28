#!/bin/bash
# The PATH of cron on Debian: one minute in python:3.13-slim (Debian 13) with the package cron.
docker run --rm --name dfz-d07-debian python:3.13-slim bash -c '
apt-get update >/dev/null 2>&1 && apt-get install -y --no-install-recommends cron >/dev/null 2>&1
head -1 /etc/os-release; useradd -m zoe; echo "* * * * * env > /tmp/e.txt" | crontab -u zoe -; cron; sleep 65; cat /tmp/e.txt'
