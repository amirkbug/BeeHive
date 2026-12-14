
import requests
from urllib.parse import urljoin


def get_salesforce_data(config):

    base_url = config["salesforce_url"].rstrip("/")
    access_token = config["access_token"]
    api_version = config["api_version"]

    url = f"{base_url}/services/data/{api_version}/query"

    headers = {
        "Authorization": f"Bearer {access_token}",
    }

    query = """
        SELECT Id, Amount, CreatedDate
        FROM Opportunity
        ORDER BY CreatedDate ASC
    """

    params = {"q": query}
    results = []

    while url:

        response = requests.get(
            url,
            headers=headers,
            params=params,
            timeout=30,
        )

        response.raise_for_status()
        response_data = response.json()

        for opportunity in response_data.get("records", []):
            amount = opportunity.get("Amount")

            results.append({
                "id": opportunity["Id"],
                "date": opportunity["CreatedDate"],
                "amount": float(amount) if amount is not None else None,
            })

        next_url = response_data.get("nextRecordsUrl")

        url = urljoin(base_url + "/", next_url) if next_url else None

        params = None

    return results
