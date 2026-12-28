from datetime import date

from .serializer import DataSourcesSerializer, DataSourceResultSerializer

from rest_framework.permissions import IsAuthenticated

from rest_framework.response import Response
from rest_framework import status
from rest_framework.generics import (
    CreateAPIView,
    GenericAPIView,
    DestroyAPIView,
)

from data.models import DataSources
from data.utils.requests import RequestToDataSource
from data.utils.date_filtering import (
    get_date_range,
    get_previous_date_range,
    get_data_base_on_date,
)


class CreateDataSourcesApi(CreateAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = DataSourcesSerializer


class GetDataSourcesResult(GenericAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = DataSourceResultSerializer

    def get(self, request):

        search = request.query_params.get("search", "")

        # Validate period

        data_sources = DataSources.objects.filter(user=request.user)

        # Search
        if search:
            data_sources = data_sources.filter(name__icontains=search)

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
                results.append(
                    {
                        "id": data_source.id,
                        "name": data_source.name,
                        "provider_type": data_source.provider_type,
                        "icon_name": data_source.icon_name,
                        "data": result,
                    }
                )
                continue

            all_data = result["data"]

            # total amount base on the period user set
            total = sum(item["amount"] or 0 for item in all_data)

            # weekly profit
            previous_weekly_start, previous_weekly_end = (
                get_previous_date_range("weekly")
            )
            weekly_previous_total = get_data_base_on_date(
                previous_weekly_start, previous_weekly_end, all_data
            )

            current_weekly_start, current_weekly_end = get_date_range(
                "weekly"
            )
            weekly_current_total = get_data_base_on_date(
                current_weekly_start, current_weekly_end, all_data
            )

            weekly_profit = weekly_current_total - weekly_previous_total

            # monthly profit
            previous_monthly_start, previous_monthly_end = (
                get_previous_date_range("monthly")
            )
            previous_monthly_total = get_data_base_on_date(
                previous_monthly_start, previous_monthly_end, all_data
            )

            current_monthly_start, current_monthly_end = get_date_range(
                "monthly"
            )
            current_monthly_total = get_data_base_on_date(
                current_monthly_start, current_monthly_end, all_data
            )

            monthly_profit = current_monthly_total - previous_monthly_total

            # yearly profit
            previous_yearly_start, previous_yearly_end = (
                get_previous_date_range("yearly")
            )
            previous_yearly_total = get_data_base_on_date(
                previous_yearly_start, previous_yearly_end, all_data
            )

            current_yearly_start, current_yearly_end = get_date_range(
                "yearly"
            )
            current_yearly_total = get_data_base_on_date(
                current_yearly_start, current_yearly_end, all_data
            )

            yearly_profit = current_yearly_total - previous_yearly_total

            results.append(
                {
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
                    },
                }
            )

        return Response(results)


class DeleteDataSources(DestroyAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = DataSourcesSerializer
    queryset = DataSources.objects.all()
    lookup_field = "pk"

    def get_queryset(self):
        if getattr(self, "swagger_fake_view", False):
            return DataSources.objects.none()

        return DataSources.objects.filter(user=self.request.user)
