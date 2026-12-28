"""The price service. Each ticket costs 19.50 euros."""
from flask import Flask

from shop import measure

app = Flask("price")
measure(app, "price found")


@app.get("/price/<order>")
def price(order):
    return {"euros": 19.50}


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
