"""next.py TEXT [HOW MANY]: shows how a model writes. It gets a text and
gives each possible next piece a chance. Then it adds one piece, again and
again. This program always adds the piece with the highest chance."""
import json, math, sys, urllib.request
from helper import MODEL, URL

text, pieces = sys.argv[1], int((sys.argv[2:] or [1])[0])
for n in range(pieces):
    body = {"model": MODEL, "prompt": text, "raw": True, "stream": False,
            "logprobs": True, "top_logprobs": 3,
            "options": {"num_predict": 1, "temperature": 0}}
    request = urllib.request.Request(URL + "/api/generate", json.dumps(body).encode())
    answer = json.load(urllib.request.urlopen(request, timeout=300))
    print(text)
    for p in answer["logprobs"][0]["top_logprobs"]:
        print(f"  {round(100 * math.exp(p['logprob'])):3} percent  [{p['token']}]")
    text += answer["logprobs"][0]["token"]
