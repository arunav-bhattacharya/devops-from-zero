"""The test of the shop: is the label tidy?"""
import unittest

from app import app


class Label(unittest.TestCase):
    def test_tidy(self):
        page = app.test_client().get("/label?name=simon  stone&street=12 mill  road")
        self.assertEqual(page.text, "Simon Stone, 12 Mill Road\n")
