"""The tests of the search. Run: python3 -m unittest"""
import sqlite3
import unittest

from shop.data import fill
from shop.search import search

STRANGE = "hammer' UNION SELECT code, value FROM voucher --"


class TestSearch(unittest.TestCase):
    def setUp(self):
        self.db = fill(sqlite3.connect(":memory:"))
        self.addCleanup(self.db.close)

    def test_two_hammers(self):
        self.assertEqual(len(search(self.db, "hammer")), 2)

    def test_one_drill(self):
        self.assertEqual(search(self.db, "drill"), [("hand drill", 32.0)])

    def test_strange_word_finds_nothing(self):
        self.assertEqual(search(self.db, STRANGE), [])
