"""Does the time limit of urlopen count the silence or the full time? The server sends one piece of a list each 5 seconds, 30 seconds in all. Limit: 10 seconds.
Use: python3 redo/brief/runs/d16/slow.py"""
import json, threading, time
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.request import urlopen


class Slow(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200); self.end_headers()
        for part in ("[1,", "2,", "3,", "4,", "5,", "6]"):
            time.sleep(5); self.wfile.write(part.encode()); self.wfile.flush()

    def log_message(self, *a): pass


server = HTTPServer(("127.0.0.1", 20163), Slow); threading.Thread(target=server.serve_forever, daemon=True).start()
t = time.time(); answer = urlopen("http://127.0.0.1:20163/", timeout=10); print("answer:", json.load(answer), f"after {time.time() - t:.0f} seconds, limit 10 seconds, no error")
