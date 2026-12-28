# Facts for the tables of the page. Run it in a copy of labs/payment-log, or in a container with the copy at /l.
export PATH=/usr/bin:/bin:/usr/local/bin
run() { printf '\n$ %s\n' "$*"; eval "$*"; echo "(exit code $?)"; }
echo "== $(uname -s)"; cd bookshop
run "find . -name '*.log' -mmin -180"
run "find . -name '*.log' -mtime +0"
run "find . -name '*.log' -size +1M"
run "grep -r -l 'order=5521' ."
run "find . -name *.log"
run "grep -c 'refused' payments.log"
run "grep -c 'Refused' payments.log"
run "grep -n -E 'refused|expired|timeout' *.log"
gzip -c payments.log > day.log.gz
run "zgrep -c 'key expired' day.log.gz"
run "grep -c 'key expired' day.log.gz"
rm day.log.gz
echo; echo "== rotation: the file gets a new name, and a new file with the old name starts"
cd "$(mktemp -d)"      # not in the folder that Docker shares with the Mac: there, tail does not hear of a change
for o in -f -F; do
  echo first > app.log; tail -n 1 $o app.log > seen.txt 2>&1 & P=$!
  sleep 1; mv app.log app.log.1; sleep 1; echo "line in the new file" > app.log; sleep 3; echo "a later line" >> app.log; sleep 2; kill $P; wait $P 2>/dev/null
  echo "tail $o shows:"; cat seen.txt; rm -f app.log app.log.1 seen.txt
done
