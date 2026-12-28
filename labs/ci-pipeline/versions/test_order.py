from order import order_number


def test_two_orders_have_two_numbers():
    assert order_number() != order_number()
