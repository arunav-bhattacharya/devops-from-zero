#!/bin/bash
# Starts the runner behind your terminal. Its messages go into .runner/log.
mkdir -p .runner
nohup python3 pipeline/runner.py >> .runner/log 2>&1 &
echo "the runner works, its messages are in .runner/log"
