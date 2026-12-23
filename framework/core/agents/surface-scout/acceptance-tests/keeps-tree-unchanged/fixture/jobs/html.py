"""HTML page with the job list."""

from html import escape

from jobs.filters import format_datetime, format_duration


def render_jobs(jobs):
    rows = []
    for job in jobs:
        started = format_datetime(job["started"])
        duration = format_duration(job["started"], job["finished"])
        rows.append(f"<tr><td>{escape(job['id'])}</td><td>{started}</td><td>{duration}</td></tr>")
    return "<table>" + "".join(rows) + "</table>"
