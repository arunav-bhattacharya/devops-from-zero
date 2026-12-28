"""The shop of Wheelhouse. Four workers answer all its pages."""
import json, os
from concurrent.futures import ThreadPoolExecutor
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.request import urlopen

DELIVERY = os.environ["DELIVERY_URL"]


class Page(BaseHTTPRequestHandler):
    def do_GET(self):
        status, text = 200, "Wheelhouse: open\n"
        if self.path == "/order":
            try:
                answer = json.load(urlopen(DELIVERY + "/day"))    # no time limit
                text = f"Order sent. Delivery: {answer['day']}\n"
            except OSError as e:
                status, text = 503, f"No delivery day: {e}\n"
        self.send_response(status)
        self.end_headers()
        self.wfile.write(text.encode())

    def log_message(self, form, *args):
        print(f"answered {self.path}", flush=True)


class Shop(HTTPServer):
    workers = ThreadPoolExecutor(max_workers=4)
    request_queue_size = 128     # more visitors wait outside

    def process_request(self, request, address):
        self.workers.submit(self.work, request, address)

    def work(self, request, address):
        try:
            self.finish_request(request, address)
        except OSError:
            pass                 # the visitor went away
        finally:
            self.shutdown_request(request)


Shop(("", 8000), Page).serve_forever()
