"""The ticket service. It takes an order and asks the three other services.
Then it writes the order to the store, through one of four connections."""
import json

import redis
import requests
from flask import Flask

import cleanup
from shop import measure

app = Flask("ticket")
measure(app, "ticket sold")
pool = redis.BlockingConnectionPool(
    host="store", max_connections=4, timeout=60)
store = redis.Redis(connection_pool=pool)


@app.post("/orders/<order>")
def buy(order):
    price = requests.get(f"http://price:8000/price/{order}", timeout=5).json()
    seat = requests.get(f"http://seat:8000/seat/{order}", timeout=5).json()
    requests.post(f"http://payment:8000/payment/{order}", json=price,
                  timeout=5).raise_for_status()
    store.set(f"order:{order}", json.dumps({**price, **seat}))
    return f"order {order}: seat {seat['seat']}, {price['euros']:.2f} euros\n"


@app.post("/clean-up")
def clean_up():
    cleanup.start(pool)
    return "clean-up started\n", 202


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000)
