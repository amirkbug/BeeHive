from ..utils.date_filtering import get_date_range, get_previous_date_range
from ..providers.shopify.client import get_shopify_data
from ..providers.google_Analytics.client import get_google_analytics_data
from ..providers.hubSpot.client import get_hubspot_data
from ..providers.salesforce.client import get_salesforce_data
from ..providers.postgresql.client import get_postgresql_data
from ..providers.custom_api.client import get_custom_api_data

def RequestToDataSource(provider_type, config, period):

    try:
        start_date, end_date = get_date_range(period)
        previous_start_date, previous_end_date = get_previous_date_range(period)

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

        current_data = fetch_data(config, start_date, end_date)
        previous_data = fetch_data(config, previous_start_date, previous_end_date)

        return {
            "status": "success",
            "current": current_data,
            "previouse": previous_data
        }

    except Exception as error:
        return {
            "status": "error",
            "message": str(error)
        }