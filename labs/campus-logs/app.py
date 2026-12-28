"""One small service of the campus. The same program runs three times: courses, library and homework.

GET  /                    the front page
GET  /page/7              one page of the service
POST /hand-in?student=7   a student hands in a file (only homework, because only homework has a store)
GET  /health, /metrics    for Docker and for Prometheus. They do not write a log line

The program writes one line of JSON for each request. It does not know under which name other programs count it,
so no name of a service stands in the line. STORE is the address of the store, a Redis.
"""
import json
import os
import random
import time
from datetime import UTC, datetime

import redis
from flask import Flask, g, request
from prometheus_client import (CONTENT_TYPE_LATEST, Counter,
                               disable_created_metrics, generate_latest)
from redis.backoff import NoBackoff
from redis.retry import Retry

STORE = os.getenv("STORE")
store = STORE and redis.Redis(host=STORE, socket_timeout=1, socket_connect_timeout=1,
                              retry=Retry(NoBackoff(), 0))
disable_created_metrics()
RESPONSES = Counter("campus_responses_total", "Answers of the service", ["path", "code"])
app = Flask(__name__)


def text(words, code=200):
    return words + "\n", code, {"Content-Type": "text/plain; charset=utf-8"}


@app.get("/")
def front():
    return text("Campus: open")


@app.get("/page/<int:number>")
def page(number):
    time.sleep(random.uniform(0.02, 0.08))  # plays the work of a real page
    return text(f"page {number}")


if store:
    @app.post("/hand-in")
    def hand_in():
        store.rpush("homework", request.args.get("student", 0, int))
        return text("handed in", 201)


@app.errorhandler(redis.RedisError)
def no_store(error):
    g.error = type(error).__name__ + ": " + str(error)
    return text("error, try again", 503)


@app.get("/health")
def health():
    return text("ok")


@app.get("/metrics")
def metrics():
    return generate_latest(), 200, {"Content-Type": CONTENT_TYPE_LATEST}


@app.before_request
def begin():
    g.start = time.perf_counter()


@app.after_request
def write(answer):
    if request.path in ("/metrics", "/health"):
        return answer
    path = request.url_rule.rule.replace("<int:number>", "<id>") if request.url_rule else "other"
    RESPONSES.labels(path=path, code=str(answer.status_code)).inc()
    line = {"time": datetime.now(UTC).strftime("%Y-%m-%dT%H:%M:%SZ"),  # Z means: world time, UTC
            "path": request.path, "status": answer.status_code,
            "ms": round((time.perf_counter() - g.start) * 1000)}
    if "student" in request.args:
        line["student"] = request.args.get("student", 0, int)
    if "error" in g:
        line["error"] = g.error
    print(json.dumps(line), flush=True)
    return answer
