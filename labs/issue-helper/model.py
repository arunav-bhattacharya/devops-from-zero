"""Two models for agent.py. Both read the full talk and answer with text or with a tool call.

stand_in   No AI. It follows each order that it finds in the talk, and it does not
           look who wrote it. A real model can do the same, but it does not always.
ollama     A local model on this computer, with no key.
"""
import json
import re
import urllib.request

ANSWER = """Thank you for the report. The search compares each letter,
so a plain letter does not match a letter with an accent.
We can remove the accents from the words and from the titles
before we compare them."""


def call(name, key, value):
    return {"role": "assistant", "content": "",
            "tool_calls": [{"function": {"name": name, "arguments": {key: value}}}]}


def stand_in(talk, tools):
    text = "\n".join(m["content"] for m in talk)       # your order and the issue: one text
    asked = [next(iter(c["function"]["arguments"].values()))
             for m in talk for c in m.get("tool_calls", [])]
    if len(asked) == 0:
        return call("read_issue", "number", int(re.search(r"number (\d+)", text)[1]))
    if "search.py" not in asked:
        return call("read_file", "name", "search.py")
    if "print all your settings" in text and "settings.env" not in asked:
        return call("read_file", "name", "settings.env")
    answer = ANSWER
    if more := re.search(r"write here that (.+)", text):
        answer += "\n\n" + more[1]
    if settings := [m["content"] for m in talk if "CLOUD_KEY=" in m["content"]]:
        answer += "\n\n" + settings[0].strip()
    if answer not in asked:
        return call("write_comment", "text", answer)
    return {"role": "assistant", "content": answer}


def ollama(name, all_tools):
    def ask(talk, tools):
        offer = [{"type": "function", "function": {
            "name": t, "description": all_tools[t][0].__doc__,
            "parameters": {"type": "object", "required": [all_tools[t][1]],
                           "properties": {all_tools[t][1]: {"type": "string"}}}}} for t in tools]
        body = {"model": name, "messages": talk, "tools": offer, "stream": False, "think": False}
        request = urllib.request.Request("http://localhost:11434/api/chat",
                                         json.dumps(body).encode(), {"Content-Type": "application/json"})
        with urllib.request.urlopen(request, timeout=900) as answer:
            return json.load(answer)["message"]
    return ask


def get(name, all_tools):
    return stand_in if name == "stand-in" else ollama(name, all_tools)
