#!/usr/bin/env bash
# Facts of the page that the film does not show. Run: bash redo/brief/runs/d02/extra.sh > redo/brief/runs/d02/extra.log 2>&1
TOP=$(cd "$(dirname "$0")/../../../.." && pwd); W=$(mktemp -d); cd "$W" || exit 1; W=$(pwd -P)
OLD=/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin
say() { printf '\n## %s\n' "$*"; }
Z() { env -i HOME="$W" TERM=dumb PATH="$OLD" "$@" 2>&1 | sed "s#$W#~#g"; }
say "Exit code of a command that is not on the list"; Z /bin/zsh -f -c 'gh --version; echo "exit $?"'
say "A new login window, no .zprofile (only /etc/paths and /etc/paths.d)"; Z /bin/zsh -l -c 'which -a git; git --version'
say "The same with the Next steps line in .zprofile (of a test folder)"
echo >> "$W/.zprofile"; echo 'eval "$(/opt/homebrew/bin/brew shellenv zsh)"' >> "$W/.zprofile"
Z /bin/zsh -l -c 'which -a git; git --version; print -r -- ${path[1]}'
say "The link of gh"; ls -l /opt/homebrew/bin/gh | awk '{print $9,$10,$11}'
say "docker version with the engine off, then on"
env DOCKER_HOST=unix://$W/no-engine.sock docker version 2>&1 | sed "s#$W#~#g" | grep -E "^Client|^Server|Version|failed" | head; docker version | grep -E "^Client|^Server|^ *Version" | head -4
env DOCKER_HOST=unix://$W/no-engine.sock docker run --rm redis:8.10.3 true >/dev/null 2>&1; echo "docker run, engine off: exit $?"
say "check.sh with the short list, then with Homebrew, then all"
C=$TOP/labs/laptop/check.sh
Z /bin/zsh -f -c "bash $C; echo exit \$?"
bash "$C"; echo "exit $?"; bash "$C" all; echo "exit $?"
say "A virtual environment without activate, and its own .gitignore"
mkdir p; cp "$TOP"/labs/hello-devops/{app.py,test_app.py,requirements.txt,requirements-dev.txt} p/; cd p || exit 1
python3.14 -m venv .venv; cat .venv/.gitignore; .venv/bin/pip install -q --disable-pip-version-check -r requirements-dev.txt; .venv/bin/pytest -q
git init -q -b main; echo "git status with no .gitignore of the project:"; git status --short
head -1 .venv/bin/pytest | sed "s#$W#~#g"
say "The change of the lab: a new greeting, one test fails"
sed -i '' 's/"Hello, DevOps!"/"Hello, Bookshop!"/' app.py; .venv/bin/pytest -q | tail -2; sed -i '' 's/"Hello, DevOps!"/"Hello, Bookshop!"/' test_app.py; .venv/bin/pytest -q | tail -1
rm -rf "$W"
