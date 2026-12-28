#!/bin/bash
# All runs of d82, one cluster after the other.
cd "$(dirname "$0")"; for s in ${*:-film grace more boxes low}; do bash $s.sh; done
