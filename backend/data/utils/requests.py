
from django.core.cache import cache

from ..providers.shopify.client import get_shopify_data
from ..providers.google_Analytics.client import get_google_analytics_data
from ..providers.hubSpot.client import get_hubspot_data
from ..providers.salesforce.client import get_salesforce_data
from ..providers.postgresql.client import get_postgresql_data
from ..providers.custom_api.client import get_custom_api_data


SYNC_FREQUENCY_SECONDS = {
    "every_hour": 3600,
    "every_6_hours": 21600,
    "daily": 86400,
}


def RequestToDataSource(
    provider_type,
    config,
    data_source_id,
    user_id,
    sync_frequency
):

    cache_key = f"datasource:{user_id}:{data_source_id}"

    timeout = SYNC_FREQUENCY_SECONDS.get(sync_frequency)

    if timeout is None:
        return {
            "status": "error",
            "message": "Invalid sync frequency",
        }

    cached_data = cache.get(cache_key)

    if cached_data is not None:
        return cached_data

    try:
        match provider_type:
            case "shopify":
                fetch_data = get_shopify_data
            case "google_analytics":
                fetch_data = get_google_analytics_data
            case "hubspot":
                fetch_data = get_hubspot_data
            case "salesforce":
                fetch_data = get_salesforce_data
            case "postgresql":
                fetch_data = get_postgresql_data
            case "custom_api":
                fetch_data = get_custom_api_data
            case _:
                raise ValueError("Unsupported data source type")

        result = {
            "status": "success",
            "data": fetch_data(config),
        }

    except Exception as error:
        result = {
            "status": "error",
            "message": str(error),
        }

    cache.set(cache_key, result, timeout)

    return result
