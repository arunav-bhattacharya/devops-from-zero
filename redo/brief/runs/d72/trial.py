"""trial.py MODEL INSTRUCTION RUNS: asks questions and prints the answers. Only to find good words."""
import json, sys, time, urllib.request, pathlib
L = pathlib.Path(__file__).resolve().parents[4] / "labs/shoehouse"
Q = sys.argv[4:] or ["How long can I send back a bag?", "Can I return sale shoes?", "Do you repair shoes?", "What does delivery cost for an order of 45 dollars?", "Do you have a student discount?", "How long do I have to send back my shoes?", "Is there a warranty on the shoes?"]
sysm = (L / sys.argv[2]).read_text() + "\nRules:\n" + (L / "rules.txt").read_text()
for r in range(int(sys.argv[3])):
    for q in Q:
        b = {"model": sys.argv[1], "stream": False, "think": False, "messages": [{"role": "system", "content": sysm}, {"role": "user", "content": q}]}
        t = time.time(); a = json.load(urllib.request.urlopen(urllib.request.Request("http://localhost:11434/api/chat", json.dumps(b).encode())))
        print(f"[{time.time()-t:.1f}s in {a.get('prompt_eval_count')} out {a['eval_count']}] {q}\n   {a['message']['content']}", flush=True)
