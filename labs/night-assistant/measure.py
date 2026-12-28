"""measure.py: how often does the assistant name the right cause?
  python3 measure.py cases 3               the twenty old evenings of cases.json, three times
  python3 measure.py evening 20            the evening of Sam, twenty times
  --recorded      judge our recorded answers again, with no model
  --show N        only the answer number N, with its check
  --order NAME    another order, for example first.txt (default: checked.txt)
  --no-all        the program does not send the model back to the logs it did not read"""
import json, os, pathlib, re, statistics, sys, time
from assistant import HERE, MODEL, Evening, check_quotes, help_me, load, show_check

QUESTION = "The shop saves no orders. Why?"
DOUBT = ["not known", "unknown", "perhaps", "maybe", "might", "may be", "possibly",
         "probably", "not sure", "unclear",
         "likely", "appears", "not definitively", "i cannot"]


def option(name, default=None):
    return sys.argv[sys.argv.index(name) + 1] if name in sys.argv else default


def cause_line(answer):
    m = re.search(r"CAUSE:?\**:?\s*(.*)", answer, re.S)
    return " ".join((m[1] if m else answer).split("EVIDENCE")[0].split()).strip("* ")


def judge(answer, right):
    """right: one word of each group stands in the line CAUSE. It compares words, so a person must read too."""
    line = cause_line(answer).lower()
    return all(any(w in line for w in group) for group in right)


def main():
    what, order = sys.argv[1], option("--order", "checked.txt")
    if what == "cases":
        jobs = json.loads((HERE / "cases.json").read_text()) * int(sys.argv[2])
    else:
        e = load(HERE / "evening")
        one = {"cause": "the report script holds all free places", "right": [["report"]], "logs": e.logs, "connections": e.connections}
        jobs = [one] * int(sys.argv[2])
    kind = f"{what}-{order.removesuffix('.txt')}{'-no-all' if '--no-all' in sys.argv else ''}"
    file = HERE / "recorded" / f"{kind}.json"
    if "--recorded" in sys.argv:
        results = json.loads(file.read_text())["results"]
    else:
        results = []
        for n, job in enumerate(jobs, 1):
            start = time.time()
            r = help_me((HERE / order).read_text(), QUESTION, Evening(job["logs"], job["connections"]), "--no-all" not in sys.argv)
            results.append({**r, "seconds": round(time.time() - start, 1)})
            print(f"asked {n} of {len(jobs)}", end="\r", file=sys.stderr)
        file = pathlib.Path(option("--save", HERE / f"answers-{kind}.json"))
        file.write_text(json.dumps({"model": MODEL, "results": results}, indent=1, ensure_ascii=False) + "\n")
    if "--show" in sys.argv:
        n = int(option("--show"))
        job, r = jobs[n - 1], results[n - 1]
        print("true:    ", job["cause"])
        print("\n".join("asked     " + a for a in r["asked"]))
        print(r["answer"])
        return show_check(r, job["logs"])
    right, sure, good, quotes, passed, both = 0, 0, 0, 0, 0, 0
    for n, (job, r) in enumerate(zip(jobs, results), 1):
        ok = judge(r["answer"], job["right"])
        doubt = any(d in cause_line(r["answer"]).lower() for d in DOUBT)
        q = check_quotes(r["answer"], job["logs"])
        right += ok; sure += not ok and not doubt; good += sum(x[1] == "same" for x in q); quotes += len(q)
        check = bool(q) and all(x[1] == "same" for x in q) and not r["not_read"]
        passed += check; both += check and ok
        print(f"{n:3} {'right' if ok else 'WRONG'} {'passed' if check else 'FAILED'} {r['seconds']:5.1f} s  {cause_line(r['answer'])[:100]}")
        if not ok: print(f"                 true: {job['cause']}")
    times = [r["seconds"] for r in results]
    print(f"right   {right} of {len(results)}")
    print(f"wrong   {len(results) - right}, and {sure} of them with no word of doubt")
    print(f"check   {passed} passed, and {both} of them are right")
    print(f"quotes  {good} of {quotes} have the same words as their line")
    print(f"time    middle {statistics.median(times):.0f} s, slowest {max(times):.0f} s")


if __name__ == "__main__":
    main()
