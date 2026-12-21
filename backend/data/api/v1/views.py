
from datetime import date

from rest_framework.permissions import IsAuthenticated

from rest_framework.generics import (
    CreateAPIView,
    GenericAPIView ,
    DestroyAPIView
)

from rest_framework.response import Response
from rest_framework import status

from data.utils.requests import RequestToDataSource
from data.utils.date_filtering import (
    get_date_range,
    get_previous_date_range,
    get_data_base_on_date,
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
                    "icon_name":data_source.icon_name,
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

            # total amount base on the period user set
            total = sum(
                item["amount"] or 0
                for item in all_data
            )


            # weekly profit
            previous_weekly_start, previous_weekly_end = get_previous_date_range("weekly")
            weekly_previous_total = get_data_base_on_date(previous_weekly_start , previous_weekly_end , all_data)

            current_weekly_start , current_weekly_end = get_date_range("weekly")
            weekly_current_total = get_data_base_on_date(current_weekly_start , current_weekly_end , all_data)

            weekly_profit = weekly_current_total - weekly_previous_total

            # monthly profit
            previous_monthly_start , previous_monthly_end = get_previous_date_range("monthly")
            previous_monthly_total = get_data_base_on_date(previous_monthly_start , previous_monthly_end , all_data)

            current_monthly_start , current_monthly_end = get_date_range("monthly")
            current_monthly_total = get_data_base_on_date(current_monthly_start , current_monthly_end , all_data)

            monthly_profit = current_monthly_total - previous_monthly_total

            # yearly profit
            previous_yearly_start , previous_yearly_end = get_previous_date_range("yearly")
            previous_yearly_total = get_data_base_on_date(previous_yearly_start , previous_yearly_end , all_data)

            current_yearly_start , current_yearly_end = get_date_range("yearly")
            current_yearly_total = get_data_base_on_date(current_yearly_start , current_yearly_end , all_data)

            yearly_profit = current_yearly_total - previous_yearly_total

            results.append({
                "id": data_source.id,
                "name": data_source.name,
                "provider_type": data_source.provider_type,
                "icon_name": data_source.icon_name,
                "weekly_profit": weekly_profit,
                "monthly_profit": monthly_profit,
                "yearly_profit": yearly_profit,
                "current_amount": total,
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

class DeleteDataSources(DestroyAPIView):
    permission_classes = [IsAuthenticated]
    queryset = DataSources.objects.all()
    lookup_field = "pk"

    def get_queryset(self):
        return DataSources.objects.filter(user=self.request.user)
    