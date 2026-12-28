#!/usr/bin/env python3
"""paste.py: each box of the page, pasted at once into a real zsh (a pty), as a reader does it. Then two extra checks: a half piece in the archive, and a start with no restore_command.
It works in a copy of the lab with names of its own (dfz-d74c-...), and removes them at the end. A box that does not end says NOT FINISHED. Run: python3 redo/brief/runs/d74/paste.py > redo/brief/runs/d74/paste.log"""
import json, os, pathlib, pty, re, select, shutil, subprocess, tempfile, time
here = pathlib.Path(__file__).resolve().parent; top = here.parents[3]
lesson = json.loads((top / "redo/content/lessons/d74.json").read_text())
P = "dfz-d74c-"; root = pathlib.Path(tempfile.mkdtemp(prefix="dfz-d74c-")); work = root / "practice-desk-backup"; shutil.copytree(top / "labs/practice-desk-backup", work)
for n in ("compose.yaml", "restore-test.sh", "look.sh"): (work / n).write_text((work / n).read_text().replace("desk-", P + "desk-"))
ENV = {**os.environ, "HOME": str(root), "TERM": "dumb", "PS1": "$ ", "DOCKER_CONFIG": os.environ.get("DOCKER_CONFIG", os.path.expanduser("~/.docker"))}
EXTRA = [("a half piece in the archive: the command refuses it, and copies it again after we delete the half one", '''docker exec desk-live bash -c 'P=$(psql -qAt -c "SELECT pg_walfile_name(pg_current_wal_insert_lsn())"); echo $P > /tmp/half; echo half > /archive/$P'
docker exec desk-live psql -qAt -c "INSERT INTO appointment (patient, day) VALUES ('Half Piece', '2027-01-13'); SELECT 1;"
docker exec desk-live psql -qAt -c "SELECT pg_switch_wal();"
sleep 8
docker exec desk-live bash -c 'wc -c /archive/$(cat /tmp/half)'
docker exec desk-live psql -c "SELECT archived_count, failed_count FROM pg_stat_archiver;"
docker exec desk-live bash -c 'rm /archive/$(cat /tmp/half)'
sleep 70
docker exec desk-live bash -c 'wc -c /archive/$(cat /tmp/half)'
docker exec desk-live psql -c "SELECT archived_count, failed_count FROM pg_stat_archiver;"'''),
         ("recovery.signal with no restore_command", '''docker run --rm --name desk-none -e PGDATA=/restore/data -v desk-base:/base:ro desk-db:1 bash -c 'cp -r /base/monday /restore/data; touch /restore/data/recovery.signal; exec postgres' 2>&1 | grep -E "FATAL|ready"''')]


def paste(fd, box, limit):
    os.write(fd, b"\x1b[200~" + (box.replace("desk-", P + "desk-") + "\necho BOX_END_$((1+1))").encode() + b"\x1b[201~\r"); out, end = "", time.time() + limit
    while time.time() < end:
        if select.select([fd], [], [], 1)[0]:
            out += os.read(fd, 65536).decode(errors="replace")
            if "BOX_END_2" in out: return out, True
    return out, False


pid, fd = pty.fork()
if pid == 0: os.chdir(work); os.execvpe("zsh", ["zsh", "-f", "-i"], ENV)
try:
    time.sleep(2)
    boxes = [(f"box {n}: {s['try']['title']}", s["try"]["code"]["src"]) for n, s in enumerate(lesson["sections"], 1) if s.get("try")]
    for name, src in boxes + EXTRA:
        out, ok = paste(fd, src, 420); out = re.sub(r"\x1b\[[0-9;?]*[A-Za-z]|\x1b[=>]|\r", "", out).replace(P, "")
        print(f"\n## {name}: {'finished' if ok else 'NOT FINISHED'}", flush=True)
        print("\n".join(l[:170] for l in out.splitlines() if l.strip() and not re.match(r"\s*(#\d+|\[\+\]|✔|⠿|Container|Volume|Network|Image) ?", l)), flush=True)
        if not ok: os.write(fd, b"\x03"); time.sleep(1); break
finally:
    os.write(fd, b"\nexit\n"); S = lambda c: subprocess.run(c, shell=True, capture_output=True, text=True).stdout
    S(f"docker rm -f -v $(docker ps -aq --filter name={P})"); S(f"docker volume rm $(docker volume ls -q --filter name={P})"); S(f"docker network rm $(docker network ls -q --filter name={P})"); S(f"docker rmi {P}desk-db:1"); shutil.rmtree(root, ignore_errors=True)
    print("\n## left behind:", S(f"docker ps -aq --filter name={P}; docker volume ls -q --filter name={P}; docker network ls -q --filter name={P}; docker images -q {P}desk-db").split())
