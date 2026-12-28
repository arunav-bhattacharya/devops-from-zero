"""Prints all boxes of the page and the task as one bash script that shows each command. Run it in labs/tea-orders with HOME, PORT and MAIL_PORT of the test."""
import json, pathlib, shlex
L = json.loads((pathlib.Path(__file__).resolve().parents[3] / "content/lessons/d80.json").read_text())
def show(title, src):
    print(f"echo; echo {shlex.quote('## ' + title)}")
    cmd = ""
    for l in src.split("\n"):
        cmd += l + "\n"
        if l.endswith("\\"): continue
        c = cmd.rstrip("\n"); print(f"echo {shlex.quote('$ ' + c)}\n{c}"); cmd = ""
for s in L["sections"]: show(s["try"]["title"], s["try"]["code"]["src"])
SOLVED = '''def add_points(number, customer):
    shop.execute("BEGIN")
    try:
        shop.execute("INSERT INTO points_done VALUES (?)", (number,))
    except sqlite3.IntegrityError:
        shop.execute("ROLLBACK")
        return
    shop.execute("INSERT OR IGNORE INTO points VALUES (?, 0)", (customer,))
    shop.execute("UPDATE points SET total = total + 89 WHERE customer = ?", (customer,))
    shop.execute("COMMIT")


def send('''
T = "python empty.py\npython points.py send 4711 ingrid\npython points.py work --die\npython points.py work"
show("Task", L["lab"]["run"] + " > /dev/null\n" + T)
print("cp points.py practice/points.keep; python3 - <<'E'\nimport re\nt = open('points.py').read()\nopen('points.py', 'w').write(re.sub(r'def add_points.*?def send\\(', lambda m: " + repr(SOLVED) + ", t, flags=re.S))\nE")
show("Task, after the change", T)
print("cp practice/points.keep points.py; git diff --stat -- points.py; ./practice.sh stop")
