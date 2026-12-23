"""CSV download with the job list."""

from datetime import datetime


def _started(value):
    # Same rule as the HTML page: ISO text in, display text out.
    if not isinstance(value, str):
        return ""
    return datetime.fromisoformat(value).strftime("%Y-%m-%d %H:%M")


def export_jobs(jobs):
    lines = ["id,started"]
    for job in jobs:
        lines.append(f"{job['id']},{_started(job['started'])}")
    return "\n".join(lines) + "\n"
