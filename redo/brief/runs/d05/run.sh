#!/bin/bash
# run.sh SHELL FILE: run each command of FILE (an empty line between two commands) in this folder, and print it with its output.
sh=$1; cmd=""
one() { [ -z "$cmd" ] && return; echo "\$ $cmd"; "$sh" -c "$cmd" 2>&1; code=$?; [ $code -ne 0 ] && echo "[exit code $code]"; cmd=""; echo; }
while IFS= read -r l || [ -n "$l" ]; do if [ -z "$l" ]; then one; else cmd="${cmd:+$cmd
}$l"; fi; done < "$2"; one
