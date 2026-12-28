#!/bin/bash
# boxes.sh: runs boxes.py on the second Mac. It uses kind create, so m2.sh keeps it there
exec python3 "$(dirname "$0")/boxes.py"
