
import requests
from datetime import datetime


DATE_FORMATS = (
    "%Y-%m-%d",
    "%Y-%m-%dT%H:%M:%S",
    "%Y-%m-%dT%H:%M:%SZ",
    "%B %d, %Y",
    "%b %d, %Y",
)


def normalize_date(value):

    if value is None:
        return None

    value = str(value).strip().replace("Sept ", "Sep ")

    for date_format in DATE_FORMATS:
        try:
            return datetime.strptime(
                value,
                date_format
            ).date().isoformat()

        except ValueError:
            continue

    raise ValueError(f"Unsupported date format: {value}")


def validate_mapping(mapping):

    required_fields = {"id", "date", "amount"}

    if not isinstance(mapping, dict):
        raise ValueError("Mapping must be a dictionary")

    missing_fields = required_fields - mapping.keys()

    if missing_fields:
        raise ValueError(
            f"Missing mapping fields: {', '.join(sorted(missing_fields))}"
        )


def normalize_record(item, mapping):

    if not isinstance(item, dict):
        raise ValueError("Each record must be an object")

    try:
        record_id = item[mapping["id"]]
        record_date = item[mapping["date"]]
        record_amount = item[mapping["amount"]]

    except KeyError as error:
        raise ValueError(
            f"Mapped field not found: {error.args[0]}"
        ) from error

    return {
        "id": str(record_id),
        "date": normalize_date(record_date),
        "amount": (
            float(record_amount)
            if record_amount is not None
            else None
        ),
    }


def get_custom_api_data(config):

    mapping = config.get("mapping")
    validate_mapping(mapping)

    response = requests.get(
        config["api_endpoint"],
        headers={
            "X-API-Key": config["api_key"]
        },
        timeout=30
    )

    response.raise_for_status()

    data = response.json()

    if not isinstance(data, list):
        raise ValueError("API response must be a list")

    return [
        normalize_record(item, mapping)
        for item in data
    ]
