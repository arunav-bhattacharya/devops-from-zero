#!/bin/sh
# how long the opening of a connection takes: three runs
for i in 1 2 3; do
  curl -so /dev/null -w 'name %{time_namelookup} connection %{time_connect} first answer %{time_starttransfer}\n' https://www.wikipedia.org
done
