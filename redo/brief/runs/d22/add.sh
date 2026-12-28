#!/bin/bash
# Step 18: the same small program, "add two numbers", as orders for the two kinds of processor. Needs clang and objdump (Xcode tools of the Mac).
R=$(cd "$(dirname "$0")" && pwd); W=$(mktemp -d); cd "$W" || exit 1; echo 'int add(int a, int b) { return a + b; }' > add.c
{ cat add.c; for t in aarch64:arm64 x86_64:amd64; do echo "--- ${t#*:}"; clang -target ${t%:*}-linux-gnu -O1 -c add.c -o add.o && objdump -d add.o | grep -E '^ +[0-9a-f]+:'; done; } > "$R/add.log" 2>&1; rm -rf "$W"; cat "$R/add.log"
