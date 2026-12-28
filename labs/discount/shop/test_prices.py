import unittest
import prices


class Prices(unittest.TestCase):
    def test_discount(self):
        right = 20 * (1 - prices.DISCOUNT)
        self.assertEqual(prices.to_pay(20), right)
