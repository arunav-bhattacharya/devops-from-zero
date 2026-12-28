#!/bin/bash
# Fixed names in place of random_pet: the second folder. W=<empty folder> bash fixed.sh > fixed.log 2>&1
. "$(dirname "$0")/lib.sh"
K='^(Plan|No changes|Apply|Destroy|Error|Outputs|database)|^  # |Conflict|in use|with docker|Creation complete|Destruction complete|name '
f() { sed -i '' 's/-${random_pet.name.id}//; /resource "random_pet"/d' main.tf; }
s() { echo; echo "\$ $1"; shift; "$@" 2>&1 | back | grep -v '^\s*$' | sed -E 's/\[id=.*\]/[id=...]/'; local c=${PIPESTATUS[0]}; [ "$c" = 0 ] || echo "[exit $c]"; }
docker network create $NET >/dev/null
copy tom; f; tf init -no-color >/dev/null; yes_tf apply | short | back; ready ${P}tea-db; docker exec ${P}tea-db psql -U postgres -qc "create table orders(n int); insert into orders values (1038)"
copy zoe; f; tf init -no-color >/dev/null
at zoe "the second folder"
yes_tf apply > "$W/a.log" 2>&1; echo "exit $?"; back < "$W/a.log" | sed -n '/^Plan/p;/Enter a value/,$p' | cut -c1-150
s "terraform state list" tf state list
echo; echo "Zoe wants to remove what she made, while the database of Tom runs"
yes_tf destroy > "$W/a.log" 2>&1; echo "exit $?"; back < "$W/a.log" | sed -n '/^Plan/p;/Enter a value/,$p' | cut -c1-200
s "docker volume ls" docker volume ls -q --filter name=$P
echo; echo "and when the container of Tom is gone for a moment"
s "terraform state list" tf state list
docker rm -f ${P}tea-db >/dev/null
yes_tf destroy > "$W/a.log" 2>&1; echo "exit $?"; back < "$W/a.log" | sed -n '/^Plan/p;/Enter a value/,$p' | cut -c1-200
s "docker volume ls" docker volume ls -q --filter name=$P
