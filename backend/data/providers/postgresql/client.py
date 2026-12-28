import psycopg
from psycopg import sql


def get_postgresql_data(config):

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
                {amount_column} AS amount,
                {date_column} AS date
            FROM {schema}.{table}
            ORDER BY {date_column} ASC
        """).format(
            id_column=sql.Identifier(config["id_column"]),
            amount_column=sql.Identifier(config["amount_column"]),
            schema=sql.Identifier(config["schema"]),
            table=sql.Identifier(config["table"]),
            date_column=sql.Identifier(config["date_column"]),
        )

        with connection.cursor() as cursor:
            cursor.execute(query)

            rows = cursor.fetchall()

            return [
                {
                    "id": row[0],
                    "amount": (
                        float(row[1]) if row[1] is not None else None
                    ),
                    "date": (
                        row[2].isoformat() if row[2] is not None else None
                    ),
                }
                for row in rows
            ]

    finally:
        connection.close()
