#!/bin/bash
# block.sh: does "deny" work, and does it need a reload? nginx 1.28 in a container. The address that calls is 127.0.0.1, so this address plays the attacker.
N=dfz-d05-nginx; docker rm -f $N >/dev/null 2>&1; docker run -d --name $N nginx:1.28 >/dev/null; sleep 2
x() { docker exec $N sh -c "$1"; }; get() { echo -n "$1: "; x "curl -s -o /dev/null -w '%{http_code}\n' http://127.0.0.1/"; }
x "nginx -v"; get "no rule"
x "echo 'deny 203.0.113.66;' > /etc/nginx/conf.d/blocked.conf; nginx -t; nginx -s reload"; sleep 1; get "another address is in the list"
x "echo 'deny 127.0.0.1;' >> /etc/nginx/conf.d/blocked.conf"; get "our address is in the list, no reload"
x "nginx -s reload"; sleep 1; get "after the reload"
x "echo 'deny 203.0.113.66;' > /etc/nginx/conf.d/blocked.conf; nginx -s reload"; sleep 1; get "our address is out of the list, after the reload"
x "echo 'deny 203.0.113.66' > /etc/nginx/conf.d/blocked.conf; nginx -t"; docker rm -f $N >/dev/null
