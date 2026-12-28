from datetime import (
    date,
    datetime,
    time,
    timedelta,
    timezone as dt_timezone,
)

from dateutil.relativedelta import relativedelta
from django.utils import timezone


def get_date_range(period):
    today = timezone.localdate()

    match period:
        case "daily":
            start_date = today
            end_date = today

        case "weekly":
            start_date = today - timedelta(days=today.weekday())
            end_date = today

        case "monthly":
            start_date = today.replace(day=1)
            end_date = today

        case "yearly":
            start_date = today.replace(month=1, day=1)
            end_date = today

        case _:
            raise ValueError("Invalid period")

    return start_date, end_date


def get_previous_date_range(period):
    today = timezone.localdate()

    match period:
        case "daily":
            start_date = today - timedelta(days=1)
            end_date = start_date

        case "weekly":
            current_week_start = today - timedelta(days=today.weekday())

            start_date = current_week_start - timedelta(days=7)
            end_date = current_week_start - timedelta(days=1)

        case "monthly":
            start_date = today.replace(day=1) - relativedelta(months=1)
            end_date = today - relativedelta(months=1)

        case "yearly":
            start_date = today.replace(month=1, day=1) - relativedelta(
                years=1
            )
            end_date = today - relativedelta(years=1)

        case _:
            raise ValueError("Invalid period")

    return start_date, end_date


def get_data_base_on_date(start_time, end_time, all_data):
    # Filter current period
    filtred_base_on_date_date = list(
        filter(
            lambda item: (
                item["date"] is not None
                and start_time
                <= date.fromisoformat(item["date"][:10])
                <= end_time
            ),
            all_data,
        )
    )

    # total amount base on the period user set
    total = 0

    for item in filtred_base_on_date_date:
        total += item["amount"] or 0

    return total


def to_timestamp(target_date):
    return int(
        datetime.combine(
            target_date, time.min, tzinfo=dt_timezone.utc
        ).timestamp()
        * 1000
    )
