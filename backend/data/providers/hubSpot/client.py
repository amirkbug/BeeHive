import requests

BASE_URL = "https://api.hubapi.com"


def get_hubspot_data(config):

    access_token = config["access_token"]

    url = f"{BASE_URL}/crm/v3/objects/deals"

    headers = {
        "Authorization": f"Bearer {access_token}",
        "Content-Type": "application/json",
    }

    params = {
        "properties": "amount,createdate",
        "limit": 100,
    }

    results = []

    while True:
        response = requests.get(
            url,
            headers=headers,
            params=params,
            timeout=30,
        )

        response.raise_for_status()

        response_data = response.json()

        for deal in response_data.get("results", []):

            properties = deal["properties"]

            amount = properties.get("amount")
            created_at = properties.get("createdate")

            results.append(
                {
                    "id": str(deal["id"]),
                    "date": created_at,
                    "amount": (
                        float(amount) if amount is not None else None
                    ),
                }
            )

        next_page = response_data.get("paging", {}).get("next")

        if not next_page:
            break

        params["after"] = next_page["after"]

    return results
