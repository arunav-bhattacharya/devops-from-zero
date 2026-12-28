# tail waits for new lines while the script with --new-key writes them. Run it in a copy of labs/payment-log.
export PATH=/usr/bin:/bin:/usr/local/bin
echo "== $(uname -s)"; echo '$ tail -n 1 -f payments.log'
tail -n 1 -f bookshop/payments.log & P=$!
sleep 1; python3 make_log.py --new-key; sleep 1; kill $P
