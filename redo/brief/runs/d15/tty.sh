#!/bin/zsh
# The same runs in a real terminal (Python makes a pseudo terminal): there, the report comes first and the message second.
# After that: the task of the lesson, a log that nobody can read.
LAB=$1; W=$2; rm -rf ${W:?}/tty; mkdir -p $W/tty; cp -R $LAB/. $W/tty; cd $W/tty; cp steps/4-report.py logsum.py
for n in 1 2 3; do for c in 'uv run logsum.py shop/access.log' 'uv run logsum.py shop/access.log --max-error-rate 5' 'uv run logsum.py logs/access.log'; do
  print "\$ $c   (try $n)"; python3 -c 'import pty,sys,os; sys.exit(os.waitstatus_to_exitcode(pty.spawn(["zsh","-c",sys.argv[1]])))' "$c" < /dev/null; print "exit code $?"; done; done
print "== the task: a file that nobody can read"
python3 - <<'P'
s = open("logsum.py").read()
s = s.replace('''        return 2
    if skipped:''', '''        return 2
    except PermissionError:
        say(f"no permission to read {args.file}")
        return 2
    if skipped:''')
open("logsum.py", "w").write(s)
P
cp shop/access.log locked.log; chmod 000 locked.log
uv run logsum.py locked.log; print "exit code $?"
uv run logsum.py logs/access.log; print "exit code $?"
uv run logsum.py shop/access.log --max-error-rate 5; print "exit code $?"; chmod 644 locked.log
