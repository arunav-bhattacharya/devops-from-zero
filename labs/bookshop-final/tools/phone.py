"""Plays the phone of the person on call: it prints each message of Alertmanager."""
import json
import time
from http.server import BaseHTTPRequestHandler, HTTPServer


class Phone(BaseHTTPRequestHandler):
    def do_POST(self):
        message = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        for alarm in message["alerts"]:
            state = "RINGS" if alarm["status"] == "firing" else "OVER"
            print(f"{time.strftime('%H:%M:%S')} {state} {alarm['labels']['alertname']}: "
                  f"{alarm['annotations']['summary']}")
        self.send_response(200)
        self.end_headers()

    def log_message(self, *args):
        pass


print("phone: waits for alarms")
HTTPServer(("", 8000), Phone).serve_forever()
