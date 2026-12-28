"""The prices of the Bookshop, in euros."""
import sys

DISCOUNT = 0.5


def to_pay(price):
    return round(price * (1 - DISCOUNT), 2)


if __name__ == "__main__":
    price = float(sys.argv[1])
    print(f"A book of {price:.2f} euros costs {to_pay(price):.2f} euros.")
