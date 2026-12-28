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


def get_shopify_data(config, reverse=False):
    access_token = get_shopify_access_token(config)

    url = f"https://{config['shop_domain']}/admin/api/2026-10/graphql.json"

    headers = {
        "X-Shopify-Access-Token": access_token,
        "Content-Type": "application/json",
    }

    query = """
        query GetOrders($cursor: String, $reverse: Boolean!) {
            orders(
                first: 250,
                after: $cursor,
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
                pageInfo {
                    hasNextPage
                    endCursor
                }
            }
        }
    """

    orders = []
    cursor = None
    has_next_page = True

    while has_next_page:
        response = requests.post(
            url,
            headers=headers,
            json={
                "query": query,
                "variables": {
                    "cursor": cursor,
                    "reverse": reverse,
                },
            },
            timeout=30,
        )

        response.raise_for_status()

        result = response.json()

        if "errors" in result:
            raise Exception(result["errors"])

        order_data = result["data"]["orders"]

        for order in order_data["nodes"]:
            orders.append(
                {
                    "id": order["id"],
                    "date": order["createdAt"],
                    "amount": float(
                        order["totalPriceSet"]["shopMoney"]["amount"]
                    ),
                }
            )

        page_info = order_data["pageInfo"]
        has_next_page = page_info["hasNextPage"]
        cursor = page_info["endCursor"]

    return orders
