import uuid


def order_number():
    return f"order-{uuid.uuid7()}"
