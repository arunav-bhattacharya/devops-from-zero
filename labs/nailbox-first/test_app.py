"""The tests of Nailbox. Run: python3 -m unittest"""
from datetime import UTC, datetime
import unittest

import app


class TestPage(unittest.TestCase):
    def test_time_is_utc(self):
        now = datetime(2026, 1, 10, 9, 5, tzinfo=UTC)
        self.assertEqual(app.page(now), "Nailbox 0.9 is open. Time: 09:05 UTC\n")

    def test_version_is_on_the_page(self):
        self.assertIn("Nailbox 0.9", app.page(datetime.now(UTC)))
