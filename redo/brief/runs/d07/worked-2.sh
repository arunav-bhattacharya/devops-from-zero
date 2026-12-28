#!/bin/bash
set -euo pipefail
export PATH=/tmp/stock:/opt/bookshop/bin:/usr/bin:/bin
cd /home/zoe/reports
book-stock > stock.new
test -s stock.new
grep ',0$' stock.new > sold-out.new || true
mv sold-out.new sold-out.csv
echo "list done"
