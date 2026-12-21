
import requests


BASE_URL = "https://analyticsdata.googleapis.com/v1beta"
TOKEN_URL = "https://oauth2.googleapis.com/token"


def get_google_analytics_data(config):

    property_id = config["property_id"]

    token_response = requests.post(
        TOKEN_URL,
        data={
            "client_id": config["client_id"],
            "client_secret": config["client_secret"],
            "refresh_token": config["refresh_token"],
            "grant_type": "refresh_token",
        },
        timeout=30,
    )

    token_response.raise_for_status()

    access_token = token_response.json()["access_token"]

    url = f"{BASE_URL}/properties/{property_id}:runReport"

    headers = {
        "Authorization": f"Bearer {access_token}",
        "Content-Type": "application/json",
    }

    payload = {
        "dateRanges": [
            {
                "startDate": "2020-01-01",
                "endDate": "today",
            }
        ],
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
