#!/bin/zsh
# Each box of the page, one after the other, in a fresh copy of the lab. The commands come from the page itself.
P=$PWD/redo/content/lessons/d15.json; W=$2; rm -rf ${W:?}/boxes; mkdir -p $W/boxes; cp -R $1/. $W/boxes; cd $W/boxes
python3 -c 'import json,sys
for i,s in enumerate(json.load(open(sys.argv[1]))["sections"],1): open(f"box{i}.zsh","w").write(s["try"]["code"]["src"]+"\n")' $P
for i in 1 2 3 4 5 6 7; do print "=== box $i"; zsh box$i.zsh; done 2>&1
print "=== the table of part 1: a file that nobody can read, and a short line"
cp steps/1-silent.py logsum.py; mkdir logs; cp shop/access.log logs/; chmod 000 logs/access.log; uv run logsum.py; print "exit code $?"
chmod 644 logs/access.log; uv run logsum.py; (head -99 shop/access.log; echo short; tail -n +101 shop/access.log) > logs/access.log; uv run logsum.py; print "exit code $?"; print "server errors in the first 99 lines: $(head -99 shop/access.log | awk '$9 >= 500' | wc -l)"
print "=== the drill, the mistake, the quiz"
python3 -c 'import json,sys;print("import sys\nrequests,rate,limit=map(float,sys.argv[1:])\n"+json.load(open(sys.argv[1]))["drill"]["answer"]["src"])' $P > drill.py
for a in "0 0 1" "238 4.6 1" "238 4.6 5"; do python3 drill.py ${=a}; print "exit code $?"; done
uv run steps/4-report.py shop/access.log > all.txt 2>&1; cat all.txt
print -r -- 'print("3 lines skipped"); print("{}")' > w.py; python3 w.py | jq .a; print "exit code of jq $?"
sort errors.txt | uniq -c; print "exit code $?"
