import requests
from ...utils.date_filtering import to_timestamp
from datetime import  timedelta


BASE_URL = "https://api.hubapi.com"


def get_hubspot_data(config, start_date, end_date):

    access_token = config["access_token"]
    

    url = f"{BASE_URL}/crm/v3/objects/deals/search"

    headers = {
        "Authorization": f"Bearer {access_token}",
        "Content-Type": "application/json",
    }

    start_timestamp = to_timestamp(start_date)
    end_timestamp = to_timestamp(end_date + timedelta(days=1))

    payload = {
        "filterGroups": [{
            "filters": [
                {
                    "propertyName": "createdate",
                    "operator": "GTE",
                    "value": start_timestamp,
                },
                {
                    "propertyName": "createdate",
                    "operator": "LT",
                    "value": end_timestamp,
                },
            ]
        }],
        "properties": ["amount"],
        "limit": 200,
    }

    results = []

    while True:
        response = requests.post(
            url,
            headers=headers,
            json=payload,
            timeout=20,
        )

        response.raise_for_status()
        response_data = response.json()

        for deal in response_data.get("results", []):
            amount = deal["properties"].get("amount")

            if amount is not None:
                results.append({
                    "id": deal["id"],
                    "amount": float(amount),
                })

        next_page = response_data.get("paging", {}).get("next")

        if not next_page:
            break

        payload["after"] = next_page["after"]

    return results