# The solution of the task of the lesson. Run it in the folder bookshop, on macOS and in a Debian container.
export PATH=/usr/bin:/bin:/usr/local/bin
run() { printf '\n$ %s\n' "$*"; eval "$*"; echo "(exit code $?)"; }
echo "== $(uname -s)"
run "grep -c 'bank is slow' payments.log"
run "grep -c -E 'yes in 2[0-9]{3} ms$' payments.log"
run "grep 'order=1500 ' payments.log"
run "grep -n -m 1 -B 2 'bank timeout' payments.log"
