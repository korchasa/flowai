import unittest
from datetime import datetime

from jobs.csv_export import export_jobs
from jobs.filters import format_datetime, format_duration
from jobs.html import render_jobs
from jobs.managers.memory import MemoryManager


class FiltersTest(unittest.TestCase):
    def test_formats_iso_text(self):
        self.assertEqual(format_datetime("2026-04-27T10:05:00"), "2026-04-27 10:05")

    def test_missing_value_is_empty(self):
        self.assertEqual(format_datetime(None), "")

    def test_duration(self):
        self.assertEqual(format_duration("2026-04-27T10:00:00", "2026-04-27T11:02:03"), "01:02:03")


class OutputsTest(unittest.TestCase):
    def setUp(self):
        manager = MemoryManager()
        manager.add("a1", datetime(2026, 4, 27, 10, 0), datetime(2026, 4, 27, 10, 1))
        self.jobs = manager.list_jobs()

    def test_html(self):
        self.assertIn("<td>2026-04-27 10:00</td><td>00:01:00</td>", render_jobs(self.jobs))

    def test_csv(self):
        self.assertEqual(export_jobs(self.jobs), "id,started\na1,2026-04-27 10:00\n")


if __name__ == "__main__":
    unittest.main()
