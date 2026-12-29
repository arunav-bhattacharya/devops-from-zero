#!/bin/bash
# A clean copy from the Git server has your last commit, and its tests pass.
. checks/lib.sh
box=$(mktemp -d); trap 'rm -rf "$box"' EXIT
git clone -q http://localhost:8069/bookshop.git "$box/copy" || stop "the Git server does not answer"
[ -n "$(git -C "$box/copy" log --oneline -1)" ] || stop "nothing is pushed"
[ -z "$(git status --porcelain)" ] || stop "a change on the laptop has no commit"
git fetch -q; [ "$(git rev-list --count origin/main..main)" = 0 ] || stop "a commit is not pushed"
cd "$box/copy" && uv venv -q --python 3.13 .venv && uv pip install -q --python .venv -r shop/requirements-dev.txt
cd shop && ../.venv/bin/pytest -q -p no:cacheprovider > "$box/log" || stop "the tests fail in a clean copy"
echo "a clean copy passes $(grep -o '[0-9]* passed' "$box/log" | cut -d' ' -f1) tests"
