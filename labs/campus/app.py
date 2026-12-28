"""One small service of the campus. The same program runs three times: courses, library and homework.

GET /             the front page (it never needs the store)
GET /<list>       the list, for example /courses
GET /<list>/<id>  one entry, for example /courses/7
GET /health       ok, when the program runs (it does not count as a request)
GET /metrics      the numbers for Prometheus

Settings: SERVICE is the name, LIST is the path of the list. STORE is the address of Redis: only courses has one.
"""
import json
import os
import random
import time
from datetime import UTC, datetime

import redis
from flask import Flask, g, request
from prometheus_client import (CONTENT_TYPE_LATEST, Counter, Histogram,
                               disable_created_metrics, generate_latest)
from redis.backoff import NoBackoff
from redis.retry import Retry

SERVICE = os.getenv("SERVICE", "courses")
LIST = os.getenv("LIST", "courses")
STORE = os.getenv("STORE")

store = STORE and redis.Redis(host=STORE, socket_timeout=1, socket_connect_timeout=1,
                              retry=Retry(NoBackoff(), 0))
disable_created_metrics()
RESPONSES = Counter("campus_responses_total", "Answers of the service", ["path", "code"])
SECONDS = Histogram("campus_response_seconds", "Time for one answer, in seconds", ["path"],
                    buckets=[0.01, 0.025, 0.05, 0.1, 0.2, 0.3, 0.5, 1, 2.5, 5])
app = Flask(__name__)


def text(words, code=200):
    return words + "\n", code, {"Content-Type": "text/plain; charset=utf-8"}


def work():
    time.sleep(random.uniform(0.02, 0.08))  # plays the work of a real page
    if store:
        store.incr("reads")


@app.get("/")
def front():
    return text(f"Campus, {SERVICE}: open")


@app.get(f"/{LIST}")
def all_entries():
    work()
    return text(f"{LIST}: 1 to 40")


@app.get(f"/{LIST}/<int:number>")
def one_entry(number):
    work()
    return text(f"{LIST}, number {number}")


@app.errorhandler(redis.RedisError)
def no_store(error):
    g.error = type(error).__name__ + ": " + str(error)
    return text("this page does not open now", 503)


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
def count(answer):
    if request.path in ("/metrics", "/health"):
        return answer
    # the path as the code names it, so /courses/7 and /courses/8 are one series
    path = request.url_rule.rule.replace("<int:number>", "<id>") if request.url_rule else "other"
    seconds = time.perf_counter() - g.start
    RESPONSES.labels(path=path, code=str(answer.status_code)).inc()
    SECONDS.labels(path=path).observe(seconds)
    line = {"time": datetime.now(UTC).isoformat(timespec="milliseconds"), "service": SERVICE,
            "path": request.path, "status": answer.status_code, "ms": round(seconds * 1000)}
    if "error" in g:
        line["error"] = g.error
    print(json.dumps(line), flush=True)
    return answer
