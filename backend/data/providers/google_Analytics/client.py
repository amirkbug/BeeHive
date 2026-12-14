
import requests


BASE_URL = "https://analyticsdata.googleapis.com/v1beta"


def get_google_analytics_data(config):

    property_id = config["property_id"]
    access_token = config["access_token"]

    url = f"{BASE_URL}/properties/{property_id}:runReport"

    headers = {
        "Authorization": f"Bearer {access_token}",
        "Content-Type": "application/json",
    }

    payload = {
        "dateRanges": [{
            "startDate": "2020-01-01",
            "endDate": "today",
        }],
        "dimensions": [{"name": "date"}],
        "metrics": [{"name": "activeUsers"}],
        "limit": 100000,
    }

    response = requests.post(
        url,
        headers=headers,
        json=payload,
        timeout=30,
    )

    response.raise_for_status()

    response_data = response.json()

    return [
        {
            "id": row["dimensionValues"][0]["value"],
            "date": (
                f"{row['dimensionValues'][0]['value'][:4]}-"
                f"{row['dimensionValues'][0]['value'][4:6]}-"
                f"{row['dimensionValues'][0]['value'][6:8]}"
            ),
            "amount": float(row["metricValues"][0]["value"]),
        }
        for row in response_data.get("rows", [])
    ]
