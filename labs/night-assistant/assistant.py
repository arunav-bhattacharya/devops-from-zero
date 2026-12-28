"""assistant.py ORDER QUESTION [OPTIONS]: an assistant for the person on call.
A model on this computer asks for tools. This program runs them. Each tool only reads.
  --check         show each wish of the model, compare its quotes, list what it did not read
  --all           send the model back, two times at most, when it did not read all
  --live          use the running containers, not the saved evening
  --recorded N    no model: show our recorded answer number N (1 to 20)"""
import json, os, pathlib, re, subprocess, sys, urllib.error, urllib.request

HERE = pathlib.Path(__file__).parent
URL = os.environ.get("OLLAMA_URL", "http://localhost:11434")
MODEL = os.environ.get("MODEL", "qwen3.5:4b")


class Evening:
    """The logs and the count of one evening, and the three tools for them."""
    def __init__(self, logs, connections):
        self.logs, self.connections = logs, connections
        self.read = []                                     # the program writes down each log it opened

    def list_logs(self):
        return "\n".join(self.logs)

    def read_log(self, name):
        if name not in self.logs:
            return f"there is no log with the name {name}"
        self.read.append(name)
        lines = list(enumerate(self.logs[name], 1))[-30:]  # the last 30 lines, with their numbers
        return "\n".join(f"{name}:{n} {text}" for n, text in lines)

    def count_connections(self):
        self.read.append("count_connections")
        return self.connections

    def not_read(self, tools):
        wanted = list(self.logs) + ["count_connections"] * ("count_connections" in tools)
        return [x for x in wanted if x not in self.read]


def form(name, about, value=None):
    """Describes one tool for the model: its name, what it does, and its value."""
    values = {"name": {"type": "string", "description": value}} if value else {}
    return {"type": "function", "function": {"name": name, "description": about, "parameters":
            {"type": "object", "properties": values, "required": list(values)}}}


FORMS = {
    "list_logs": form("list_logs", "Gives the names of all logs."),
    "read_log": form("read_log", "Gives the last lines of one log.", "for example shop.log"),
    "count_connections": form("count_connections", "Says how many places of the database each program holds."),
}


def ask_model(messages, tools):
    body = {"model": MODEL, "stream": False, "think": False, "messages": messages,
            "tools": [FORMS[t] for t in tools], "options": {"num_predict": 700, "num_ctx": 16384}}
    request = urllib.request.Request(URL + "/api/chat", json.dumps(body).encode())
    try:
        return json.load(urllib.request.urlopen(request, timeout=600))["message"]
    except urllib.error.HTTPError as e:                    # Ollama runs, but it refuses, for example: no such model
        sys.exit(f"Ollama says: {e.read().decode()}. Is the model there? Get it with: ollama pull {MODEL}")
    except urllib.error.URLError:
        sys.exit(f"No model answers at {URL}. Start Ollama, or look at a recorded answer with --recorded 6")


def help_me(order, question, evening, read_all=False):
    """The loop: the model asks, the program runs the tool, the text goes back."""
    first, text = order.split("\n", 1)
    tools = first.removeprefix("tools: ").split()
    messages = [{"role": "system", "content": text}, {"role": "user", "content": question}]
    asked, sent_back = [], 0
    for turn in range(12):                                 # never without an end
        message = ask_model(messages, tools)
        messages.append(message)
        for call in message.get("tool_calls") or []:
            name, values = call["function"]["name"], call["function"]["arguments"]
            asked.append(" ".join([name, *map(str, values.values())]))
            try:
                result = getattr(evening, name)(**values) if name in tools else f"there is no tool {name}"
            except TypeError:
                result = "this tool needs other values"
            messages.append({"role": "tool", "tool_name": name, "content": result})
        if not message.get("tool_calls"):
            missing = evening.not_read(tools)
            if not (read_all and missing) or sent_back == 2:
                break
            sent_back += 1                                 # the model did not read all: send it back
            wish = ", ".join("read_log " + m if m.endswith(".log") else m for m in missing)
            messages.append({"role": "user", "content": f"First use these tools: {wish}. Then answer again in the same form."})
    return {"asked": asked, "answer": message["content"].strip(), "not_read": evening.not_read(tools)}


def words(text):
    return " ".join(re.findall(r"\w+", text.lower()))       # no signs, only the words


def check_quotes(answer, logs):
    """Looks for each quoted line in its file. It compares words. It does not understand them."""
    out = []
    for name, number, text in re.findall(r"([\w-]+\.log)`?:(\d+)(?:-\d+)?([^\n;]*)", answer):
        lines = logs.get(name, [])
        real = lines[int(number) - 1] if 0 < int(number) <= len(lines) else ""
        same = bool(words(text)) and words(text) in words(real)
        out.append((f"{name}:{number}", "same" if same else "DIFFERENT" if real else "NO SUCH LINE", real))
    return out


def load(folder):
    logs = {p.name: p.read_text().splitlines() for p in sorted(folder.glob("*.log"))}
    return Evening(logs, (folder / "connections.txt").read_text())


def live():
    """The same from the running containers. The count uses the small sign-in "assistant"."""
    def run(*command):
        return subprocess.run(command, capture_output=True, text=True, cwd=HERE).stdout
    logs = {f"{name}.log": run("docker", "compose", "logs", "--no-log-prefix", "--tail", "200", name).splitlines()
            for name in ("database", "report", "shop")}
    return Evening(logs, run("./count.sh"))


def recorded(order, number, read_all):
    """One of our twenty answers for the saved evening. No model runs."""
    name = order.removesuffix(".txt") + ("" if read_all else "-no-all")
    return json.loads((HERE / f"recorded/evening-{name}.json").read_text())["results"][number - 1]


def show_check(result, logs):
    for place, found, real in check_quotes(result["answer"], logs):
        print(f"quote     {place}  {found}" + (f": {real}" if found == "DIFFERENT" else ""))
    print("NOT READ ", ", ".join(result["not_read"]) or "nothing")


if __name__ == "__main__":
    evening = live() if "--live" in sys.argv else load(HERE / os.environ.get("EVENING", "evening"))
    if "--recorded" in sys.argv:
        number = int(sys.argv[sys.argv.index("--recorded") + 1])
        result = recorded(sys.argv[1], number, "--all" in sys.argv)
    else:
        result = help_me((HERE / sys.argv[1]).read_text(), sys.argv[2], evening, "--all" in sys.argv)
    if "--check" in sys.argv:
        print("\n".join("asked     " + a for a in result["asked"]))
    print(result["answer"])
    if "--check" in sys.argv:
        show_check(result, evening.logs)
