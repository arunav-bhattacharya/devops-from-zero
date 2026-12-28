"""The payment service. No real money moves. It makes a code for the receipt,
and this needs some computing, so it is the slowest of the three."""
import hashlib

from flask import Flask, request

from shop import measure

app = Flask("payment")
measure(app, "payment taken")


@app.post("/payment/<order>")
def payment(order):
    text = f"{order}:{request.json['euros']}".encode()
    code = hashlib.pbkdf2_hmac("sha256", text, b"train", 200_000)
    return {"receipt": code.hex()[:12]}


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
