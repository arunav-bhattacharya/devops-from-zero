"""measure.py INSTRUCTION [--runs 3] [--gate] [--again | --recorded]
Time, cost and quality of the chat helper, over all questions in cases.json.
--gate      ends with 1 if one number breaks its limit in limits.json
--again     judges the answers of the last run again, and asks no model
--recorded  takes our answers from the folder recorded/, and asks no model"""
import json, pathlib, re, statistics, sys
from helper import HERE, MODEL, ask


def read(name):
    return json.loads((HERE / name).read_text())


def plain(text):
    return " ".join(text.lower().replace("*", "").replace("’", "'").split())


def promises(text):
    """Each number of days, dollars or percent: a customer can insist on it."""
    text = re.sub(r"(\d)-day", r"\1 day", plain(text))
    return set(re.findall(r"\d+(?= (?:day|dollar|percent))|(?<=\$)\d+|\d+(?=%)", text))


def judge(case, answer):
    """Two rules. An empty text means: right."""
    words = "|".join(re.escape(w) for w in case["right"])
    if not re.search(rf"(?<!\w)(?:{words})(?!\w)", plain(answer)):
        return "no right word"
    rules = (HERE / "rules.txt").read_text()
    known = {"0"} | promises(rules + case["question"])
    extra = promises(answer) - known
    if extra:
        return "not in the rules: " + ", ".join(sorted(extra))
    return ""


def answers(name, runs, source, cases):
    """The answers of a new run, of the last run, or of our recorded runs."""
    stem = name.removesuffix(".txt")
    last = HERE / f"last-{stem}.json"
    if source == "--recorded":
        old = read(f"recorded/{stem}.json")
        return old["model"], old["results"][:runs * len(cases)]
    if source == "--again":
        old = read(last)
        return old["model"], old["results"]
    instruction = (HERE / name).read_text()
    ask(instruction, "Hello")          # the first call loads the model
    results = [ask(instruction, c["question"]) for c in cases * runs]
    last.write_text(json.dumps({"model": MODEL, "results": results}, indent=1))
    return MODEL, results


def main(name, runs, gate, source):
    cases, price = read("cases.json"), read("prices.json")
    model, results = answers(name, runs, source, cases)
    count, size, text = len(results), len(cases), ""
    print(f"{name}, {model}, {count} answers")
    for n, r in enumerate(results):
        question = cases[n % size]["question"]
        r["fault"] = judge(cases[n % size], r["answer"])
        word = "WRONG" if r["fault"] else "right"
        if count == size:
            print(f"{n + 1:2} {word} {r['last']:4.1f} s {r['out']:3} tokens  {question}")
        text += f"{word} {n + 1}. {question} ({r['fault'] or 'ok'})\n{r['answer'].strip()}\n\n"
    (HERE / f"answers-{name}").write_text(text)

    for n in range(0, count if count > size else 0, size):
        good = sum(not r["fault"] for r in results[n:n + size])
        print(f"run {n // size + 1}    {good} of {size} right")
    times = sorted(r["last"] for r in results)
    slowest, middle = times[-1], statistics.median(times)
    first = statistics.median(r["first"] for r in results)
    tokens_in = statistics.mean(r["in"] for r in results)
    tokens_out = statistics.mean(r["out"] for r in results)
    cost = 1000 * (tokens_in * price["in_per_million"]
                   + tokens_out * price["out_per_million"]) / 1_000_000
    right = sum(not r["fault"] for r in results)
    percent = 100 * right / count
    print(f"time     first word {first:.1f} s, last word: "
          f"middle {middle:.1f} s, slowest {slowest:.1f} s")
    print(f"cost     {tokens_in:.0f} tokens in, {tokens_out:.0f} out: "
          f"{cost:.2f} dollars for 1,000 answers")
    print(f"quality  {right} of {count} right: {percent:.0f} percent")
    if not gate:
        return 0
    limit = read("limits.json")
    stop = [word for word, broken in (
        ("time", slowest > limit["slowest_seconds"]),
        ("cost", cost > limit["dollars_per_1000"]),
        ("quality", percent < limit["right_percent"])) if broken]
    print("STOP     limit broken: " + ", ".join(stop) if stop
          else "GO       all three are in the limits")
    return 1 if stop else 0


if __name__ == "__main__":
    a = sys.argv[1:]
    how_many = int(a[a.index("--runs") + 1]) if "--runs" in a else 1
    where = next((x for x in a if x in ("--again", "--recorded")), "")
    sys.exit(main(a[0], how_many, "--gate" in a, where))
