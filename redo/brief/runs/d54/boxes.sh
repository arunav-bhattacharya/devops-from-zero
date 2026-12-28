#!/bin/bash
# Each box of the page, one after the other, and the commands of the lab
python3 redo/brief/runs/d54/run.py page > redo/brief/runs/d54/boxes.log 2>&1; tail -5 redo/brief/runs/d54/boxes.log
