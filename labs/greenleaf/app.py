"""Greenleaf: the web shop of a plant nursery. This page makes the parcel label of one order."""
from flask import Flask, request
from textfix import tidy

app = Flask(__name__)


@app.get("/label")
def label():
    name, street = request.args["name"], request.args["street"]
    return f"{tidy(name)}, {tidy(street)}\n"
