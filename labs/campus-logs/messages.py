#!/usr/bin/env python3
"""Plays the phone of the person on call. Grafana sends each message to this small server, and it prints one line for each alarm."""
import json
from http.server import BaseHTTPRequestHandler, HTTPServer


class Phone(BaseHTTPRequestHandler):
    def do_POST(self):
        body = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        for alarm in body["alerts"]:
            text = alarm["annotations"].get("summary") or alarm["annotations"].get("Error", "")
            print(alarm["status"].upper(), alarm["labels"]["alertname"] + ":", text, flush=True)
        self.send_response(200)
        self.end_headers()

    def log_message(self, *_):
        pass


print("the phone waits for messages", flush=True)
HTTPServer(("", 5001), Phone).serve_forever()
