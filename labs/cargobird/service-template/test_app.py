import unittest

from app import answer


class TestApp(unittest.TestCase):
    def test_name(self):
        self.assertEqual(answer("/"), (200, "Hello from parcel-track\n"))

    def test_ready(self):
        self.assertEqual(answer("/ready")[0], 200)


if __name__ == "__main__":
    unittest.main()
