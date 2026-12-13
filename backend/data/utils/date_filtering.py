from dateutil.relativedelta import relativedelta
from datetime import datetime, time, timedelta, timezone as dt_timezone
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
            end_date = today - timedelta(days=7)
            start_date = end_date - timedelta(days=today.weekday())

        case "monthly":
            start_date = today.replace(day=1) - relativedelta(months=1)
            end_date = today - relativedelta(months=1)

        case "yearly":
            start_date = today.replace(month=1, day=1) - relativedelta(years=1)
            end_date = today - relativedelta(years=1)

        case _:
            raise ValueError("Invalid period")

    return start_date, end_date




def to_timestamp(date):
    return int(
        datetime.combine(
            date,
            time.min,
            tzinfo=dt_timezone.utc
        ).timestamp() * 1000
    )