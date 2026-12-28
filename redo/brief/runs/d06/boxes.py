"""boxes.py: writes boxes.cmds from the lesson record: each box of the page after part 1, the task, and the commands of the text that no box has."""
import json, pathlib
H = pathlib.Path(__file__).resolve().parent; L = json.loads((H.parents[2] / "content/lessons/d06.json").read_text()); out = []
for i, s in enumerate(L["sections"], 1):
    if i > 1 and s.get("try"): out += [f"## part {i}: {s['try']['title']}", s["try"]["code"]["src"], ""]
out += ["## the task", L["lab"]["run"], "sed 's/^Type=.*/Type=simple/; s/^User=.*/User=yearly/; s/sales-report$/year-report/; s/^Desc.*/Description=Year report/' sales-report.service > year-report.service",
        "cat year-report.service", "sudo cp year-report.service /etc/systemd/system/", "sudo systemctl daemon-reload", "sudo systemctl start year-report", "ps -eo pid,user,args | grep year", "sleep 62", "ls -l /tmp/year.csv",
        "sudo systemctl start year-report", "sleep 3", "sudo systemctl stop year-report", "journalctl -u year-report -n 4",
        "## commands of the text", "journalctl -u sales-report --since yesterday | wc -l", "journalctl -u sales-report -p err", "sudo du -sh /var/* | sort -h | tail -n 3", "sudo ss -ltnp", "systemctl show -p User nginx"
        , "echo mine > list.txt; sudo bash -c 'date > list.txt'; ls -l list.txt", "ls -ld /srv /srv/reports"]
(H / "boxes.cmds").write_text("\n".join(out) + "\n")
