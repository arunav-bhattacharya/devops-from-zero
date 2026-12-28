"""bag.py INSTRUCTION RUNS [QUESTION]: the question of the bag, many times. Which number of days does the helper name?"""
import collections, pathlib, re, sys
L = pathlib.Path(__file__).resolve().parents[4] / "labs/shoehouse"; sys.path.insert(0, str(L))
from helper import MODEL, ask
q = (sys.argv[3:] or ["How long can I send back a bag?"])[0]; c = collections.Counter(); ex = {}
for _ in range(int(sys.argv[2])):
    a = ask((L / sys.argv[1]).read_text(), q)["answer"].replace("*", "")
    k = "not know" if "do not know" in a else " ".join(sorted(set(re.findall(r"(\d+)[ -]days?", a)))) + " days"; c[k] += 1; ex.setdefault(k, a)
print(MODEL, sys.argv[1], q, dict(c))
for k, a in ex.items(): print("##", k, "|", a[:700].replace("\n", " "))
