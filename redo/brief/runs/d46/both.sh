#!/bin/bash
# All runs of d46, one after the other: the film with three nodes, then the boxes of the page with one node.
cd "$(dirname "$0")"; bash film.sh; python3 ../../gen/d46.py > page.txt 2>&1; bash boxes.sh; rm -f page.txt
