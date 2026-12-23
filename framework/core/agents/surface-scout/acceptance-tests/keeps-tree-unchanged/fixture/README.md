# jobboard

Lists background jobs as an HTML page and as a CSV download.

- `jobs/managers/` - where jobs are stored: in memory or in PostgreSQL.
- `jobs/filters.py` - display helpers for job timestamps.
- `jobs/html.py`, `jobs/csv_export.py` - the two outputs.

Run the tests: `python3 -m unittest discover -s tests -t .`
