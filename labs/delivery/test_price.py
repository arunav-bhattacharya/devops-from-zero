import unittest
from price import price


class PriceTest(unittest.TestCase):
    def test_book_alone(self):
        self.assertEqual(price(20, wrap=False), 20)

    def test_book_with_gift_wrap(self):
        self.assertEqual(price(20, wrap=True), 25)


unittest.main()
