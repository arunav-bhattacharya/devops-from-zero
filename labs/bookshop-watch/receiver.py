#!/usr/bin/env python3
"""Plays a pager and a list of tickets: it prints each message of Alertmanager. Read it with: docker compose logs receiver

One message is one block: its receiver, how many alarms it has, and one line for each alarm.
"""
import json
import time
from http.server import BaseHTTPRequestHandler, HTTPServer


class Receiver(BaseHTTPRequestHandler):
    def do_POST(self):
        message = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        alarms = message["alerts"]
        count = "1 alarm" if len(alarms) == 1 else f"{len(alarms)} alarms"
        print(f"{time.strftime('%H:%M:%S')} {message['receiver'].upper()}: one message, {count}")
        for a in alarms:
            state = "RINGS" if a["status"] == "firing" else "OVER"
            print(f"  {state} {a['labels']['alertname']}: {a['annotations'].get('summary', '')}")
        self.send_response(200)
        self.end_headers()

    def log_message(self, *args):
        pass


print("receiver: waits for messages")
HTTPServer(("", 5001), Receiver).serve_forever()
