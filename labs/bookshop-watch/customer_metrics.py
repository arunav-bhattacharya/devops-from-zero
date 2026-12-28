"""The same as shop_metrics.py, with one more label: the number of the customer. This is the fault of the lesson. Do not copy it."""
import time

from flask import g, request
from prometheus_client import (CONTENT_TYPE_LATEST, Counter, Gauge, Histogram,
                               disable_created_metrics, generate_latest)

disable_created_metrics()  # without this line, each counter has a second line with its start time
ORDERS = Counter("shop_orders_total", "Paid orders")
RESPONSES = Counter("shop_responses_total", "Answers of the shop", ["path", "code", "customer"])
SECONDS = Histogram("shop_response_seconds", "Time for one answer, in seconds", ["path"],
                    buckets=[0.01, 0.025, 0.05, 0.1, 0.3, 0.5, 1, 2.5])
NOW = Gauge("shop_requests_now", "Requests that wait for their answer at this moment")

NOT_COUNTED = ("/metrics", "/health", "/test")  # only the requests of customers count


def path_label():
    # The path as the code names it. A wrong address is always "other", so nobody can make new series.
    return request.url_rule.rule if request.url_rule else "other"


def watch(app):
    @app.before_request
    def begin():
        g.start = time.perf_counter()
        if request.path not in NOT_COUNTED:
            NOW.inc()

    @app.after_request
    def count(answer):
        path = path_label()
        if path not in NOT_COUNTED:
            RESPONSES.labels(path=path, code=str(answer.status_code),
                             customer=request.form.get("customer", "guest")).inc()
            SECONDS.labels(path=path).observe(time.perf_counter() - g.start)
        return answer

    @app.teardown_request
    def end(error):
        if request.path not in NOT_COUNTED:
            NOW.dec()

    @app.get("/metrics")
    def metrics():
        return generate_latest(), 200, {"Content-Type": CONTENT_TYPE_LATEST}
