import requests

BASE_URL = "https://analyticsdata.googleapis.com/v1beta"


def get_google_analytics_data(config, start_date, end_date):

    property_id = config["property_id"]
    access_token = config["access_token"]

    url = f"{BASE_URL}/properties/{property_id}:runReport"

    headers = {
        "Authorization": f"Bearer {access_token}",
        "Content-Type": "application/json",
    }

    payload = {
        "dateRanges": [{
            "startDate": start_date.isoformat(),
            "endDate": end_date.isoformat(),
        }],
        "dimensions": [{"name": "date"}],
        "metrics": [{"name": "activeUsers"}],
    }

    response = requests.post(
        url,
        headers=headers,
        json=payload,
        timeout=20,
    )

    response.raise_for_status()

    response_data = response.json()

    return [
        {
            "id": row["dimensionValues"][0]["value"],
            "amount": float(row["metricValues"][0]["value"])
        }
        for row in response_data.get("rows", [])
    ]

