#!/bin/bash
# clean.sh < raw print of run.py > a log: takes out the lines of the image build and the middle states of Docker Compose.
grep -vE '^#[0-9]+ |^ (Image|Network|Volume) |^ Container .* (Creating|Created|Starting|Waiting|Restarting|Running|Recreate|Recreated) *$' | cat -s
