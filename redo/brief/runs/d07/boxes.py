"""boxes.py: writes boxes.cmds from the lesson record: each box of the page after the start of the servers, the task, and commands of the text that no box has.
nano cannot run here: the complete file of the page (backup-3.sh) takes its place. The two questions of ssh-keygen get an empty passphrase (-N "")."""
import json, pathlib
H = pathlib.Path(__file__).resolve().parent; L = json.loads((H.parents[2] / "content/lessons/d07.json").read_text()); out = []
for i, s in enumerate(L["sections"], 1):
    src = s["try"]["code"]["src"] if s.get("try") else ""
    src = src.split("su - zoe\n")[-1].replace("nano backup.sh", "cp /tmp/backup-3.sh backup.sh").replace("ssh-keygen -t", 'ssh-keygen -q -N "" -t')
    if src: out += [f"## part {i}: {s['try']['title']}", src, ""]
out += ["## the task", L["lab"]["run"], "cp /tmp/task.sh backup.sh", "cat backup.sh", "env -i PATH=/usr/bin:/bin ./backup.sh", "ls -l /srv/backup",
        "sed -i 's#bookshop/bin#bookshop/bim#' backup.sh", "env -i PATH=/usr/bin:/bin ./backup.sh", "ls -l /srv/backup", "sftp -b - -i ~/.ssh/backup_key copies@archive <<< 'ls -l'",
        "## the script of the worked example, before and after", "mkdir -p ~/reports /tmp/w; cd /tmp/w; echo 'A Map of Rain,0' > ~/sold-out.csv", "cp /tmp/worked-1.sh w1.sh; cp /tmp/worked-2.sh w2.sh",
        "env -i HOME=$HOME PATH=/usr/bin:/bin ./w1.sh; ls -l ~/sold-out.csv", "./w2.sh; cat ~/reports/sold-out.csv", "cd ~",
        "## the warm-up, gzip, 126, a lock", "bash -c 'cp report.csv /backup/; echo done'; echo $?", "bash -c 'set -e; export-orders | gzip > orders.gz; echo \"goes on, $?\"'; wc -c orders.gz",
        "touch norun.sh; ./norun.sh; echo $?", "SHELF = A1", "journalctl -u cron | grep CMD | tail -n 1"]
(H / "boxes.cmds").write_text("\n".join(out) + "\n")
W = [x["code"] for x in L["worked"]["steps"] if x["code"].startswith("#!")]
(H / "worked-1.sh").write_text(W[0] + "\n"); (H / "worked-2.sh").write_text(W[1].replace("/srv/reports", "/home/zoe/reports").replace("PATH=/opt/bookshop/bin", "PATH=/tmp/stock:/opt/bookshop/bin") + "\n")
