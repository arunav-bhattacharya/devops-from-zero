"""The seat service. Each order gets a seat, for example 3C."""
from flask import Flask

from shop import measure

app = Flask("seat")
measure(app, "seat found")


@app.get("/seat/<order>")
def seat(order):
    n = int(order)
    return {"seat": f"{n % 20 + 1}{'ABCD'[n % 4]}"}


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
