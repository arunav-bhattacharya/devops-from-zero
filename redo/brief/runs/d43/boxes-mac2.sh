#!/bin/bash
# On the second Mac: V=n gives other names, and the log comes back.
V=n bash "$(dirname "$0")/boxes.sh" > "$(dirname "$0")/boxes-2.log" 2>&1
