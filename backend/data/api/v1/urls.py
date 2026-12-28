from django.urls import path
from .views import (
    CreateDataSourcesApi,
    GetDataSourcesResult,
    DeleteDataSources,
)

urlpatterns = [
    path(
        "create-data-source/",
        CreateDataSourcesApi.as_view(),
        name="create-data-source",
    ),
    path(
        "get-data-sources-result/",
        GetDataSourcesResult.as_view(),
        name="get-data-sources-results-filtered",
    ),
    path(
        "delete-data-sources/<int:pk>/",
        DeleteDataSources.as_view(),
        name="delete-data-sources",
    ),
]
