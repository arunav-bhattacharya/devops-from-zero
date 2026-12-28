# The commands of the film, in its order. Run it in the folder labs/payment-log (a copy):
#   sh film.sh                     macOS, or a Debian container with the folder bookshop at /var/log/bookshop
export PATH=/usr/bin:/bin:/usr/local/bin
run() { printf '\n$ %s\n' "$*"; eval "$*"; echo "(exit code $?)"; }
echo "== $(uname -s)"; grep --version | head -1; less --version 2>/dev/null | head -1
[ -d /var/log/bookshop ] && T=/var/log || T=.
run "find $T -name '*.log' -mmin -180"
cd $T/bookshop
run "wc -l payments.log"
run "grep 'order=5521' payments.log"
run "grep 5521 payments.log"
run "grep -c ERROR payments.log"
run "grep -c -i error payments.log"
run "grep -c WARN payments.log"
run "grep -c 'not started' payments.log"
run "grep -c -E 'order=[0-9]+ paid' payments.log"
run "grep 'refused|expired|timeout' payments.log"
run "grep -n -E 'refused|expired|timeout' payments.log"
run "grep -C 2 'key expired' payments.log"
echo; echo "== time of one search, 3 runs"
for n in 1 2 3; do ( time -p grep -n -E 'refused|expired|timeout' payments.log > /dev/null ) 2>&1 | grep real; done
