from django.urls import path
from .views import GetChosenDataSourceData

urlpatterns = [
    path(
        "get-chosen-data/<int:pk>/",
        GetChosenDataSourceData.as_view(),
        name="get-chosen-data",
    ),
]
