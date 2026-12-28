#!/bin/bash
# Plays the stranger: a new commit, and the name v3 moves to it.
set -e
here=$(cd "$(dirname "$0")" && pwd)
. "$here/owner.sh"
cd "$place"
cp "$here/moved.yml" action.yml
# the second time, the commit is there already
git diff --quiet || git commit -qam "Check the links faster"
git tag -f v3 HEAD
