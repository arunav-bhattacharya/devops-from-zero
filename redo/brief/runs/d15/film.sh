#!/bin/zsh
# Each command of the film, in the order of the story. Run: zsh redo/brief/runs/d15/film.sh LAB_FOLDER WORK_FOLDER
LAB=$1; W=$2; rm -rf ${W:?}/log-report; mkdir -p $W/log-report; cp -R $LAB/. $W/log-report; cd $W/log-report
export UV_NO_PROGRESS=1
r() { print -r -- "\$ $1"; eval "$1"; code=$?; print -r -- "[exit code $code]"; print }
print "== 1-silent.py"; cp steps/1-silent.py logsum.py
r 'uv run logsum.py'; r 'ls logs/access.log'
print "== 2-crash.py"; cp steps/2-crash.py logsum.py
r 'uv run logsum.py'
print "== 3-named.py"; cp steps/3-named.py logsum.py
r 'uv run logsum.py'; r 'uv run logsum.py > report.txt'; r 'cat report.txt'; r 'wc -c report.txt'; r 'uv run logsum.py 2> messages.txt'; r 'cat messages.txt'
print "== 4-report.py"; cp steps/4-report.py logsum.py
r 'uv run logsum.py logs/access.log'
r 'uv run logsum.py shop/access.log'
r 'uv run logsum.py shop/access.log --max-error-rate 5'
r 'uv run logsum.py shop/access.log > report.txt'; r 'cat report.txt'
r 'touch empty.log'; r 'uv run logsum.py empty.log'
r 'uv run logsum.py shop/access.log --max-error-rate 5 --json'
r 'uv run logsum.py shop/access.log --max-error-rate 5 --json | jq .server_errors'
r 'uv run logsum.py shop/access.log --json | jq .server_errors'
r 'uv run logsum.py logs/access.log --json | jq .server_errors'
r 'set -o pipefail'
r 'uv run logsum.py logs/access.log --json | jq .server_errors'
r 'set +o pipefail'
r 'uv run logsum.py'; r 'uv run logsum.py --help'; r 'uv run logsum.py shop/access.log --max-error-rate five'
r 'uv run nofile.py'
r 'awk '"'"'$9 >= 500'"'"' shop/access.log | wc -l'
r 'awk '"'"'$9 >= 500'"'"' logs/access.log | wc -l'
r 'awk '"'"'$9 >= 500 {print $9, $7}'"'"' shop/access.log | sort | uniq -c | sort -rn'
r 'grep -c " 50[0-9] " shop/access.log'
cp shop/access.log mixed.log; print 'log rotated' >> mixed.log
r 'uv run logsum.py mixed.log --max-error-rate 5'
r 'mkdir -p locked; cp shop/access.log locked/a.log; chmod 000 locked/a.log; uv run logsum.py locked/a.log'
chmod 644 locked/a.log
