"""Keeps jobs in memory; timestamps are stored as ISO 8601 text."""


class MemoryManager:
    def __init__(self):
        self._jobs = []

    def add(self, job_id, started, finished=None):
        self._jobs.append({
            "id": job_id,
            "started": started.isoformat(),
            "finished": finished.isoformat() if finished else None,
        })

    def list_jobs(self):
        return list(self._jobs)
