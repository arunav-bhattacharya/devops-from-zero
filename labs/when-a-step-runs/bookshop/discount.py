import os

# each server gives this setting to the shop
PERCENT = int(os.environ["DISCOUNT"])


def reduced(price):
    return price * (100 - PERCENT) / 100
