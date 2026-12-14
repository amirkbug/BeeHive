import psycopg
from psycopg import sql
from datetime import timedelta


def get_postgresql_data(config, start_date, end_date):

    connection = psycopg.connect(
        host=config["host"],
        port=config["port"],
        dbname=config["database_name"],
        user=config["username"],
        password=config["password"],
        connect_timeout=10,
    )

    try:
        query = sql.SQL("""
            SELECT
                {id_column} AS id,
                {amount_column} AS amount
            FROM {schema}.{table}
            WHERE {date_column} >= %s
              AND {date_column} < %s
        """).format(
            id_column=sql.Identifier(config["id_column"]),
            amount_column=sql.Identifier(config["amount_column"]),
            schema=sql.Identifier(config["schema"]),
            table=sql.Identifier(config["table"]),
            date_column=sql.Identifier(config["date_column"]),
        )

        with connection.cursor() as cursor:
            cursor.execute(
                query,
                (start_date, end_date + timedelta(days=1)),
            )

            rows = cursor.fetchall()

            return [
                {
                    "id": row[0],
                    "amount": float(row[1]),
                }
                for row in rows
            ]

    finally:
        connection.close()