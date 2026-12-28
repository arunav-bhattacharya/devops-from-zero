"""health.py INSTRUCTION: the health check of the chat helper.
It sends one word and looks only at the status code, not at the answer."""
import json, sys, urllib.request
from helper import HERE, MODEL, URL

body = {"model": MODEL, "stream": False, "think": False, "messages": [
    {"role": "system", "content": (HERE / sys.argv[1]).read_text()},
    {"role": "user", "content": "Hello"}]}
data = json.dumps(body).encode()
request = urllib.request.Request(URL + "/api/chat", data)
try:
    status = urllib.request.urlopen(request, timeout=300).status
except OSError as fault:  # the server is down, or its status is an error
    status = fault
print(status, "healthy" if status == 200 else "NOT healthy")
sys.exit(status != 200)
