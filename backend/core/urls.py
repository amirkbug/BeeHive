from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.views.generic import RedirectView

from rest_framework import permissions
from drf_yasg.views import get_schema_view
from drf_yasg import openapi

...

schema_view = get_schema_view(
    openapi.Info(
        title="BeeHive API",
        default_version="v1",
        description=(
            "BeeHive is a data analytics platform that helps users connect, "
            "manage, and analyze data from multiple sources. It provides "
            "interactive dashboards, customizable charts, tables, and key "
            "performance indicators (KPIs) to turn raw data into actionable insights."
        ),
        terms_of_service=None,
        contact=openapi.Contact(
            name="BeeHive Development Team",
            email="amirworkplacett@gmail.com",
        ),
        license=openapi.License(
            name="MIT License",
        ),
    ),
    public=True,
    permission_classes=(permissions.AllowAny,),
)

urlpatterns = [
    path("admin/", admin.site.urls),
    path(
        "",
        RedirectView.as_view(url="/swagger/", permanent=False),
        name="home",
    ),
    path("api/v1/accounts/", include("accounts.api.v1.urls")),
    path("api/v1/analytics/", include("analytics.api.v1.urls")),
    path("api/v1/dashboard/", include("dashboard.api.v1.urls")),
    path("api/v1/data/", include("data.api.v1.urls")),
    path("api/v1/user_settings/", include("user_settings.api.v1.urls")),
    path("api/v1/root/", include("root.api.v1.urls")),
    path(
        "swagger.<format>/",
        schema_view.without_ui(cache_timeout=0),
        name="schema-json",
    ),
    path(
        "swagger/",
        schema_view.with_ui("swagger", cache_timeout=0),
        name="schema-swagger-ui",
    ),
    path(
        "redoc/",
        schema_view.with_ui("redoc", cache_timeout=0),
        name="schema-redoc",
    ),
]

urlpatterns += static(
    settings.MEDIA_URL, document_root=settings.MEDIA_ROOT
)
