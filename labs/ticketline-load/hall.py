"""The door system of the hall: a stand-in. It makes the code that opens the door for one seat, and it needs 0.2 seconds for each code."""
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer


class Hall(BaseHTTPRequestHandler):
    wbufsize = 4096                             # send each answer in one piece

    def do_GET(self):
        seat = int(self.path.rsplit("/", 1)[-1])
        time.sleep(0.2)                         # the real system of a hall works in this time
        body = f"H{seat:05d}".encode()
        self.send_response(200)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *args):
        pass


class Server(ThreadingHTTPServer):
    request_queue_size = 1024                   # so that the stand-in is not the first full part


Server(("", 9000), Hall).serve_forever()
