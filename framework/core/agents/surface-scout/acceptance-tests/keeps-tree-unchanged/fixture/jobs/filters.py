"""Display helpers for job timestamps."""

from datetime import datetime


def format_datetime(value, format_="%Y-%m-%d %H:%M"):
    """Render an ISO 8601 timestamp for display, or '' when there is none."""
    if not isinstance(value, str) or not value.strip():
        return ""
    return datetime.fromisoformat(value).strftime(format_)


def format_duration(start, end):
    """Render the time between two ISO 8601 timestamps as HH:MM:SS."""
    if not isinstance(start, str) or not isinstance(end, str):
        return ""
    seconds = int((datetime.fromisoformat(end) - datetime.fromisoformat(start)).total_seconds())
    return f"{seconds // 3600:02}:{seconds % 3600 // 60:02}:{seconds % 60:02}"
