"""A stand-in for the API of GitHub: one organisation, fjord-shop, with 112 repositories.

It answers one address in the form of GitHub: 30 entries for each page, 100 at most,
the header Link, and a limit of 60 requests. It ignores a token.

  uv run stand_in.py                  normal answers on http://localhost:8000
  uv run stand_in.py --mode busy      the first answer is a 502
  uv run stand_in.py --mode down      each answer is a 502
  uv run stand_in.py --mode silent    it takes the request and never answers
  uv run stand_in.py --mode limit     no requests are left

Stop it with Ctrl+C.
"""
import argparse
import json
import time
from datetime import date, timedelta
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qsl, urlencode, urlsplit

ORG, ORG_ID, LIMIT = "fjord-shop", 112, 60
AREAS = ["shop", "checkout", "payments", "orders", "search", "stock", "mail",
         "invoices", "photos", "returns", "coupons", "delivery", "reviews", "accounts"]
KINDS = ["api", "web", "worker", "jobs", "data", "tests", "docs", "tools"]
PATHS = (f"/orgs/{ORG}/repos", f"/organizations/{ORG_ID}/repos")

NAMES = [f"{area}-{kind}" for kind in KINDS for area in AREAS]  # the oldest one first
NAMES[8] = "photo-import"  # the old service of the story: number 104, the newest first
REPOS = [{"id": 1000 + n, "name": name, "full_name": f"{ORG}/{name}", "private": True,
          "created_at": f"{date(2016, 3, 1) + timedelta(days=35 * n)}T09:00:00Z"}
         for n, name in enumerate(NAMES)]


class GitHub(BaseHTTPRequestHandler):
    mode, used, reset = "normal", 0, 0

    def send(self, code, body, **headers):
        data = json.dumps(body).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        for name, value in headers.items():
            self.send_header(name.replace("_", "-"), str(value))
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(data)

    def do_GET(self):
        me = type(self)
        if me.mode == "silent":
            time.sleep(3600)
        if time.time() > me.reset:
            me.used, me.reset = 0, int(time.time()) + 3600
        me.used += 1
        left = 0 if me.mode == "limit" else max(0, LIMIT - me.used)
        rate = {"x_ratelimit_limit": LIMIT, "x_ratelimit_remaining": left, "x_ratelimit_reset": me.reset}
        if me.mode == "down" or me.mode == "busy" and me.used == 1:
            return self.send(502, {"message": "Server Error"})
        if me.mode == "limit" or me.used > LIMIT:
            return self.send(403, {"message": "API rate limit exceeded"}, **rate)
        address = urlsplit(self.path)
        if address.path not in PATHS:
            return self.send(404, {"message": "Not Found", "status": "404"}, **rate)

        ask = dict(parse_qsl(address.query))
        size = min(100, max(1, int(ask.get("per_page", 30))))
        page = max(1, int(ask.get("page", 1)))
        repos = REPOS[::-1] if ask.get("sort") == "created" else REPOS  # as GitHub answered in our test
        last = -(-len(repos) // size)
        ways = []
        if page > 1:
            ways.append(("prev", min(page - 1, last)))
        if page < last:
            ways += [("next", page + 1), ("last", last)]
        if page > 1:
            ways.append(("first", 1))
        base = f"http://{self.headers.get('Host')}/organizations/{ORG_ID}/repos"
        keep = {k: v for k, v in ask.items() if k != "page"}
        link = ", ".join(f'<{base}?{urlencode({**keep, "page": n})}>; rel="{rel}"' for rel, n in ways)
        if link:
            rate["link"] = link
        self.send(200, repos[(page - 1) * size:page * size], **rate)

    do_HEAD = do_GET


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="A stand-in for the API of GitHub")
    parser.add_argument("--port", type=int, default=8000)
    parser.add_argument("--mode", choices=["normal", "busy", "down", "silent", "limit"], default="normal")
    args = parser.parse_args()
    GitHub.mode = args.mode
    print(f"stand-in ({args.mode}) on http://localhost:{args.port}, stop it with Ctrl+C", flush=True)
    try:
        ThreadingHTTPServer(("127.0.0.1", args.port), GitHub).serve_forever()
    except KeyboardInterrupt:
        print()
