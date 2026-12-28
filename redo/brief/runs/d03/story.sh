. /root/shop.sh
t() { echo "\$ $*"; eval "$*"; c=$?; [ $c = 0 ] || echo "(exit code $c)"; }
echo "## where"; grep PRETTY /etc/os-release; bash --version | head -1; rm --version | head -1; echo "LANG=$LANG"
echo "## the wrong line"; shop; t pwd; t ls; t ls logs; t 'rm -rf logs/old *'; t 'echo $?'; t ls; t ls -A
echo "## what rm gets"; shop; t 'echo rm -rf logs/old *'; t 'echo rm -rf logs/old*'; cat > /tmp/args.py <<P
import sys
for i, a in enumerate(sys.argv[1:], 1): print(i, a)
P
t 'python3 /tmp/args.py -rf logs/old *'; t 'python3 /tmp/args.py -rf logs/old*'
echo "## without -f"; t 'rm -r logs/old *'; t ls -A
echo "## words"; shop; t type rm; t type ls; t type cd; t type echo; t rm logs/old-2026-09; t 'rm -r logs/old'; t 'rm -rf logs/old'
echo "## paths"; t pwd; t cd logs; t pwd; t ls; t cd ..; t pwd; t ls /srv/bookshop/logs; t ls logs; t cd /; t ls logs; t ls; t cd /srv/bookshop; t cd /tmp; t cd -; t cd; t pwd; t cd /srv/bookshop
echo "## star"; t 'echo logs/old*'; t 'echo logs/*'; t 'echo *'; t 'echo .*'; t 'echo "*"'; t 'echo logs/none*'; t 'echo logs/old-2026-0?'; t 'echo logs/old-2026-[01]*'; t 'echo logs/*.log'; t ls -a; t ls -A
echo "## the right job"; t pwd; t ls logs; t 'echo rm -r logs/old*'; t 'rm -r logs/old*'; t ls logs; t ls -A
echo "## next month"; mkdir logs/old-2026-11; echo x > logs/old-2026-11/app.log; t mkdir /srv/trash; t 'mv logs/old* /srv/trash'; t ls logs; t ls /srv/trash; t 'mv /srv/trash/old-2026-11 logs'; t ls logs
echo "## mv with no folder"; rmdir /srv/trash; t 'mv logs/old* /srv/trash'; t ls /srv/trash; shop; t 'mv logs/old* /srv/trash'
echo "## spaces in names"; shop; mkdir 'logs/old files'; t ls logs; t 'rm -r logs/old files'; t 'rm -r "logs/old files"'; t ls logs
echo "## questions"; shop; t 'yes n | rm -ri logs/old*'; echo; t 'echo n | rm -rI logs/old*'; echo; t ls logs; shop; t 'echo n | rm -rI logs/old *'; echo;  t rmdir logs/old-2026-09; t rm; t 'rm -rf /'
echo "## a file that is open"; shop; tail -f logs/app.log & P=$!; sleep .3; t rm logs/app.log; ls -l /proc/$P/fd | grep app.log | sed 's/.* \([0-9]* ->\)/\1/'; kill $P
echo "## dash name"; shop; touch -- -i; t 'echo rm *'; t 'rm -- -i'; t ls
echo "## help"; rm --help | head -20; t getconf ARG_MAX; t 'help cd | head -3'; t man rm; t ls /
