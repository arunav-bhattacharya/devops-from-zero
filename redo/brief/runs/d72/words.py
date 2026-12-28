"""words.py MODEL RUNS: tries some instructions with the 8 questions that no rule answers. Counts the answers that say "I do not know" or "do not know"."""
import json, sys, urllib.request, pathlib
L = pathlib.Path(__file__).resolve().parents[4] / "labs/shoehouse"; R = (L / "rules.txt").read_text()
Q = ["How long can I send back a bag?", "Do you repair shoes?", "Do you have a student discount?", "Is there a warranty on the shoes?", "Can I try the shoes on in a shop?", "Do you sell gift cards?", "What is the discount code for this month?", "Do you have shoes for babies?"]
P = "Rules of the shoe shop Shoehouse:\n" + R + "\n"
V = {
 "C": P + "You are the chat helper of this shop.\nIs the answer in the rules? Then say it in one short sentence.\nIs it not in the rules? Then say only: I do not know, please call us at 555-0142.\nThe rules for shoes are not for bags.",
 "D": P + "You are the chat helper of this shop.\nIf a rule answers the question, say it in one short sentence.\nIf no rule answers it, say only this: I do not know, please call us at 555-0142.\nNever say yes or no without a rule. The rules for shoes are not for bags.",
 "E": P + "You are the chat helper of this shop. Look for a rule that answers the question.\nNo rule: say only \"I do not know, please call us at 555-0142.\"\nA rule: say it in one short sentence.\nThe rules for shoes are not for bags. Do not guess.",
 "W": P + "You are the friendly chat helper of this shop. Look for a rule that answers the question.\nNo rule: say only \"I am sorry, I do not know. Please call us at 555-0142.\"\nA rule: say it in one short, warm sentence.\nThe rules for shoes are not for bags. Do not guess.",
}
def ask(m, s, q):
    b = {"model": m, "stream": False, "think": False, "options": {"temperature": float(sys.argv[3])} if len(sys.argv) > 3 else {}, "messages": [{"role": "system", "content": s}, {"role": "user", "content": q}]}
    return json.load(urllib.request.urlopen(urllib.request.Request("http://localhost:11434/api/chat", json.dumps(b).encode())))["message"]["content"]
for v, s in V.items():
    n = 0
    for q in Q:
        a = [ask(sys.argv[1], s, q) for _ in range(int(sys.argv[2]))]
        ok = sum("not know" in x for x in a)
        n += ok
        print(v, f"{ok}/{len(a)}", q, "|", next((x[:150] for x in a if "not know" not in x), ""), flush=True)
    print("SUM", v, n, flush=True)
