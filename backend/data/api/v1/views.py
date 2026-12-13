from rest_framework.permissions import IsAuthenticated
from rest_framework.generics import CreateAPIView , GenericAPIView
from rest_framework.response import Response
from rest_framework import status

from data.utils.encryption import decrypt_config
from data.utils.requests import RequestToDataSource
from data.models import DataSources


from .serializer import DataSourcesSerializer


class CreateDataSourcesApi(CreateAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = DataSourcesSerializer


class GetDataSourcesResult(GenericAPIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):

        period = request.query_params.get("period", "daily")
        sortBy = request.query_params.get("sortBy", "all")
        search = request.query_params.get("search", "")

        data_sources = DataSources.objects.filter(
            user=request.user
        )

        # Search
        if search:
            data_sources = data_sources.filter(
                name__icontains=search
            )

        results = []

        for data_source in data_sources:
            config = data_source.get_provider_config()
            provider_type = data_source.provider_type

            result = RequestToDataSource(
                provider_type,
                config,
                period
            )

            results.append({
                "name": data_source.name,
                "provider_type": provider_type,
                "data": result
            })

        # Sorting
        match sortBy:
            case "all":
                pass

            case "title":
                results.sort(
                    key=lambda item: item["name"].lower()
                )

            case "balance":
                results.sort(
                    key=lambda item: item["data"]["balance"],
                    reverse=True
                )

            case _:
                return Response(
                    {"message": "Invalid sortBy"},
                    status=status.HTTP_400_BAD_REQUEST
                )

        return Response(results)
