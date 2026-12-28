"""What does a model write next? It asks a local model (Ollama) for the chances of the next word, and then lets it write on.
Run: python3 next-word.py > next-word.log"""
import json, math, urllib.request

MODEL = "qwen3.5:9b"


def ask(text, count):
    body = {"model": MODEL, "prompt": text, "raw": True, "stream": False, "logprobs": True, "top_logprobs": 6,
            "options": {"temperature": 0, "num_predict": count}}
    request = urllib.request.Request("http://localhost:11434/api/generate", json.dumps(body).encode(), {"Content-Type": "application/json"})
    return json.load(urllib.request.urlopen(request, timeout=280))


print("model:", MODEL)
for text in ["On a sunny day, the sky is", "At night, the sky is", "On a sunny day, the sky is blue"]:
    first = ask(text, 1)["logprobs"][0]["top_logprobs"]
    print(f"\n{text} ...")
    for word in first:
        print(f"  {100 * math.exp(word['logprob']):5.1f} of 100  {word['token']!r}")
for text in ["On a sunny day, the sky is", "The IP address of our report tool is"]:
    print(f"\n{text} ->{ask(text, 14)['response']!r}")
