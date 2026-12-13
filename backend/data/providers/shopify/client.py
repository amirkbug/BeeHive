
import requests


def get_shopify_access_token(config):
    url = f"https://{config['shop_domain']}/admin/oauth/access_token"

    response = requests.post(
        url,
        data={
            "grant_type": "client_credentials",
            "client_id": config["client_id"],
            "client_secret": config["client_secret"],
        },
        timeout=20,
    )

    response.raise_for_status()

    return response.json()["access_token"]


def get_shopify_data(config, start_date, end_date, reverse=False):

    access_token = get_shopify_access_token(config)

    url = f"https://{config['shop_domain']}/admin/api/2026-10/graphql.json"

    headers = {
        "X-Shopify-Access-Token": access_token,
        "Content-Type": "application/json",
    }

    filter_query = (
        f"created_at:>={start_date} "
        f"created_at:<{end_date}"
    )

    query = """
        query GetOrders($filter: String!, $reverse: Boolean!) {
            orders(
                first: 10,
                query: $filter,
                sortKey: CREATED_AT,
                reverse: $reverse
            ) {
                nodes {
                    id
                    createdAt
                    totalPriceSet {
                        shopMoney {
                            amount
                            currencyCode
                        }
                    }
                }
            }
        }
    """

    response = requests.post(
        url,
        headers=headers,
        json={
            "query": query,
            "variables": {
                "filter": filter_query,
                "reverse": reverse
            }
        },
        timeout=20,
    )

    response.raise_for_status()

    result = response.json()

    if "errors" in result:
        raise Exception(result["errors"])

    orders = result["data"]["orders"]["nodes"]

    return [
        {
            "id": order["id"],
            "amount": float(
                order["totalPriceSet"]["shopMoney"]["amount"]
            ),
        }
        for order in orders
    ]
