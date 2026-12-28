#!/bin/bash
# The film again, then each box of the page
bash redo/brief/runs/d53/film.sh; python3 redo/brief/runs/d53/run.py page > redo/brief/runs/d53/boxes.log 2>&1; tail -5 redo/brief/runs/d53/boxes.log
