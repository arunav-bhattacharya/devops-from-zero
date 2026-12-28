#!/bin/bash
# Questions to the public DNS, only reads. The answers can change. Run: bash redo/brief/runs/d10/public.sh
t() { echo "\$ $*"; "$@" 2>&1; echo; }
t dig +short NS wikipedia.org
t dig @ns0.wikimedia.org +noall +answer www.wikipedia.org
t dig @1.1.1.1 +noall +answer www.wikipedia.org
echo "== the resolver of the home network of the test Mac, two times"
for i in 1 2; do t dig +noall +answer www.wikipedia.org; t dig +noall +answer example.com; sleep 4; done
echo "== the way of the first question, from the root"; dig @1.1.1.1 +trace +nodnssec www.wikipedia.org 2>&1 | grep -E "Received|^www" | grep -v "from 1.1.1.1"
