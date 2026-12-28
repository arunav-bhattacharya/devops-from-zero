#!/bin/bash
cd "$(dirname "$0")"; for s in ${@:-film more}; do bash $s.sh; done
