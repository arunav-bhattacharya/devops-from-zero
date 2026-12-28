"""Runs the boxes, the task and the drill of the page in a real bash: each command comes from content/lessons/d03.json. Writes the input for type_lines.py. Use: python3 boxes.py | python3 type_lines.py > boxes.log"""
import json, pathlib
L = json.loads((pathlib.Path(__file__).resolve().parents[3] / "content/lessons/d03.json").read_text())
out = [(pathlib.Path(__file__).resolve().parents[4] / "labs/shell/shop.sh").read_text().rstrip()]
for i, s in enumerate(L["sections"], 1):
    if s.get("try"):
        c = s["try"]["code"]["src"].split("\n"); out += [f"# ---- box {i}: {s['try']['title']}", *([] if i == 1 else ["shop"]), *[x for x in c if not x.startswith("docker")]]
        if i == 5: out += ["!n"]
out += """# ---- the task
shop
mkdir logs/old-2026-11 'logs/old files' && touch logs/older.txt
echo rm -r logs/old*
echo mv logs/old-* /srv/trash
mkdir /srv/trash
mv logs/old-* /srv/trash
ls logs
ls /srv/trash
python3 /tmp/args.py rm -r "logs/old files"
rm -r "logs/old files"
cd /
echo rm -r /srv/trash
rm -r /srv/trash
ls /srv/bookshop/logs
ls /srv
# ---- the drill
shop
echo rm logs/*.log
echo rm -r logs /*
echo rm -r "logs/old*"
rm -r "logs/old*"
echo rm -r ./*
# ---- worked, quiz and other facts
echo rm -r logs/old* config/*.yaml
rm -rI -f logs/old *; ls
shop
rm -rfI logs/old *
!n
mkdir /tmp/q; cd /tmp/q; touch a.txt b.txt .env; mkdir /tmp/backup; cp * /tmp/backup; ls -A /tmp/backup
mkdir /tmp/b; cd /tmp/b; mkdir build-1 src docs; rm -r build *; ls -A
shop; touch -- -i; echo rm *
rm -- -i; ls -A
ls logs/ac\t""".split("\n")
print("\n".join(out))
