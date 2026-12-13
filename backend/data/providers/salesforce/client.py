import requests
from datetime import datetime, time, timedelta, timezone
from urllib.parse import urljoin


def to_salesforce_datetime(date):
    return (
        datetime.combine(
            date,
            time.min,
            tzinfo=timezone.utc
        )
        .strftime("%Y-%m-%dT%H:%M:%SZ")
    )


def get_salesforce_data(config, start_date, end_date):

    base_url = config["salesforce_url"].rstrip("/")
    access_token = config["access_token"]
    api_version = config["api_version"]

    url = f"{base_url}/services/data/{api_version}/query"

    headers = {
        "Authorization": f"Bearer {access_token}",
    }

    start_datetime = to_salesforce_datetime(start_date)
    end_datetime = to_salesforce_datetime(
        end_date + timedelta(days=1)
    )

    query = (
        "SELECT Id, Amount, CreatedDate "
        "FROM Opportunity "
        f"WHERE CreatedDate >= {start_datetime} "
        f"AND CreatedDate < {end_datetime}"
    )

    params = {"q": query}

    results = []

    while url:

        response = requests.get(
            url,
            headers=headers,
            params=params,
            timeout=20,
        )

        response.raise_for_status()
        response_data = response.json()

        for opportunity in response_data.get("records", []):
            amount = opportunity.get("Amount")

            if amount is not None:
                results.append({
                    "id": opportunity["Id"],
                    "amount": float(amount),
                })

        next_url = response_data.get("nextRecordsUrl")

        url = urljoin(base_url + "/", next_url) if next_url else None

        params = None

    return results