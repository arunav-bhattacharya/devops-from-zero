#!/usr/bin/env bash
# A small copy of the fault: this script puts the folder drawer on its own PATH.
# The terminal that started the script keeps its old PATH.
PATH="$PWD/drawer:$PATH"
hello-tool --version
echo "done"
