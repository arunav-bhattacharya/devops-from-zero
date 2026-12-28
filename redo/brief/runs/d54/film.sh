#!/bin/bash
python3 redo/brief/runs/d54/run.py redo/brief/runs/d54/film.cmds > redo/brief/runs/d54/film.raw.log 2>&1; python3 redo/brief/runs/d54/clean.py; tail -3 redo/brief/runs/d54/film.log
