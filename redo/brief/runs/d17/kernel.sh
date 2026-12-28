#!/bin/bash
# The ground of step 8 and of the page: two processes ask for the same file name, and the kernel gives two files. One kernel for the two.
cd "$(dirname "$0")" || exit 1
{
for v in 3.10 3.14; do echo "\$ docker run --rm python:$v-slim /usr/local/bin/python3 --version"; docker run --rm --name dfz-d17-k python:$v-slim /usr/local/bin/python3 --version; done
for v in 3.10 3.14; do echo "\$ docker run --rm python:$v-slim uname -r"; docker run --rm --name dfz-d17-k python:$v-slim uname -r; done
echo "\$ docker run --rm python:3.14-slim ls /usr/bin/python3.10"; docker run --rm --name dfz-d17-k python:3.14-slim ls /usr/bin/python3.10
} > kernel.log 2>&1
cat kernel.log
