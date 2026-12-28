#!/bin/bash
# Plays the owner, who repairs the project: v3 goes back to the good commit.
set -e
here=$(cd "$(dirname "$0")" && pwd)
. "$here/owner.sh"
cd "$place"
git tag -f v3 HEAD~1
