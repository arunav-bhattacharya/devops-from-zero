#!/bin/zsh
# Facts of "Go deeper" and of the mistake box: a program that a script starts, and a bare except.
cd $1
print '== subprocess without check'; python3 -c 'import subprocess
r = subprocess.run(["ls", "logs/access.log"]); print("the script continues, returncode", r.returncode)'; print "exit code $?"
print '== subprocess with check=True'; python3 -c 'import subprocess
subprocess.run(["ls", "logs/access.log"], check=True); print("the script continues")' 2>&1 | tail -2; print "exit code ${pipestatus[1]}"
print '== a number that is too large'; python3 -c 'import sys; sys.exit(256)'; print "exit code of sys.exit(256): $?"
print '== a text in sys.exit'; python3 -c 'import sys; sys.exit("no such file")'; print "exit code: $?"
print '== a command that does not exist'; zsh -c 'nosuchcommand'; print "exit code $?"
print '== stopped by Ctrl+C (signal 2)'; sh -c 'kill -INT $$'; print "exit code $?"
print '== grep, 0 1 2'; grep -c " 500 " shop/access.log; print "exit code $?"; grep -c " 599 " shop/access.log; print "exit code $?"; grep -c " 500 " logs/access.log; print "exit code $?"
