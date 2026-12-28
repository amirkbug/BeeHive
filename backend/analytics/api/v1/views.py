from datetime import date

from data.models import DataSources

from rest_framework.response import Response
from rest_framework.generics import RetrieveAPIView
from rest_framework.permissions import IsAuthenticated
from rest_framework import status

from .serializer import ChosenDataSourceResponseSerializer

from data.utils.requests import RequestToDataSource
from data.utils.date_filtering import (
    get_date_range,
    get_previous_date_range,
)


class GetChosenDataSourceData(RetrieveAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = ChosenDataSourceResponseSerializer
    lookup_field = "pk"

    def get_queryset(self):
        if getattr(self, "swagger_fake_view", False):
            return DataSources.objects.none()

        return DataSources.objects.filter(user=self.request.user)

    def get(self, request, *args, **kwargs):

        # Get chosen data source
        chosen_data_source = self.get_object()

        # Get user
        user = request.user

        # Get sync frequency
        sync_frequency = user.general_settings.sync_frequency

        # Get and validate period
        period = request.query_params.get("period", "weekly")

        try:
            current_date_start, current_date_end = get_date_range(period)
            previous_date_start, previous_date_end = (
                get_previous_date_range(period)
            )

        except ValueError:
            return Response(
                {"message": "Invalid period"},
                status=status.HTTP_400_BAD_REQUEST,
            )

        # Get provider config
        config = chosen_data_source.get_provider_config()

        # Request provider data
        result = RequestToDataSource(
            provider_type=chosen_data_source.provider_type,
            config=config,
            data_source_id=chosen_data_source.id,
            user_id=user.id,
            sync_frequency=sync_frequency,
        )

        # Handle provider error
        if result["status"] == "error":
            return Response(
                {
                    "id": chosen_data_source.id,
                    "name": chosen_data_source.name,
                    "provider_type": chosen_data_source.provider_type,
                    "icon_name": chosen_data_source.icon_name,
                    "data": result,
                }
            )

        # Filter provider data
        all_data = result["data"]

        current_data = []
        previous_data = []

        for data in all_data:

            if data["date"] is None:
                continue

            data_date = date.fromisoformat(data["date"][:10])

            if current_date_start <= data_date <= current_date_end:
                current_data.append(data)

            elif previous_date_start <= data_date <= previous_date_end:
                previous_data.append(data)

        return Response(
            {
                "id": chosen_data_source.id,
                "name": chosen_data_source.name,
                "provider_type": chosen_data_source.provider_type,
                "icon_name": chosen_data_source.icon_name,
                "data": {
                    "status": "success",
                    "current": current_data,
                    "previous": previous_data,
                },
            }
        )
