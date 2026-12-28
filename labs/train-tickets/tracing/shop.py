"""What all four services share: one log line for each order, with its time.
The clock starts when the service gets the request, and not earlier."""
import json
import logging
import time

from flask import g, request

logging.getLogger("werkzeug").setLevel(logging.ERROR)  # only our own lines


def log(event, **fields):
    print(json.dumps({"level": "INFO", "event": event, **fields}), flush=True)


def measure(app, event):
    @app.before_request
    def begin():
        g.start = time.monotonic()

    @app.after_request
    def end(answer):
        if "order" in (request.view_args or {}):
            log(event, order=request.view_args["order"],
                ms=round((time.monotonic() - g.start) * 1000, 1))
        return answer
