#!/bin/bash
# boxes.sh LOG: all boxes of the page, on the second Mac. It also prints the log, because another copy of the folder can remove it there
D=$PWD/redo/brief/runs/d52; mkdir -p $D; bash $D/box.sh ${1:-boxes.log}; cat $D/${1:-boxes.log}
