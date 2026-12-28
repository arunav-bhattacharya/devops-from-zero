#!/bin/bash
# Makes the practice project octo-org/link-check beside the shop, with the
# version name v3. The author and the date are fixed, so the ids are the
# same on each computer.
set -e
here=$(cd "$(dirname "$0")" && pwd)
. "$here/owner.sh"
rm -rf "$place"
mkdir -p "$place"
cd "$place"
git init -q -b main
git config core.pager cat   # Git prints its answer directly. The reader less can wait, or take a letter of the next pasted line
cp "$here/good.yml" action.yml
git add action.yml
git commit -qm "Check the links"
git tag v3
echo "octo-org/link-check is ready. v3 is the commit $(git rev-parse v3)"
