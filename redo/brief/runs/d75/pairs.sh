# pairs.sh, called by measure.sh in the copy of the lab: each version against each form of the table: read, save, change. Then: a booking saved by one version and read by another one
q() { docker compose exec -T db psql -qAt -c "$1"; }
form() { q "DROP TABLE booking"; q "$1"; }
O="CREATE TABLE booking (number integer PRIMARY KEY, code text NOT NULL); INSERT INTO booking VALUES (2, '4417')"
B="CREATE TABLE booking (number integer PRIMARY KEY, code text NOT NULL, key_code text); INSERT INTO booking VALUES (2, '4417', '4417')"
F="CREATE TABLE booking (number integer PRIMARY KEY, code text, key_code text); INSERT INTO booking VALUES (2, '4417', '4417')"
N="CREATE TABLE booking (number integer PRIMARY KEY, key_code text); INSERT INTO booking VALUES (2, '4417')"
u=localhost:20751/code
for v in 1 2 3 4; do OLD=$v NEW=$v docker compose up -d --wait >/dev/null 2>&1
  for t in O B F N; do form "${!t}"; echo "table $t, version $v: read [$(curl -s $u/2)] save [$(curl -s -d 7230 $u/4)] change [$(curl -s -X PUT -d 9052 $u/2)]"; done; done
echo "(tables: O only code; B both, code must have a value; F both, code can be empty; N only key_code)"
for w in 1 2 3 4; do for r in 1 2 3 4; do OLD=$w NEW=$r docker compose up -d --wait >/dev/null 2>&1; form "$F"
  curl -s -d 7230 localhost:20751/code/4 >/dev/null; echo "saved by version $w, read by version $r: $(curl -s localhost:20752/code/4)"; done; done
