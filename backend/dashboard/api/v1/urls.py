from django.urls import path
from .views import KpisApiView , ListKpisView

urlpatterns = [
    path("kpis/", ListKpisView.as_view(), name="kpis-list"),
    path("kpis/<int:pk>/", KpisApiView.as_view(), name="kpi-detail"),
]