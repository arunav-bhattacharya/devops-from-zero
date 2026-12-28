#!/bin/bash
# The two runs that need Docker, one after the other
bash "$(dirname "$0")/prom.sh"; bash "$(dirname "$0")/sql.sh"
