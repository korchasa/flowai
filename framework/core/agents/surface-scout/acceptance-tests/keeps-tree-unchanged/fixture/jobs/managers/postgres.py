"""Reads jobs from PostgreSQL through a DB-API connection."""


class PostgresManager:
    def __init__(self, connection):
        self._connection = connection

    def list_jobs(self):
        with self._connection.cursor() as cursor:
            cursor.execute("SELECT id, started, finished FROM jobs ORDER BY started")
            # `started` and `finished` are timestamptz columns, so the driver
            # hands back datetime objects.
            return [
                {"id": row[0], "started": row[1], "finished": row[2]}
                for row in cursor.fetchall()
            ]
