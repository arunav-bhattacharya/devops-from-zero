"""A small stand-in for AWS Lambda. It looks into the queue, and starts function.py only when a message is there.
    python cloud.py [--seconds 20]
It is not Lambda: it runs one function, with one message at a time, as a program on this computer."""
import argparse, json, subprocess, sys, time
from teashop import queue, take

if sys.argv[1:] == ["run"]:  # this part is the new program, in which the function runs
    from function import handler
    for line in sys.stdin:
        try:
            handler(json.loads(line), None)
            print("ok", flush=True)
        except Exception as error:
            print(f"failed: {error}", flush=True)
    sys.exit()

options = argparse.ArgumentParser()
options.add_argument("--seconds", type=int, default=20, help="how long the stand-in runs")
KEEP = 5  # seconds that the program stays ready after its last message
seconds = options.parse_args().seconds
emails = queue("emails")
start, last, program = time.time(), 0, None


def say(text):
    print(f"{time.time() - start:3.0f} s  {text}", flush=True)


while time.time() - start < seconds:
    for message in take(emails):
        begin, how = time.time(), "ready already"
        if program is None:
            how = "started now"
            program = subprocess.Popen([sys.executable, __file__, "run"], text=True,
                                       stdin=subprocess.PIPE, stdout=subprocess.PIPE)
        program.stdin.write(json.dumps({"Records": [{"body": message.body}]}) + "\n")
        program.stdin.flush()
        for line in program.stdout:
            line = line.rstrip()
            if line == "ok" or line.startswith("failed"):
                break
            say(line)
        last = time.time()
        say(f"function {how}: {(last - begin) * 1000:.0f} ms, {line}")
        if line == "ok":
            message.delete()
    if program and time.time() - last > KEEP:
        program.stdin.close()
        program.wait()
        program = None
        say("no message, so the function stops")
if program:
    program.stdin.close()
