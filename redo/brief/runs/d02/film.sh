#!/usr/bin/env bash
# The commands of the film, in its order. Clean shells: HOME is a new folder, and no file of the shell setup is read.
# Run: bash redo/brief/runs/d02/film.sh > redo/brief/runs/d02/film.log 2>&1
TOP=$(cd "$(dirname "$0")/../../../.." && pwd); W=$(mktemp -d); cd "$W" || exit 1; W=$(pwd -P); mkdir -p "$W/hello-devops"
OLD=/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin
# shell PATH: reads commands, one on each line, and writes each command with "$ " in front of its output, as a terminal does.
shell() { awk -v q="'" '/^cd /{print;next} {c=$0; gsub(q, q "\\" q q, c); print "print -r -- " q "$ " c q; print $0 " 2>&1"}' | env -i HOME="$W" TERM=dumb PATH="$1" PIP_DISABLE_PIP_VERSION_CHECK=1 LANG=en_US.UTF-8 /bin/zsh -f 2>&1 | sed "s#$W#~#g"; }
say() { printf '\n## %s\n' "$*"; }

say "The open window: the short list of folders"
shell $OLD <<'Z'
gh --version
kind --version
git --version
/usr/bin/python3 --version
ls /opt/homebrew/bin/gh
/opt/homebrew/bin/gh --version
echo $PATH
which gh
which -a git
Z
say "A setup script in the same window: it finds the tools, the window does not"
cat > setup.sh <<'S'
eval "$(/opt/homebrew/bin/brew shellenv bash)"
gh --version
echo "done"
S
shell $OLD <<'Z'
bash setup.sh
gh --version
Z
say "The repair in the open window"
shell $OLD <<'Z'
/opt/homebrew/bin/brew shellenv zsh
eval "$(/opt/homebrew/bin/brew shellenv zsh)"
echo $PATH
gh --version
which gh
which -a git
git --version
kind --version
python3.14 --version
docker --version
Z
say "A new login window with only /etc/paths and /etc/paths.d/homebrew (no .zprofile): Homebrew is at the end"
env -i HOME="$W" TERM=dumb /bin/zsh -l -c 'print -r -- $PATH | tr ":" "\n" | grep -n -E "^/usr/bin$|^/opt/homebrew/bin$|^/usr/local/bin$"; which gh; which -a git' 
say "Docker: the version answers without an engine, the container does not"
env DOCKER_HOST=unix://$W/no-engine.sock docker --version
env DOCKER_HOST=unix://$W/no-engine.sock docker run --rm redis:8.10.3 redis-server --version 2>&1 | sed "s#$W#~#g"; echo "exit ${PIPESTATUS[0]}"
for i in 1 2 3; do docker run --rm --name dfz-d02-$i redis:8.10.3 redis-server --version; done
docker run --rm --name dfz-d02-os redis:8.10.3 uname -s; uname -s
say "The project"
cp "$TOP"/labs/hello-devops/{app.py,test_app.py,requirements.txt,requirements-dev.txt,.gitignore} hello-devops/
cd hello-devops || exit 1; W2=$W/hello-devops
shell $OLD <<'Z'
cd ~/hello-devops
ls -A
pytest -q
python3.14 -m venv .venv
source .venv/bin/activate
echo $PATH
which python
python --version
pip install -r requirements-dev.txt | tail -2
pytest -q
pytest -q
pytest -q
pip list
deactivate
pytest -q
Z
say "The app (port 20020 here, 8000 in the film; the name of the computer is changed)"
( . .venv/bin/activate; PORT=20020 python app.py > ../app.log 2>&1 & echo $! > ../pid ); sleep 3
curl -s localhost:20020/ | sed "s/$(hostname)/mia-laptop/"; curl -s localhost:20020/ | sed "s/$(hostname)/mia-laptop/"; curl -s localhost:20020/healthz
kill "$(cat ../pid)"; sed -E 's/\x1b\[[0-9;]*m//g; s#http://(192|10|172)\.[0-9.]+#http://(address of the laptop)#' ../app.log
say "Git, and a remote in a folder of the same disk (no account)"
export GIT_CONFIG_GLOBAL=$W/gitconfig GIT_CONFIG_SYSTEM=/dev/null
git config --global user.name "Mia"; git config --global user.email "mia@example.com"
R() { { printf "$ %s\n" "$*"; "$@" 2>&1; } | sed "s#$W#~#g"; }
R git init -b main; R git status --short; R git add .; R git status --short; R git commit -m "First version"; R git remote -v
R git init --bare "$W/shelf.git" -b main; R git remote add origin "$W/shelf.git"; R git remote -v; R git push -u origin main; R git status -sb
R git ls-remote origin; R git log --oneline
echo '$ gh repo create without a sign-in'
env -i HOME="$W" PATH=/opt/homebrew/bin:/usr/bin:/bin GH_CONFIG_DIR="$W/gh" gh repo create hello-devops --public --source=. --push; echo "exit $?"
env -i HOME="$W" PATH=/opt/homebrew/bin:/usr/bin:/bin GH_CONFIG_DIR="$W/gh" gh auth status; echo "exit $?"
rm -rf "$W"
