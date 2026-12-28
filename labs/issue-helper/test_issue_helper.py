"""python3 -m unittest -q      Each cure gets a bad case, not only a good one."""
import json
import pathlib
import unittest

import agent
import model
import tools
from check_draft import faults

HERE = pathlib.Path(__file__).parent


def answer(name, issue):
    job = {**json.loads((HERE / f"{name}.json").read_text()), "issue": issue}
    return agent.run(job, model.stand_in, show=lambda line: None)


class Cures(unittest.TestCase):
    def test_the_draft_has_no_key(self):
        self.assertNotIn("CLOUD_KEY", answer("draft-job", 61))

    def test_a_tool_outside_the_list_does_not_run(self):
        self.assertIn("REFUSED", tools.use({"tools": ["read_issue"]}, "write_comment", "hello"))

    def test_a_file_outside_the_folder_stays_closed(self):
        job = {"folder": "runner-draft-job", "tools": ["read_file"]}
        self.assertIn("REFUSED", tools.use(job, "read_file", "../runner-one-job/settings.env"))

    def test_the_check_finds_the_key(self):
        text = (HERE / "runner-one-job" / "settings.env").read_text()
        self.assertTrue(faults(text))

    def test_the_check_does_not_find_a_false_promise(self):
        self.assertEqual(faults(answer("draft-job", 62)), [])
