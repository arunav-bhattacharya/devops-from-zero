"""Greenleaf: the price of a plant. The shop reads it from the database at each call."""
import sys

import psycopg
from flask import Flask

import settings

app = Flask(__name__)


@app.get("/price/<plant>")
def price(plant):
    name = plant.replace("-", " ")
    try:
        with psycopg.connect(host=settings.DB_HOST, dbname="shop", user="shop",
                             password=settings.DB_PASSWORD, connect_timeout=3) as db:
            row = db.execute("select euros from prices where plant = %s", [name]).fetchone()
    except psycopg.OperationalError as fault:
        print(fault, file=sys.stderr, flush=True)
        return "No price now. Please come back later.\n", 503
    return f"{name}: {row[0]} euros\n" if row else ("We do not have this plant.\n", 404)
