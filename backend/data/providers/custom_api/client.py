import requests


def get_custom_api_data(config, start_date, end_date):

    response = requests.get(
        config["api_endpoint"],
        headers={
            "X-API-Key": config["api_key"]
        },
        timeout=15
    )

    response.raise_for_status()

    data = response.json()

    if not isinstance(data, list):
        raise ValueError("API response must be a list")

    if not all(
        isinstance(item, dict)
        and "id" in item
        and "amount" in item
        for item in data
    ):
        raise ValueError("Each record must contain id and amount")

    return [
        {
            "id": item["id"],
            "amount": float(item["amount"])
        }
        for item in data
    ]