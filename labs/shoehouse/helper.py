"""helper.py INSTRUCTION QUESTION [--pieces]: the chat helper of Shoehouse.
It sends the rules, the instruction and the question to a model on this
computer, and prints the answer while it comes. No key, no account."""
import json, os, pathlib, sys, time, urllib.request

URL = os.environ.get("OLLAMA_URL", "http://localhost:11434")
MODEL = os.environ.get("MODEL", "qwen3.5:2b-q4_K_M")
HERE = pathlib.Path(__file__).parent


def ask(instruction, question, on_piece=lambda piece: None):
    """Gives back the answer, two times in seconds, and two counts of tokens."""
    rules = "Rules of the shoe shop Shoehouse:\n" + (HERE / "rules.txt").read_text()
    body = {"model": MODEL, "stream": True, "think": False,
            "options": {"num_predict": 800}, "messages": [
        {"role": "system", "content": rules + "\n" + instruction},
        {"role": "user", "content": question}]}
    request = urllib.request.Request(URL + "/api/chat", json.dumps(body).encode())
    start, first, text = time.time(), None, ""
    for line in urllib.request.urlopen(request, timeout=300):
        part = json.loads(line)
        piece = part["message"]["content"]
        if piece:
            first = first or time.time() - start
            text += piece
            on_piece(piece)
    return {"answer": text, "first": round(first or 0, 2),
            "last": round(time.time() - start, 2),
            "in": part["prompt_eval_count"], "out": part["eval_count"]}


if __name__ == "__main__":
    end = "·" if "--pieces" in sys.argv else ""
    show = lambda piece: print(piece, end=end, flush=True)
    r = ask((HERE / sys.argv[1]).read_text(), sys.argv[2], show)
    print(f"\nfirst word {r['first']:.1f} s, last word {r['last']:.1f} s, "
          f"{r['in']} tokens in, {r['out']} tokens out")
