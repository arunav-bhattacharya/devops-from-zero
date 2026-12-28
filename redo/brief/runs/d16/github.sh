#!/bin/bash
# Reads the public API of GitHub some times, with no token. It proves the form that labs/repo-list/stand_in.py copies.
# Use: bash github.sh <a folder for temporary files>
cd "$1" || exit 1
A="https://api.github.com/orgs"; UA="dfz-check"
list() {
  curl -s -A $UA "$A/$1/repos$2" -o r.json
  printf '%s/repos%s: ' "$1" "$2"
  jq -r '"\(length) entries, first made \(.[0].created_at[0:10]), last made \(.[-1].created_at[0:10]), ids rise: \(map(.id) == (map(.id)|sort))"' r.json
}
date -u "+run at %Y-%m-%d"
list github ""; list github "?per_page=100"; list github "?per_page=500"; list github "?sort=created"; list github "?sort=created&direction=desc"
list docker ""; list python ""
echo "== headers, page 1"; curl -sI -A $UA "$A/github/repos" | grep -iE '^(HTTP|content-type|link|x-ratelimit)'
echo "== header link, per_page=100, page 1 and page 6"; for p in 1 6; do curl -sI -A $UA "$A/github/repos?per_page=100&page=$p" | grep -i '^link'; done
echo "== a page after the last one"; curl -s -A $UA "$A/github/repos?per_page=100&page=99"; echo
echo "== an organisation with less than one page: header link"; curl -sI -A $UA "$A/pallets-eco/repos?per_page=100" | grep -ciE '^link'
echo "== an organisation that is not there"; curl -s -A $UA -w 'code %{http_code}\n' "$A/fjord-shop/repos"
echo "== a wrong token"; curl -s -A $UA -H "Authorization: Bearer wrong" -w '\ncode %{http_code}\n' "$A/github/repos"
