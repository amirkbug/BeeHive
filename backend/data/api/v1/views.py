
from datetime import date

from rest_framework.permissions import IsAuthenticated
from rest_framework.generics import CreateAPIView, GenericAPIView
from rest_framework.response import Response
from rest_framework import status

from data.utils.requests import RequestToDataSource
from data.utils.date_filtering import (
    get_date_range,
    get_previous_date_range,
)
from data.models import DataSources

from .serializer import DataSourcesSerializer


class CreateDataSourcesApi(CreateAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = DataSourcesSerializer


class GetDataSourcesResult(GenericAPIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):

        period = request.query_params.get("period", "weekly")
        sortBy = request.query_params.get("sortBy", "all")
        search = request.query_params.get("search", "")

        # Validate period
        try:
            current_start, current_end = get_date_range(period)
            previous_start, previous_end = get_previous_date_range(period)

        except ValueError:
            return Response(
                {"message": "Invalid period"},
                status=status.HTTP_400_BAD_REQUEST
            )

        data_sources = DataSources.objects.filter(
            user=request.user
        )

        # Search
        if search:
            data_sources = data_sources.filter(
                name__icontains=search
            )

        sync_frequency = request.user.general_settings.sync_frequency

        results = []

        for data_source in data_sources:

            config = data_source.get_provider_config()

            result = RequestToDataSource(
                provider_type=data_source.provider_type,
                config=config,
                data_source_id=data_source.id,
                user_id=request.user.id,
                sync_frequency=sync_frequency,
            )

            if result["status"] == "error":
                results.append({
                    "id": data_source.id,
                    "name": data_source.name,
                    "provider_type": data_source.provider_type,
                    "data": result,
                })
                continue

            all_data = result["data"]

            # Filter current period
            current_data = list(filter(
                lambda item: (
                    item["date"] is not None
                    and current_start <= date.fromisoformat(item["date"][:10]) <= current_end
                ),
                all_data
            ))

            # Filter previous period
            previous_data = list(filter(
                lambda item: (
                    item["date"] is not None
                    and previous_start <= date.fromisoformat(item["date"][:10]) <= previous_end
                ),
                all_data
            ))

            current_total = 0
            previous_total = 0

            for item in current_data:
                current_total += item["amount"] or 0

            for item in previous_data :
                previous_total += item["amount"] or 0

            change = current_total - previous_total

            results.append({
                "id": data_source.id,
                "name": data_source.name,
                "provider_type": data_source.provider_type,
                "change": change,
                "data": {
                    "status": "success",
                    "current": current_data,
                    "previous": previous_data,
                },
            })

        # Sorting
        match sortBy:
            case "all":
                pass

            case "title":
                results.sort(
                    key=lambda item: item["name"].lower()
                )

            case _:
                return Response(
                    {"message": "Invalid sortBy"},
                    status=status.HTTP_400_BAD_REQUEST
                )

        return Response(results)
