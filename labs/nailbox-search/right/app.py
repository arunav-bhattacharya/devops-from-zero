"""The web pages of Nailbox. Run: python3 -m shop.app"""
from html import escape
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, unquote_plus, urlsplit
import hmac
import os
import sqlite3

from shop.search import all_tools, search

PORT = int(os.getenv("PORT", "8000"))
FORM = '<h1>Nailbox</h1><form><input name="q" value="{}" size="60"><button>Search</button></form>'


def rows_as_text(rows):
    return "\n".join(f"{name}, {price} euros" for name, price in rows) or "no tools"


def signed_in(headers):
    want = os.getenv("OFFICE_TOKEN", "")
    got = headers.get("Authorization", "").removeprefix("Bearer ")
    return want != "" and hmac.compare_digest(got.encode(), want.encode())


class Shop(BaseHTTPRequestHandler):
    def do_GET(self):
        url = urlsplit(self.path)
        value = {k: v[0] for k, v in parse_qs(url.query).items()}
        db = sqlite3.connect("nailbox.db")
        try:
            if url.path == "/":         # the page for people
                word = value.get("q", "")
                text = rows_as_text(search(db, word)) if word else ""
                self.answer(200, FORM.format(escape(word)) + f"<pre>{escape(text)}</pre>", "html")
            elif url.path == "/search":  # the same search, as text
                self.answer(200, rows_as_text(search(db, value.get("q", ""))))
            elif url.path == "/tools":
                self.answer(200, rows_as_text(all_tools(db, value.get("sort", "name"))))
            elif url.path == "/office":  # for the people in the office
                if not signed_in(self.headers):
                    self.answer(401, "Sign in first.")
                    return
                rows = db.execute("SELECT number, customer, tool FROM orders")
                self.answer(200, "\n".join(f"{n} {c}: {t}" for n, c, t in rows))
            else:
                self.answer(404, "no such page")
        except sqlite3.Error as error:
            print(f"{type(error).__name__}: {error}", flush=True)
            self.answer(500, "The shop has a problem.")
        finally:
            db.close()

    def log_message(self, *_):  # answer() writes the log line
        pass

    def answer(self, status, text, kind="plain"):
        print(status, unquote_plus(self.path).replace("\n", " "), flush=True)
        body = (text + "\n").encode()
        self.send_response(status)
        self.send_header("Content-Type", f"text/{kind}; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


if __name__ == "__main__":
    print(f"Nailbox on http://localhost:{PORT}", flush=True)
    ThreadingHTTPServer(("127.0.0.1", PORT), Shop).serve_forever()
