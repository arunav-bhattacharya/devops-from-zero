#!/bin/bash
python3 redo/brief/runs/d53/run.py redo/brief/runs/d53/film.cmds > redo/brief/runs/d53/film.log 2>&1; tail -5 redo/brief/runs/d53/film.log
